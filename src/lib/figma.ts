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

/** Normalize node id for Figma URLs (35:2 → 35-2). */
export function normalizeNodeId(nodeId?: string): string | undefined {
  if (!nodeId) return undefined;
  return nodeId.replace(/:/g, "-");
}

/** Node id for the REST API (35-2 → 35:2). */
export function apiNodeId(nodeId?: string): string | undefined {
  if (!nodeId) return undefined;
  return nodeId.replace(/-/g, ":");
}

/** Build the embed URL for a Figma file/frame (Embed Kit 2.0). */
export function embedUrl(fileKey: string, nodeId?: string): string {
  const params = new URLSearchParams({ "embed-host": "lettuce" });
  const normalized = normalizeNodeId(nodeId);
  if (normalized) params.set("node-id", normalized);
  return `https://embed.figma.com/design/${fileKey}?${params.toString()}`;
}

/** Deep link to open a file in Figma. */
export function figmaFileUrl(
  fileKey: string,
  fileName: string,
  nodeId?: string,
): string {
  const slug = encodeURIComponent(fileName) || "file";
  const normalized = normalizeNodeId(nodeId);
  return `https://www.figma.com/design/${fileKey}/${slug}${
    normalized ? `?node-id=${normalized}` : ""
  }`;
}

/** Rendered PNG thumbnail via the Figma REST API. */
export async function getNodeThumbnail(
  token: string,
  fileKey: string,
  nodeId?: string,
): Promise<string | null> {
  const ids = apiNodeId(nodeId) || "0:1";
  const res = await fetch(
    `${API}/images/${fileKey}?ids=${encodeURIComponent(ids)}&format=png&scale=1`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  if (!res.ok) return null;
  const data = (await res.json()) as { images: Record<string, string | null> };
  return data.images[ids] ?? null;
}
