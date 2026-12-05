import type { NextApiRequest, NextApiResponse } from "next";
import type { Match, ReportDraft, ReportTarget } from "@/lib/nisa-shield";
import { formatFoundAt } from "@/lib/nisa-shield";

const destinations: Record<Exclude<ReportTarget, "site_abuse_form">, string> = {
  stopncii: "https://stopncii.org/",
  google_removal:
    "https://support.google.com/websearch/answer/6302812?hl=en",
};

function isReportTarget(value: unknown): value is ReportTarget {
  return (
    value === "site_abuse_form" ||
    value === "stopncii" ||
    value === "google_removal"
  );
}

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isMatch(value: unknown): value is Match {
  if (!value || typeof value !== "object") return false;
  const match = value as Partial<Match>;
  return (
    typeof match.id === "string" &&
    typeof match.foundOn === "string" &&
    typeof match.pageUrl === "string" &&
    isHttpUrl(match.pageUrl) &&
    typeof match.foundAt === "string" &&
    Number.isFinite(Date.parse(match.foundAt)) &&
    typeof match.platform === "string" &&
    (match.relevanceScore === null ||
      (typeof match.relevanceScore === "number" &&
        Number.isFinite(match.relevanceScore))) &&
    (match.matchType === "full" ||
      match.matchType === "partial" ||
      match.matchType === "visual") &&
    isReportTarget(match.reportTarget)
  );
}

function createDraft(match: Match): ReportDraft {
  if (match.id.startsWith("demo-match-")) {
    return {
      destination: "https://example.com/demo-report-destination",
      destinationLabel: "Demo destination (not a real reporting form)",
      subject: "Sample report draft — demo only",
      body: `This is a sample report draft for preview only. The image result is fictional demo data and does not refer to a real person, image, or website.\n\nSample page: ${match.pageUrl}\n\nNo report has been sent. Do not use this sample to contact a real site.`,
    };
  }

  const foundDate = formatFoundAt(match.foundAt);
  const reference = `Page: ${match.pageUrl}\nSource: ${match.foundOn} (${match.platform})\nDate found: ${foundDate}`;
  const target = match.reportTarget;

  if (target === "stopncii") {
    return {
      destination: destinations.stopncii,
      destinationLabel: "StopNCII",
      subject: "Review available image-protection options",
      body: `I found a possible non-consensual synthetic image at the page below. Please review whether this content and my situation are eligible for your partner-platform protection process. I understand this service may require an image hash and may not cover every synthetic image or platform.\n\n${reference}\n\nI am making this request myself. No report has been sent.`,
    };
  }

  if (target === "google_removal") {
    return {
      destination: destinations.google_removal,
      destinationLabel: "Google Search removal",
      subject: "Request review of an explicit image in Search",
      body: `I am requesting a review of a search result that appears to show a non-consensual synthetic explicit image of me. Please review the result for removal from Search under your applicable policies. I understand this request concerns the search result and does not remove content from the source website.\n\n${reference}\n\nI am making this request myself. No report has been sent.`,
    };
  }

  return {
    destination: match.pageUrl,
    destinationLabel: "Source page (find the site's reporting form)",
    subject: `Request to review image on ${match.foundOn}`,
    body: `Hello,\n\nI am the person depicted in the image at the page below. I would like to ask about the options to review or remove it under your site's image and privacy policies. Please let me know what information you need.\n\n${reference}\n\nI am making this request myself. No report has been sent.`,
  };
}

export default function handler(
  request: NextApiRequest,
  response: NextApiResponse<ReportDraft | { error: string }>,
) {
  if (request.method === "GET") {
    const sampleMatch: Match = {
      id: "demo-match-report",
      foundOn: "Sample image listing (demo only)",
      pageUrl: "https://example.com/demo-image-result",
      foundAt: new Date().toISOString(),
      relevanceScore: null,
      matchType: "visual",
      platform: "NisaShield Demo",
      reportTarget: "site_abuse_form",
    };
    return response.status(200).json(createDraft(sampleMatch));
  }

  if (request.method !== "POST") {
    response.setHeader("Allow", "GET, POST");
    return response.status(405).json({ error: "Use GET for a demo draft or POST to prepare a report for a match." });
  }

  if (!isMatch(request.body)) {
    return response.status(400).json({ error: "A valid match is required." });
  }

  return response.status(200).json(createDraft(request.body));
}
