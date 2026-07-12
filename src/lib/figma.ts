/**
 * Thin Figma OAuth + REST helpers.
 *
 * Figma OAuth2 flow:
 *   1. Redirect the user to the authorize URL.
 *   2. Figma redirects back with `?code=...`.
 *   3. Exchange the code for an access token.
 *   4. Call the REST API with `Authorization: Bearer <token>`.
 *
 * Docs: https://www.figma.com/developers/api#oauth2
 */

const AUTH_URL = "https://www.figma.com/oauth";
const TOKEN_URL = "https://www.figma.com/api/oauth/token";
const API = "https://api.figma.com/v1";

export function figmaConfigured(): boolean {
  return Boolean(
    process.env.FIGMA_CLIENT_ID && process.env.FIGMA_CLIENT_SECRET,
  );
}

export function redirectUri(): string {
  const base = process.env.APP_URL || "http://localhost:3000";
  return `${base}/api/auth/figma/callback`;
}

export function authorizeUrl(state: string): string {
  const params = new URLSearchParams({
    client_id: process.env.FIGMA_CLIENT_ID || "",
    redirect_uri: redirectUri(),
    scope: "file_read",
    state,
    response_type: "code",
  });
  return `${AUTH_URL}?${params.toString()}`;
}

export interface FigmaToken {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user_id: string;
}

export async function exchangeCode(code: string): Promise<FigmaToken> {
  const body = new URLSearchParams({
    client_id: process.env.FIGMA_CLIENT_ID || "",
    client_secret: process.env.FIGMA_CLIENT_SECRET || "",
    redirect_uri: redirectUri(),
    code,
    grant_type: "authorization_code",
  });
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) {
    throw new Error(`Figma token exchange failed: ${res.status}`);
  }
  return (await res.json()) as FigmaToken;
}

export interface FigmaUser {
  id: string;
  handle: string;
  email: string;
  img_url: string;
}

export async function getMe(token: string): Promise<FigmaUser> {
  const res = await fetch(`${API}/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Figma /me failed: ${res.status}`);
  return (await res.json()) as FigmaUser;
}

/** Fetch lightweight file metadata (name + thumbnail) for a pinned project. */
export async function getFileMeta(
  token: string,
  fileKey: string,
): Promise<{ name: string; thumbnailUrl: string } | null> {
  const res = await fetch(`${API}/files/${fileKey}?depth=1`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { name: string; thumbnailUrl: string };
  return { name: data.name, thumbnailUrl: data.thumbnailUrl };
}

/** Build the public embed URL for a Figma file/frame. */
export function embedUrl(fileKey: string, nodeId?: string): string {
  const fileUrl = `https://www.figma.com/design/${fileKey}/lettuce${
    nodeId ? `?node-id=${encodeURIComponent(nodeId)}` : ""
  }`;
  return `https://www.figma.com/embed?embed_host=lettuce&url=${encodeURIComponent(
    fileUrl,
  )}`;
}
