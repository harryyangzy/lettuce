import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

/** Returns the user's sync token (their user id) for the Figma plugin. */
export async function GET() {
  const session = getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    token: session.userId,
    handle: session.handle,
    apiUrl: process.env.APP_URL || "http://localhost:3000",
  });
}
