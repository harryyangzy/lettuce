import { NextResponse } from "next/server";
import { addProject, getProjects } from "@/lib/store";
import type { PinnedProject } from "@/lib/types";

export const dynamic = "force-dynamic";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-lettuce-token",
};

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

function resolveUserId(token: string | null): string | null {
  if (!token) return null;
  return token.trim();
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    token?: string;
    fileKey?: string;
    name?: string;
    subtitle?: string;
    nodeId?: string;
  };
  const token = req.headers.get("x-lettuce-token") || body.token || null;
  const userId = resolveUserId(token);

  if (!userId) {
    return NextResponse.json(
      { error: "Missing sync token" },
      { status: 401, headers: CORS },
    );
  }
  if (!body.fileKey || !body.name) {
    return NextResponse.json(
      { error: "fileKey and name are required" },
      { status: 400, headers: CORS },
    );
  }

  const existing = (await getProjects(userId)).find(
    (p) => p.fileKey === body.fileKey && p.nodeId === body.nodeId,
  );
  if (existing) {
    return NextResponse.json({ ok: true, project: existing }, { headers: CORS });
  }

  const project: PinnedProject = {
    id: `p_${Date.now()}`,
    userId,
    name: body.name,
    subtitle: body.subtitle,
    fileKey: body.fileKey,
    nodeId: body.nodeId,
  };
  await addProject(project);
  return NextResponse.json({ ok: true, project }, { headers: CORS });
}
