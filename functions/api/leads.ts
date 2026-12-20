import {
  Env,
  SERVICE_PRICE_MAP,
  jsonResponse,
  sha256Hex,
} from "../_lib/auth";

interface LeadPayload {
  name?: string;
  whatsapp?: string;
  service?: string;
  sourcePage?: string;
  details?: string;
  channel?: "form" | "whatsapp_click";
  website?: string; // honeypot
}

function normalizePakistanWhatsapp(raw: string): string | null {
  const digits = raw.replace(/[^\d+]/g, "");
  if (/^03\d{9}$/.test(digits)) return digits;
  if (/^\+?923\d{9}$/.test(digits)) {
    return "0" + digits.replace(/^\+?92/, "");
  }
  if (/^\+?\d{10,15}$/.test(digits)) return digits;
  return null;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const body = (await request.json()) as LeadPayload;

    // Honeypot check: bots fill hidden 'website' field
    if (body.website && body.website.trim().length > 0) {
      return jsonResponse({ ok: true, id: 0 }, 200);
    }

    const channel = body.channel === "whatsapp_click" ? "whatsapp_click" : "form";
    const sourcePage = (body.sourcePage || "/").slice(0, 120);
    const serviceKey = (body.service || "WhatsApp Quick Inquiry").trim();
    const price = SERVICE_PRICE_MAP[serviceKey] ?? "Custom Quote";

    const ip =
      request.headers.get("CF-Connecting-IP") ||
      request.headers.get("X-Forwarded-For") ||
      "unknown";
    const ipHash = await sha256Hex(ip);

    // Rate limit: max 12 submissions per IP per 10 minutes
    const nowSec = Math.floor(Date.now() / 1000);
    const windowSec = 600;
    const existingLimit = await env.DB.prepare(
      "SELECT count, window_start FROM rate_limits WHERE ip_hash = ?"
    )
      .bind(ipHash)
      .first<{ count: number; window_start: number }>();

    if (existingLimit) {
      if (nowSec - existingLimit.window_start < windowSec) {
        if (existingLimit.count >= 12) {
          return jsonResponse(
            {
              ok: false,
              error:
                "Too many requests. Please message directly on WhatsApp 0347 9007473.",
            },
            429
          );
        }
        await env.DB.prepare(
          "UPDATE rate_limits SET count = count + 1 WHERE ip_hash = ?"
        )
          .bind(ipHash)
          .run();
      } else {
        await env.DB.prepare(
          "UPDATE rate_limits SET count = 1, window_start = ? WHERE ip_hash = ?"
        )
          .bind(nowSec, ipHash)
          .run();
      }
    } else {
      await env.DB.prepare(
        "INSERT INTO rate_limits (ip_hash, count, window_start) VALUES (?, 1, ?)"
      )
        .bind(ipHash, nowSec)
        .run();
    }

    if (channel === "whatsapp_click") {
      const result = await env.DB.prepare(
        `INSERT INTO leads (name, whatsapp, service, price, source_page, details, channel, status, ip_hash)
         VALUES (?, ?, ?, ?, ?, ?, 'whatsapp_click', 'New', ?)`
      )
        .bind(
          "WhatsApp Visitor",
          "Clicked wa.me",
          serviceKey,
          price,
          sourcePage,
          (body.details || "").slice(0, 500),
          ipHash
        )
        .run();

      return jsonResponse({ ok: true, id: result.meta.last_row_id }, 201);
    }

    const name = (body.name || "").trim();
    const whatsappNormalized = normalizePakistanWhatsapp(body.whatsapp || "");
    const details = (body.details || "").trim().slice(0, 1000);

    if (name.length < 2 || name.length > 80) {
      return jsonResponse(
        { ok: false, error: "Please enter your full name (2–80 characters)." },
        400
      );
    }
    if (!whatsappNormalized) {
      return jsonResponse(
        {
          ok: false,
          error:
            "Please enter a valid WhatsApp number (e.g. 0300 1234567 or +923001234567).",
        },
        400
      );
    }

    const result = await env.DB.prepare(
      `INSERT INTO leads (name, whatsapp, service, price, source_page, details, channel, status, ip_hash)
       VALUES (?, ?, ?, ?, ?, ?, 'form', 'New', ?)`
    )
      .bind(name, whatsappNormalized, serviceKey, price, sourcePage, details, ipHash)
      .run();

    return jsonResponse(
      {
        ok: true,
        id: result.meta.last_row_id,
        service: serviceKey,
        price,
      },
      201
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: "Could not save your request right now. Please message on WhatsApp 0347 9007473.",
      },
      500
    );
  }
};
