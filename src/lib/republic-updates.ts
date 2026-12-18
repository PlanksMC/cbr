export type UpdateAudience = "public" | "confirmed";
export type UpdateStatus = "draft" | "published";

export type RepublicUpdate = {
  id: string;
  title: string;
  summary: string | null;
  body: string;
  audience: UpdateAudience;
  status: UpdateStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string;
  updated_by: string;
};

export const AUDIENCE_LABELS: Record<UpdateAudience, string> = {
  public: "Public",
  confirmed: "Confirmed accounts",
};

export const STATUS_LABELS: Record<UpdateStatus, string> = {
  draft: "Draft",
  published: "Published",
};

export function isUpdateAudience(value: unknown): value is UpdateAudience {
  return value === "public" || value === "confirmed";
}

export function isUpdateStatus(value: unknown): value is UpdateStatus {
  return value === "draft" || value === "published";
}

export function formatUpdateDate(value: string | null): string {
  if (!value) return "Not published";
  return value.slice(0, 10);
}
