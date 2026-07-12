import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE = "lettuce_session";
const SECRET = process.env.AUTH_SECRET || "dev-only-insecure-secret-change-me";

export interface Session {
  userId: string;
  handle: string;
  name: string;
  avatarUrl?: string;
  /** Present only for real Figma logins; used to call the Figma API. */
  figmaToken?: string;
  demo?: boolean;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", SECRET).update(payload).digest("base64url");
}

export function serialize(session: Session): string {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function deserialize(token: string | undefined): Session | null {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  if (sign(payload) !== sig) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString()) as Session;
  } catch {
    return null;
  }
}

/** Read the current session (server components / route handlers). */
export function getSession(): Session | null {
  return deserialize(cookies().get(COOKIE)?.value);
}

export const SESSION_COOKIE = COOKIE;
