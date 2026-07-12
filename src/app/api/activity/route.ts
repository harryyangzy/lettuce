import { NextResponse } from "next/server";
import { getActivity, recordActivity } from "@/lib/store";
import { getUser } from "@/lib/store";
import {
  buildHeatmap,
  currentStreak,
  layersThisMonth,
  longestStreak,
  totalLayers,
} from "@/lib/streak";

export const dynamic = "force-dynamic";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-lettuce-token",
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

/** Resolve a sync token to a user id. For the MVP the token *is* the user id. */
function resolveUserId(token: string | null): string | null {
  if (!token) return null;
  return token.trim();
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    token?: string;
    fileKey?: string;
    fileName?: string;
    layers?: number;
  };
  const token = req.headers.get("x-lettuce-token") || body.token || null;
  const userId = resolveUserId(token);

  if (!userId) {
    return NextResponse.json(
      { error: "Missing sync token" },
      { status: 401, headers: CORS },
    );
  }
  if (!body.fileKey || typeof body.layers !== "number") {
    return NextResponse.json(
      { error: "fileKey and layers are required" },
      { status: 400, headers: CORS },
    );
  }

  await recordActivity({
    userId,
    date: new Date().toISOString().slice(0, 10),
    fileKey: body.fileKey,
    fileName: body.fileName || "Untitled",
    layers: Math.max(0, Math.round(body.layers)),
  });

  const activity = await getActivity(userId);
  return NextResponse.json(
    {
      ok: true,
      streak: currentStreak(activity),
      layersThisMonth: layersThisMonth(activity),
    },
    { headers: CORS },
  );
}

export async function GET(req: Request) {
  const handle = new URL(req.url).searchParams.get("user");
  if (!handle) {
    return NextResponse.json(
      { error: "user query param required" },
      { status: 400, headers: CORS },
    );
  }
  const user = await getUser(handle);
  if (!user) {
    return NextResponse.json({ error: "not found" }, { status: 404, headers: CORS });
  }
  const activity = await getActivity(user.id);
  const { weeks, monthLabels } = buildHeatmap(activity);
  return NextResponse.json(
    {
      handle,
      streak: currentStreak(activity),
      longestStreak: longestStreak(activity),
      layersThisMonth: layersThisMonth(activity),
      totalLayers: totalLayers(activity),
      weeks,
      monthLabels,
    },
    { headers: CORS },
  );
}
