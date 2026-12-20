import {
  Env,
  createSessionToken,
  getCookieValue,
  jsonResponse,
  timingSafeEqual,
  verifySessionToken,
} from "../../_lib/auth";

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const secret = env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD || "";
  if (!secret) {
    return jsonResponse({ authenticated: false }, 200);
  }
  const cookieToken = getCookieValue(
    request.headers.get("Cookie"),
    "sr_admin_session"
  );
  const valid = await verifySessionToken(cookieToken, secret);
  return jsonResponse({ authenticated: valid }, 200);
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const expectedPassword = env.ADMIN_PASSWORD;
  if (!expectedPassword) {
    return jsonResponse(
      { ok: false, error: "ADMIN_PASSWORD is not configured in Cloudflare." },
      500
    );
  }

  try {
    const body = (await request.json()) as { password?: string };
    const provided = (body.password || "").trim();
    if (!provided || !timingSafeEqual(provided, expectedPassword)) {
      return jsonResponse({ ok: false, error: "Incorrect password." }, 401);
    }

    const secret = env.ADMIN_SESSION_SECRET || expectedPassword;
    const token = await createSessionToken(secret);

    return jsonResponse(
      { ok: true },
      200,
      {
        "Set-Cookie": `sr_admin_session=${encodeURIComponent(
          token
        )}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`,
      }
    );
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request." }, 400);
  }
};

export const onRequestDelete: PagesFunction<Env> = async () => {
  return jsonResponse(
    { ok: true },
    200,
    {
      "Set-Cookie":
        "sr_admin_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0",
    }
  );
};
