import {
  Env,
  VALID_STATUSES,
  getCookieValue,
  jsonResponse,
  verifySessionToken,
} from "../../_lib/auth";

async function requireAdmin(request: Request, env: Env): Promise<boolean> {
  const secret = env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD || "";
  if (!secret) return false;
  const cookieToken = getCookieValue(
    request.headers.get("Cookie"),
    "sr_admin_session"
  );
  return verifySessionToken(cookieToken, secret);
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? "").replace(/\r?\n/g, " ");
  if (/[",]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!(await requireAdmin(request, env))) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
  }

  const url = new URL(request.url);
  const status = url.searchParams.get("status")?.trim() || "";
  const q = url.searchParams.get("q")?.trim() || "";
  const from = url.searchParams.get("from")?.trim() || "";
  const to = url.searchParams.get("to")?.trim() || "";
  const format = url.searchParams.get("format")?.trim() || "json";

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (status && status !== "All") {
    conditions.push("status = ?");
    params.push(status);
  }
  if (q) {
    conditions.push(
      "(name LIKE ? OR whatsapp LIKE ? OR service LIKE ? OR details LIKE ? OR notes LIKE ?)"
    );
    const like = `%${q}%`;
    params.push(like, like, like, like, like);
  }
  if (from) {
    conditions.push("created_at >= ?");
    params.push(`${from}T00:00:00Z`);
  }
  if (to) {
    conditions.push("created_at <= ?");
    params.push(`${to}T23:59:59Z`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const stmt = env.DB.prepare(
    `SELECT id, name, whatsapp, service, price, source_page, details, channel, status, notes, created_at, updated_at
     FROM leads
     ${whereClause}
     ORDER BY created_at DESC, id DESC
     LIMIT 500`
  );

  const { results } =
    params.length > 0 ? await stmt.bind(...params).all() : await stmt.all();

  if (format === "csv") {
    const headers = [
      "ID",
      "Name",
      "WhatsApp",
      "Service",
      "Price",
      "Source Page",
      "Channel",
      "Status",
      "Details",
      "Notes",
      "Created At",
    ];
    const rows = (results || []).map((r: Record<string, unknown>) =>
      [
        r.id,
        r.name,
        r.whatsapp,
        r.service,
        r.price,
        r.source_page,
        r.channel,
        r.status,
        r.details,
        r.notes,
        r.created_at,
      ]
        .map(escapeCsvCell)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    return new Response(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="saifurrehman-cv-leads-${new Date()
          .toISOString()
          .slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  return jsonResponse({ ok: true, leads: results || [] }, 200);
};

export const onRequestPatch: PagesFunction<Env> = async ({ request, env }) => {
  if (!(await requireAdmin(request, env))) {
    return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
  }

  try {
    const body = (await request.json()) as {
      id?: number;
      status?: string;
      notes?: string;
    };
    const id = Number(body.id);
    if (!Number.isInteger(id) || id <= 0) {
      return jsonResponse({ ok: false, error: "Invalid lead id" }, 400);
    }

    const updates: string[] = [];
    const params: unknown[] = [];

    if (typeof body.status === "string") {
      if (
        !VALID_STATUSES.includes(
          body.status as (typeof VALID_STATUSES)[number]
        )
      ) {
        return jsonResponse({ ok: false, error: "Invalid status" }, 400);
      }
      updates.push("status = ?");
      params.push(body.status);
    }

    if (typeof body.notes === "string") {
      updates.push("notes = ?");
      params.push(body.notes.slice(0, 1000));
    }

    if (updates.length === 0) {
      return jsonResponse({ ok: false, error: "Nothing to update" }, 400);
    }

    updates.push("updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')");
    params.push(id);

    await env.DB.prepare(
      `UPDATE leads SET ${updates.join(", ")} WHERE id = ?`
    )
      .bind(...params)
      .run();

    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse({ ok: false, error: "Update failed" }, 400);
  }
};
