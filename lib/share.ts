import { EditorState } from "@/lib/types";

export interface SharedWebsitePayload {
  version: 1;
  createdAt: string;
  state: EditorState;
}

export const encodeSharePayload = (payload: SharedWebsitePayload): string => {
  return encodeURIComponent(JSON.stringify(payload));
};

export const decodeSharePayload = (raw: string): SharedWebsitePayload | null => {
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as SharedWebsitePayload;
    if (parsed.version !== 1 || !parsed.state) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

export const createSiteSlug = (siteName: string): string => {
  const cleaned = siteName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 40);

  const suffix = Date.now().toString(36);
  return `${cleaned || "custom-site"}-${suffix}`;
};
