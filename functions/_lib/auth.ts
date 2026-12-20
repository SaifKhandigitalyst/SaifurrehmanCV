export interface Env {
  DB: D1Database;
  ADMIN_PASSWORD?: string;
  ADMIN_SESSION_SECRET?: string;
}

export const SERVICE_PRICE_MAP: Record<string, string> = {
  "CV Basic (Fresh / Student)": "Rs 499",
  "CV ATS Professional": "Rs 1,499",
  "CV International / Europass / Gulf": "Rs 1,999",
  "CV Executive / Academic": "Rs 3,999",
  "Cover Letter Add-on": "Rs 499",
  "LinkedIn Profile Optimisation": "Rs 1,499",
  "CV Review Only": "Rs 399",
  "Online Apply — Govt Job / Admission / Scholarship": "Rs 399",
  "Online Apply — Private Job": "Rs 249",
  "Motivation Letter / SOP": "Rs 999",
  "Application Letter / Job Email": "Rs 299",
  "NJP / Rozee / Indeed Profile Building": "Rs 999",
  "Biodata Design": "Rs 499",
  "Document Preparation (Resize / PDF Merge / Cleanup)": "Rs 199–399",
  "Urdu ↔ English Translation": "Rs 299/page",
  "Typing / Composing": "Rs 199/page",
  "CV + Online Apply Bundle": "From Rs 799",
  "WhatsApp Quick Inquiry": "Quote on WhatsApp",
};

export const VALID_STATUSES = [
  "New",
  "Contacted",
  "Paid",
  "In Progress",
  "Delivered",
] as const;

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function timingSafeEqual(a: string, b: string): boolean {
  const aBytes = new TextEncoder().encode(a);
  const bBytes = new TextEncoder().encode(b);
  if (aBytes.length !== bBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < aBytes.length; i++) {
    diff |= aBytes[i] ^ bBytes[i];
  }
  return diff === 0;
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function createSessionToken(secret: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24; // 24 hours
  const payload = `admin.${exp}`;
  const key = await getHmacKey(secret);
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload)
  );
  const sigHex = Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `${payload}.${sigHex}`;
}

export async function verifySessionToken(
  token: string | null | undefined,
  secret: string
): Promise<boolean> {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expStr, sigHex] = parts;
  if (role !== "admin") return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }
  const payload = `${role}.${expStr}`;
  const key = await getHmacKey(secret);
  const expectedBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload)
  );
  const expectedHex = Array.from(new Uint8Array(expectedBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return timingSafeEqual(sigHex, expectedHex);
}

export function getCookieValue(
  cookieHeader: string | null,
  name: string
): string | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const [k, ...rest] = pair.trim().split("=");
    if (k === name) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}

export function jsonResponse(
  data: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}
