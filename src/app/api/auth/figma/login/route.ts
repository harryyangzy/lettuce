import crypto from "crypto";
import { NextResponse } from "next/server";
import { authorizeUrl, figmaConfigured } from "@/lib/figma";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  if (!figmaConfigured()) {
    return NextResponse.redirect(new URL("/login", url.origin));
  }
  const state = crypto.randomBytes(16).toString("hex");
  const res = NextResponse.redirect(authorizeUrl(state));
  res.cookies.set("figma_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  return res;
}
