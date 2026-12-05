import type { NextApiRequest, NextApiResponse } from "next";
import type { Match } from "@/lib/nisa-shield";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

type SubmittedPhoto = {
  content: string;
  mimeType: string;
};

type WebImage = {
  url?: string;
  score?: number;
};

type WebPage = {
  url?: string;
  pageTitle?: string;
  fullMatchingImages?: WebImage[];
  partialMatchingImages?: WebImage[];
};

type VisionResponse = {
  error?: { code?: number; message?: string };
  responses?: Array<{
    error?: { code?: number; message?: string };
    webDetection?: {
      pagesWithMatchingImages?: WebPage[];
      fullMatchingImages?: WebImage[];
      partialMatchingImages?: WebImage[];
    };
  }>;
};

function createDemoMatches(): Match[] {
  const foundAt = new Date().toISOString();
  return [
    {
      id: "demo-match-sample",
      foundOn: "Sample image listing (demo only)",
      pageUrl: "https://example.com/demo-image-result",
      foundAt,
      relevanceScore: 0.94,
      matchType: "full",
      platform: "NisaShield Demo",
      reportTarget: "site_abuse_form",
    },
  ];
}

class VisionRequestError extends Error {}

function isSubmittedPhoto(value: unknown): value is SubmittedPhoto {
  if (!value || typeof value !== "object") return false;
  const photo = value as Partial<SubmittedPhoto>;
  if (
    typeof photo.content !== "string" ||
    typeof photo.mimeType !== "string" ||
    !allowedMimeTypes.has(photo.mimeType) ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(photo.content)
  ) {
    return false;
  }

  const decodedSize = Buffer.from(photo.content, "base64").byteLength;
  return decodedSize > 0 && decodedSize <= MAX_IMAGE_BYTES;
}

function safeHttpUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}

function scoreOf(images: WebImage[]) {
  const scores = images
    .map((image) => image.score)
    .filter((score): score is number => typeof score === "number" && Number.isFinite(score));
  return scores.length > 0 ? Math.max(...scores) : null;
}

function matchesForDetection(
  detection: NonNullable<VisionResponse["responses"]>[number]["webDetection"],
  foundAt: string,
  photoIndex: number,
): Match[] {
  if (!detection) return [];
  const matches: Match[] = [];

  for (const page of detection.pagesWithMatchingImages ?? []) {
    const pageUrl = safeHttpUrl(page.url);
    if (!pageUrl) continue;

    const fullImages = page.fullMatchingImages ?? [];
    const partialImages = page.partialMatchingImages ?? [];
    const matchType = fullImages.length > 0 ? "full" : partialImages.length > 0 ? "partial" : null;
    if (!matchType) continue;

    const score = scoreOf(matchType === "full" ? fullImages : partialImages);
    matches.push({
      id: `google-web-${photoIndex}-${matches.length}`,
      foundOn: page.pageTitle?.trim() || pageUrl.hostname,
      pageUrl: pageUrl.href,
      foundAt,
      relevanceScore: score,
      matchType,
      platform: pageUrl.hostname,
      reportTarget: "site_abuse_form",
    });
  }

  for (const [matchType, images] of [
    ["full", detection.fullMatchingImages ?? []],
    ["partial", detection.partialMatchingImages ?? []],
  ] as const) {
    for (const image of images) {
      const imageUrl = safeHttpUrl(image.url);
      if (!imageUrl) continue;
      if (matches.some((match) => match.pageUrl === imageUrl.href)) continue;
      matches.push({
        id: `google-image-${photoIndex}-${matches.length}`,
        foundOn: imageUrl.hostname,
        pageUrl: imageUrl.href,
        foundAt,
        relevanceScore: typeof image.score === "number" ? image.score : null,
        matchType,
        platform: imageUrl.hostname,
        reportTarget: "site_abuse_form",
      });
    }
  }

  return matches;
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "21mb",
    },
  },
  maxDuration: 30,
};

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse<Match[] | { error: string }>,
) {
  if (request.method === "GET") {
    if (request.query.demo === "true") {
      return response.status(200).json(createDemoMatches());
    }
    response.setHeader("Allow", "POST, GET");
    return response.status(400).json({
      error: "Set ?demo=true to load clearly labeled sample results.",
    });
  }

  if (request.method !== "POST") {
    response.setHeader("Allow", "POST, GET");
    return response.status(405).json({ error: "Use POST to search photos or GET ?demo=true for sample results." });
  }

  if (request.body?.demo === true) {
    return response.status(200).json(createDemoMatches());
  }

  const apiKey = process.env.GOOGLE_CLOUD_VISION_API_KEY?.trim();
  if (!apiKey) {
    return response.status(503).json({
      error:
        "Image search is not configured. Add GOOGLE_CLOUD_VISION_API_KEY to the server environment.",
    });
  }

  const photos = request.body?.photos;
  if (
    !Array.isArray(photos) ||
    photos.length < 2 ||
    photos.length > 3 ||
    !photos.every(isSubmittedPhoto)
  ) {
    return response.status(400).json({
      error:
        "Provide 2 or 3 JPEG, PNG, or WebP photos, each no larger than 5 MB.",
    });
  }

  const foundAt = new Date().toISOString();
  const endpoint = new URL("https://vision.googleapis.com/v1/images:annotate");
  endpoint.searchParams.set("key", apiKey);

  try {
    const results = await Promise.all(
      photos.map(async (photo: SubmittedPhoto) => {
        const visionResponse = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            requests: [
              {
                image: { content: photo.content },
                features: [{ type: "WEB_DETECTION", maxResults: 10 }],
              },
            ],
          }),
        });

        const result = (await visionResponse.json()) as VisionResponse;
        if (!visionResponse.ok || result.error) {
          const status = result.error?.code ?? visionResponse.status;
          console.error("Google Cloud Vision request failed", {
            status,
            message: result.error?.message,
          });
          throw new VisionRequestError(
            `Google Cloud Vision could not complete the search (HTTP ${status}). Check the API key, billing, and Web Detection API configuration.`,
          );
        }

        const item = result.responses?.[0];
        if (!item) {
          console.error("Google Cloud Vision returned an incomplete response");
          throw new VisionRequestError(
            "Google Cloud Vision returned an incomplete response. Try the search again.",
          );
        }
        if (item.error) {
          console.error("Google Cloud Vision image request failed", {
            status: item.error.code,
            message: item.error.message,
          });
          throw new VisionRequestError(
            "Google Cloud Vision could not process one of the selected photos. Try another JPEG, PNG, or WebP image.",
          );
        }
        return item;
      }),
    );

    const matches = results.flatMap((item, index) =>
      matchesForDetection(item.webDetection, foundAt, index + 1),
    );
    const uniqueMatches = Array.from(
      new Map(
        matches.map((match) => [
          `${match.pageUrl}:${match.matchType}`,
          match,
        ]),
      ).values(),
    );
    return response.status(200).json(uniqueMatches);
  } catch (error) {
    if (error instanceof VisionRequestError) {
      return response.status(502).json({ error: error.message });
    }

    console.error("Could not reach Google Cloud Vision", error);
    return response.status(502).json({
      error:
        error instanceof Error
          ? error.message
          : "Could not reach Google Cloud Vision. Check the server network connection and try again.",
    });
  }
}
