import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import type { NextApiRequest, NextApiResponse } from "next";
import type { Match } from "@/lib/nisa-shield";

type LensResult = {
  title?: string;
  link?: string;
  url?: string;
  source?: string;
  domain?: string;
  score?: number;
};

type ScrapingBeeResponse = {
  error?: string | { message?: string };
  message?: string;
  search_metadata?: unknown;
  search_information?: unknown;
  visual_matches?: LensResult[];
  visualMatches?: LensResult[];
  visual_results?: LensResult[];
  exact_matches?: LensResult[];
  exactMatches?: LensResult[];
  lens_results?: LensResult[];
  results?: LensResult[];
  data?: ScrapingBeeResponse;
};

class ProviderError extends Error {}

function isPrivateIpv4(address: string) {
  const [first, second] = address.split(".").map(Number);
  return (
    first === 0 ||
    first === 10 ||
    first === 127 ||
    (first === 100 && second >= 64 && second <= 127) ||
    (first === 169 && second === 254) ||
    (first === 172 && second >= 16 && second <= 31) ||
    (first === 192 && (second === 0 || second === 168)) ||
    (first === 198 && (second === 18 || second === 19)) ||
    first >= 224
  );
}

function isPrivateIp(address: string) {
  const version = isIP(address);
  if (version === 4) return isPrivateIpv4(address);
  if (version !== 6) return true;

  const normalized = address.toLowerCase();
  return (
    normalized === "::" ||
    normalized === "::1" ||
    normalized.startsWith("::ffff:") ||
    normalized.startsWith("fc") ||
    normalized.startsWith("fd") ||
    normalized.startsWith("fe8") ||
    normalized.startsWith("fe9") ||
    normalized.startsWith("fea") ||
    normalized.startsWith("feb") ||
    normalized.startsWith("ff")
  );
}

async function validatePublicImageUrl(value: unknown) {
  if (typeof value !== "string" || value.length > 2048) return null;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  const hostname = url.hostname.toLowerCase();
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    isIP(hostname) ||
    !hostname.includes(".") ||
    /(^|\.)((localhost)|(local)|(internal)|(example)|(test)|(invalid))$/.test(
      hostname,
    )
  ) {
    return null;
  }

  try {
    const addresses = await lookup(hostname, { all: true, verbatim: true });
    if (
      addresses.length === 0 ||
      addresses.some(({ address }) => isPrivateIp(address))
    ) {
      return null;
    }
  } catch {
    return null;
  }

  return url;
}

function resultArrays(result: ScrapingBeeResponse) {
  const data = result.data ?? result;
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new ProviderError("ScrapingBee returned an unrecognized Lens response.");
  }
  const exact = data.exact_matches ?? data.exactMatches;
  const visual =
    data.visual_matches ??
    data.visualMatches ??
    data.visual_results ??
    data.lens_results ??
    data.results;
  const hasResultArray = [exact, visual].some(Array.isArray);

  if (
    !hasResultArray &&
    !("search_metadata" in data || "search_information" in data)
  ) {
    throw new ProviderError("ScrapingBee returned an unrecognized Lens response.");
  }

  const exactMatches = Array.isArray(exact) ? exact : [];
  const visualMatches = Array.isArray(visual) ? visual : [];

  return [
    ...exactMatches.map((match) => ({ match, matchType: "full" as const })),
    ...visualMatches.map((match) => ({ match, matchType: "visual" as const })),
  ];
}

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse<Match[] | { error: string }>,
) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Use POST to search an image URL." });
  }

  const apiKey = process.env.SCRAPINGBEE_API_KEY?.trim();
  if (!apiKey) {
    return response.status(503).json({
      error:
        "ScrapingBee is not configured. Add SCRAPINGBEE_API_KEY to the server environment.",
    });
  }

  const imageUrl = await validatePublicImageUrl(request.body?.imageUrl);
  if (!imageUrl) {
    return response.status(400).json({
      error:
        "Enter a publicly accessible HTTPS image URL. Private, local, and example URLs are not accepted.",
    });
  }

  const endpoint = new URL("https://app.scrapingbee.com/api/v1/google");
  endpoint.searchParams.set("search", imageUrl.href);
  endpoint.searchParams.set("search_type", "lens");

  try {
    const providerResponse = await fetch(endpoint, {
      method: "GET",
      headers: {
        Authorization: apiKey,
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(25_000),
    });

    const responseText = await providerResponse.text();
    let result: ScrapingBeeResponse;
    try {
      const parsed: unknown = JSON.parse(responseText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Expected an object");
      }
      result = parsed as ScrapingBeeResponse;
    } catch {
      console.error("ScrapingBee Lens returned an unexpected response format");
      return response.status(502).json({
        error:
          "ScrapingBee returned an unexpected response. Check that the account supports Google Lens search.",
      });
    }

    if (!providerResponse.ok) {
      const providerMessage =
        typeof result.error === "string"
          ? result.error
          : result.error?.message ?? result.message;
      console.error("ScrapingBee Lens request failed", {
        status: providerResponse.status,
        message: providerMessage,
      });
      return response.status(502).json({
        error: `ScrapingBee could not complete the image search (HTTP ${providerResponse.status}). Check the API key and account credits.`,
      });
    }

    const foundAt = new Date().toISOString();
    const matches = resultArrays(result).flatMap(({ match, matchType }, index) => {
      if (!match || typeof match !== "object") return [];
      const rawUrl = match.link ?? match.url;
      if (!rawUrl) return [];
      let pageUrl: URL;
      try {
        pageUrl = new URL(rawUrl);
      } catch {
        return [];
      }
      if (pageUrl.protocol !== "https:" && pageUrl.protocol !== "http:") {
        return [];
      }

      return [{
        id: `scrapingbee-lens-${index}`,
        foundOn:
          (typeof match.title === "string" && match.title.trim()) ||
          match.source ||
          match.domain ||
          pageUrl.hostname,
        pageUrl: pageUrl.href,
        foundAt,
        relevanceScore:
          typeof match.score === "number" && Number.isFinite(match.score)
            ? match.score
            : null,
        matchType,
        platform: match.source || match.domain || pageUrl.hostname,
        reportTarget: "site_abuse_form" as const,
      }];
    });

    return response.status(200).json(
      Array.from(new Map(matches.map((match) => [match.pageUrl, match])).values()),
    );
  } catch (error) {
    if (error instanceof ProviderError) {
      console.error(error.message);
      return response.status(502).json({
        error:
          "ScrapingBee returned an unexpected Google Lens response. Check its current API response format.",
      });
    }

    console.error("Could not reach ScrapingBee Lens", error);
    return response.status(502).json({
      error:
        "Could not reach ScrapingBee. Check the server network connection and try again.",
    });
  }
}
