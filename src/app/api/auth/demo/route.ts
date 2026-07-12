import { NextResponse } from "next/server";
import { SESSION_COOKIE, serialize } from "@/lib/session";
import { DEMO_USER } from "@/lib/demo";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const res = NextResponse.redirect(new URL("/dashboard", url.origin));
  res.cookies.set(
    SESSION_COOKIE,
    serialize({
      userId: DEMO_USER.id,
      handle: DEMO_USER.handle,
      name: DEMO_USER.name,
      avatarUrl: DEMO_USER.avatarUrl,
      demo: true,
    }),
    {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    },
  );
  return res;
}
