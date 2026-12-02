import { NextResponse } from "next/server";

/**
 * Step 1 of GitHub sign-in for the CMS at /admin.
 * Requires GITHUB_OAUTH_CLIENT_ID and GITHUB_OAUTH_CLIENT_SECRET.
 */
export async function GET(req: Request) {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  if (!clientId) {
    return new NextResponse("CMS sign-in is not configured.", { status: 501 });
  }
  const origin = new URL(req.url).origin;
  const state = crypto.randomUUID();
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", `${origin}/api/cms/callback`);
  url.searchParams.set("scope", "repo,user");
  url.searchParams.set("state", state);

  const res = NextResponse.redirect(url);
  res.cookies.set("cms_oauth_state", state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api/cms",
    maxAge: 600,
  });
  return res;
}
