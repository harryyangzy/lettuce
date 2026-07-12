import { NextResponse } from "next/server";
import { exchangeCode, getMe } from "@/lib/figma";
import { SESSION_COOKIE, serialize } from "@/lib/session";
import { upsertUser } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookieState = req.headers
    .get("cookie")
    ?.match(/figma_oauth_state=([^;]+)/)?.[1];

  if (!code || !state || state !== cookieState) {
    return NextResponse.redirect(new URL("/login?error=state", url.origin));
  }

  try {
    const token = await exchangeCode(code);
    const me = await getMe(token.access_token);

    await upsertUser({
      id: me.id,
      handle: me.handle.toLowerCase().replace(/\s+/g, ""),
      name: me.handle,
      avatarUrl: me.img_url,
      figmaId: me.id,
    });

    const res = NextResponse.redirect(new URL("/dashboard", url.origin));
    res.cookies.set(
      SESSION_COOKIE,
      serialize({
        userId: me.id,
        handle: me.handle.toLowerCase().replace(/\s+/g, ""),
        name: me.handle,
        avatarUrl: me.img_url,
        figmaToken: token.access_token,
      }),
      { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 },
    );
    res.cookies.delete("figma_oauth_state");
    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.redirect(new URL("/login?error=oauth", url.origin));
  }
}
