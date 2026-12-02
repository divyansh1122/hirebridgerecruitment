import { type NextRequest, NextResponse } from "next/server";

/** Step 2 of GitHub sign-in: exchange the code and hand the token to Decap CMS. */
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const expected = req.cookies.get("cms_oauth_state")?.value;

  const respond = (status: "success" | "error", payload: Record<string, string>) => {
    const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
    const html = `<!doctype html><html><body><script>
(function () {
  function receive(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(${JSON.stringify(message)}, e.origin);
    window.removeEventListener("message", receive, false);
  }
  window.addEventListener("message", receive, false);
  window.opener.postMessage("authorizing:github", window.location.origin);
})();
</script></body></html>`;
    const res = new NextResponse(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    res.cookies.delete("cms_oauth_state");
    return res;
  };

  if (!code || !state || !expected || state !== expected) {
    return respond("error", { message: "Sign-in could not be verified. Close this window and try again." });
  }

  const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: process.env.GITHUB_OAUTH_CLIENT_ID,
      client_secret: process.env.GITHUB_OAUTH_CLIENT_SECRET,
      code,
    }),
  });
  const data = (await tokenRes.json().catch(() => ({}))) as { access_token?: string; error_description?: string };
  if (!data.access_token) {
    return respond("error", { message: data.error_description ?? "GitHub sign-in failed." });
  }
  return respond("success", { token: data.access_token, provider: "github" });
}
