export type UserRole = "admin" | "user";

export interface SessionUser {
  email: string;
  name: string;
  role: UserRole;
}

export const SESSION_COOKIE = "flexforge_session";

export const encodeSession = (session: SessionUser): string => {
  return encodeURIComponent(JSON.stringify(session));
};

export const decodeSession = (raw?: string | null): SessionUser | null => {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as SessionUser;
    if (!parsed?.email || !parsed?.role || !parsed?.name) return null;
    if (parsed.role !== "admin" && parsed.role !== "user") return null;
    return parsed;
  } catch {
    return null;
  }
};
