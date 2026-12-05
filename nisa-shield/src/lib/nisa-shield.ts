export type ReportTarget =
  | "site_abuse_form"
  | "stopncii"
  | "google_removal";

export type Match = {
  id: string;
  foundOn: string;
  pageUrl: string;
  foundAt: string;
  relevanceScore: number | null;
  matchType: "full" | "partial" | "visual";
  platform: string;
  reportTarget: ReportTarget;
};

export type ReportDraft = {
  destination: string;
  destinationLabel: string;
  subject: string;
  body: string;
};

export function formatFoundAt(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}
