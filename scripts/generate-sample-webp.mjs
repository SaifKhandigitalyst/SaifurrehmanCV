import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const OUT_DIR = path.resolve("public/images/samples");
const OG_PATH = path.resolve("public/images/og-saifurrehman-cv.webp");

fs.mkdirSync(OUT_DIR, { recursive: true });

// Load samples from src/data/samples.ts by parsing or importing via ts? Let's define the 12 sample specs cleanly or read from TS.
// To keep this script zero-dependency ESM, we read src/data/samples.ts? Even simpler: let's import or parse?
// Actually, let's inline a lightweight TS strip or just read the JSON data? No, let's keep a clean JSON/ESM or parse with regex?
// Better: Node 24 supports running TypeScript directly with --experimental-strip-types! Let's verify or use dynamic import!
const { CV_SAMPLES } = await import("../src/data/samples.ts");

function getTheme(variant) {
  switch (variant) {
    case "modern-violet":
      return {
        bg: "#FFFFFF",
        headerBg: "#FFFFFF",
        headerText: "#1E1B4B",
        accent: "#614CE1",
        rule: "#DDD6FE",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#F5F3FF",
        pillText: "#4C1D95",
        fontHead: "'Segoe UI', Arial, sans-serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
      };
    case "teacher-serif":
      return {
        bg: "#FFFFFF",
        headerBg: "#FFFFFF",
        headerText: "#0B1F3A",
        accent: "#614CE1",
        rule: "#CBD5E1",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#F8FAFC",
        pillText: "#0B1F3A",
        fontHead: "Georgia, 'Times New Roman', serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: true,
      };
    case "ats-tech":
      return {
        bg: "#FFFFFF",
        headerBg: "#FFFFFF",
        headerText: "#0F172A",
        accent: "#5B21B6",
        rule: "#E2E8F0",
        text: "#0F172A",
        muted: "#475569",
        pillBg: "#F1F5F9",
        pillText: "#1E293B",
        fontHead: "'Segoe UI', Arial, sans-serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
      };
    case "banking-navy":
      return {
        bg: "#FFFFFF",
        headerBg: "#FFFFFF",
        headerText: "#0B1F3A",
        accent: "#9A7B2C",
        rule: "#CBD5E1",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#F8FAFC",
        pillText: "#0B1F3A",
        fontHead: "Georgia, serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
      };
    case "sales-warm":
      return {
        bg: "#FFFFFF",
        headerBg: "#FAF8F5",
        headerText: "#1E1B4B",
        accent: "#614CE1",
        rule: "#E5E7EB",
        text: "#1F2937",
        muted: "#4B5563",
        pillBg: "#F3F0FF",
        pillText: "#4C1D95",
        fontHead: "'Segoe UI', Arial, sans-serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
      };
    case "gulf-band":
      return {
        bg: "#FFFFFF",
        headerBg: "#0B1F3A",
        headerText: "#FFFFFF",
        accent: "#614CE1",
        rule: "#CBD5E1",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#F1F5F9",
        pillText: "#0B1F3A",
        fontHead: "'Segoe UI', Arial, sans-serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
        darkHeader: true,
        showPhotoBox: true,
      };
    case "europass-grid":
      return {
        bg: "#FFFFFF",
        headerBg: "#F8FAFC",
        headerText: "#1E3A5F",
        accent: "#3B5998",
        rule: "#CBD5E1",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#EFF6FF",
        pillText: "#1E3A5F",
        fontHead: "'Segoe UI', Arial, sans-serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
        europass: true,
      };
    case "executive-gold":
      return {
        bg: "#FFFFFF",
        headerBg: "#FFFFFF",
        headerText: "#111827",
        accent: "#614CE1",
        rule: "#B89742",
        text: "#1F2937",
        muted: "#4B5563",
        pillBg: "#F9FAFB",
        pillText: "#111827",
        fontHead: "Georgia, serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
      };
    case "nurse-teal":
      return {
        bg: "#FFFFFF",
        headerBg: "#FFFFFF",
        headerText: "#0F4C5C",
        accent: "#614CE1",
        rule: "#CCFBF1",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#F0FDFA",
        pillText: "#0F4C5C",
        fontHead: "'Segoe UI', Arial, sans-serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
      };
    case "engineer-slate":
      return {
        bg: "#FFFFFF",
        headerBg: "#F8FAFC",
        headerText: "#0F172A",
        accent: "#614CE1",
        rule: "#CBD5E1",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#F1F5F9",
        pillText: "#0F172A",
        fontHead: "'Segoe UI', Arial, sans-serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
      };
    case "student-mint":
      return {
        bg: "#FFFFFF",
        headerBg: "#FFFFFF",
        headerText: "#1E1B4B",
        accent: "#614CE1",
        rule: "#D1FAE5",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#ECFDF5",
        pillText: "#065F46",
        fontHead: "'Segoe UI', Arial, sans-serif",
        fontBody: "'Segoe UI', Arial, sans-serif",
        centered: false,
      };
    case "academic-ink":
    default:
      return {
        bg: "#FFFFFF",
        headerBg: "#FFFFFF",
        headerText: "#0B1F3A",
        accent: "#614CE1",
        rule: "#CBD5E1",
        text: "#1E293B",
        muted: "#475569",
        pillBg: "#F8FAFC",
        pillText: "#0B1F3A",
        fontHead: "Georgia, serif",
        fontBody: "Georgia, serif",
        centered: false,
      };
  }
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildSampleHtml(sample) {
  const t = getTheme(sample.designVariant);
  const displayName = sample.fictionalName.replace(" — SAMPLE", "");

  const expHtml = sample.experience
    .map(
      (exp) => `
      <div style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">
          <div style="font-weight:700;font-size:15px;color:${t.headerText};">${escapeHtml(exp.role)} — <span style="font-weight:600;color:${t.muted};">${escapeHtml(exp.org)}</span></div>
          <div style="font-size:12.5px;color:${t.muted};white-space:nowrap;font-variant-numeric:tabular-nums;">${escapeHtml(exp.period)}</div>
        </div>
        <ul style="margin:6px 0 0 18px;padding:0;line-height:1.5;font-size:13.5px;color:${t.text};">
          ${exp.bullets.map((b) => `<li style="margin-bottom:3px;">${escapeHtml(b)}</li>`).join("")}
        </ul>
      </div>`
    )
    .join("");

  const eduHtml = sample.education
    .map(
      (e) =>
        `<div style="font-size:13.5px;line-height:1.5;margin-bottom:4px;color:${t.text};">${escapeHtml(e)}</div>`
    )
    .join("");

  const skillsHtml = sample.skills
    .map(
      (sk) =>
        `<span style="display:inline-block;background:${t.pillBg};color:${t.pillText};border:1px solid ${t.rule};border-radius:4px;padding:4px 9px;font-size:12px;font-weight:600;margin:0 6px 6px 0;">${escapeHtml(sk)}</span>`
    )
    .join("");

  const extraHtml = sample.extraBlock
    ? `
      <div style="margin-top:16px;">
        <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${t.accent};border-bottom:1.5px solid ${t.rule};padding-bottom:4px;margin-bottom:8px;">${escapeHtml(sample.extraBlock.label)}</div>
        ${sample.extraBlock.lines
          .map(
            (l) =>
              `<div style="font-size:13px;line-height:1.5;color:${t.text};margin-bottom:3px;">${escapeHtml(l)}</div>`
          )
          .join("")}
      </div>`
    : "";

  const headerPad = t.darkHeader ? "28px 36px" : "24px 36px 16px";
  const headerAlign = t.centered ? "text-align:center;" : "";

  return `<!doctype html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background:${t.bg};color:${t.text};font-family:${t.fontBody};width:800px;height:1131px;box-sizing:border-box;overflow:hidden;position:relative;">
  <!-- Top-right SAMPLE badge inside image -->
  <div style="position:absolute;top:16px;right:18px;z-index:20;background:#FFFFFF;color:#1E1B4B;border:1.5px solid #614CE1;border-radius:999px;padding:4px 12px;font-size:11.5px;font-weight:700;letter-spacing:0.03em;box-shadow:0 2px 6px rgba(15,23,42,0.08);">
    SAMPLE — Fictional data
  </div>

  <!-- Header -->
  <div style="background:${t.headerBg};padding:${headerPad};border-bottom:2px solid ${t.rule};${headerAlign}display:flex;justify-content:${t.centered ? "center" : "space-between"};align-items:center;gap:20px;">
    <div>
      <div style="font-family:${t.fontHead};font-size:28px;font-weight:700;color:${t.headerText};letter-spacing:-0.01em;">${escapeHtml(displayName)}</div>
      <div style="font-size:15px;font-weight:600;color:${t.darkHeader ? "#DDD6FE" : t.accent};margin-top:3px;">${escapeHtml(sample.targetRole)}</div>
      <div style="font-size:12.5px;color:${t.darkHeader ? "#CBD5E1" : t.muted};margin-top:6px;">${escapeHtml(sample.locationLine)}</div>
    </div>
    ${
      t.showPhotoBox
        ? `<div style="width:76px;height:90px;border:1.5px dashed #94A3B8;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#CBD5E1;margin-top:24px;flex-shrink:0;">Photo<br/>(Sample)</div>`
        : ""
    }
  </div>

  <!-- Main Body -->
  <div style="padding:22px 36px 28px;">
    <div style="margin-bottom:16px;">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${t.accent};border-bottom:1.5px solid ${t.rule};padding-bottom:4px;margin-bottom:8px;">Professional Summary</div>
      <p style="margin:0;font-size:13.5px;line-height:1.55;color:${t.text};">${escapeHtml(sample.summary)}</p>
    </div>

    <div style="margin-bottom:16px;">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${t.accent};border-bottom:1.5px solid ${t.rule};padding-bottom:4px;margin-bottom:10px;">Work Experience (Fictional Sample)</div>
      ${expHtml}
    </div>

    <div style="margin-bottom:16px;">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${t.accent};border-bottom:1.5px solid ${t.rule};padding-bottom:4px;margin-bottom:8px;">Education (Fictional Sample)</div>
      ${eduHtml}
    </div>

    <div style="margin-bottom:16px;">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${t.accent};border-bottom:1.5px solid ${t.rule};padding-bottom:4px;margin-bottom:8px;">Key Skills</div>
      <div>${skillsHtml}</div>
    </div>

    <div>
      <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${t.accent};border-bottom:1.5px solid ${t.rule};padding-bottom:4px;margin-bottom:6px;">Languages</div>
      <div style="font-size:13px;color:${t.text};line-height:1.5;">${escapeHtml(sample.languages.join(" · "))}</div>
    </div>

    ${extraHtml}
  </div>

  <!-- Footer note inside preview -->
  <div style="position:absolute;bottom:14px;left:36px;right:36px;border-top:1px solid #E2E8F0;padding-top:8px;display:flex;justify-content:space-between;font-size:10.5px;color:#64748B;">
    <span>SAMPLE — Fictional data for design demonstration only</span>
    <span>saifurrehman.cv · ${sample.pages === "two" ? "2-Page Format Preview" : "1-Page A4 Format"}</span>
  </div>
</body>
</html>`;
}

function buildOgHtml() {
  return `<!doctype html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;width:1200px;height:630px;background:#0B1F3A;color:#FFFFFF;font-family:'Segoe UI',Arial,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:56px 64px;box-sizing:border-box;">
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <div style="font-size:22px;font-weight:700;letter-spacing:-0.01em;color:#FFFFFF;">saifurrehman.cv</div>
    <div style="background:#614CE1;color:#FFFFFF;padding:8px 18px;border-radius:999px;font-size:16px;font-weight:600;">WhatsApp: 0347 9007473</div>
  </div>
  <div>
    <div style="font-size:52px;font-weight:800;line-height:1.12;letter-spacing:-0.02em;max-width:960px;">
      Professional CV Writing &amp; Online Apply Service — Pakistan
    </div>
    <div style="font-size:24px;color:#CBD5E1;margin-top:20px;max-width:900px;line-height:1.45;">
      CV Basic Rs 499 · ATS CV Rs 1,499 · Europass &amp; Gulf Rs 1,999 · Govt &amp; University Online Apply Rs 399
    </div>
  </div>
  <div style="display:flex;gap:32px;font-size:17px;color:#DDD6FE;border-top:1px solid rgba(255,255,255,0.16);padding-top:20px;">
    <span>24–48h Delivery</span>
    <span>2 Revisions Included</span>
    <span>Preview Before Submit</span>
    <span>Private Service (7-Day Doc Deletion)</span>
  </div>
</body>
</html>`;
}

async function run() {
  const userDataDir = path.resolve(".tmp-edge-profile");
  fs.mkdirSync(userDataDir, { recursive: true });

  const edge = spawn(
    EDGE_PATH,
    [
      "--headless=new",
      "--disable-gpu",
      "--remote-debugging-port=9233",
      `--user-data-dir=${userDataDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  // Wait for CDP
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch("http://127.0.0.1:9233/json/list");
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) {
        wsUrl = page.webSocketDebuggerUrl;
        break;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  if (!wsUrl) {
    edge.kill();
    throw new Error("Could not connect to headless Edge CDP");
  }

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });

  let msgId = 1;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const data = JSON.parse(ev.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) reject(new Error(data.error.message));
      else resolve(data.result);
    }
  });

  function cdp(method, params = {}) {
    const id = msgId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await cdp("Page.enable");

  async function renderToWebp(html, width, height, scale, quality, outPath) {
    await cdp("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: scale,
      mobile: false,
    });
    const { frameTree } = await cdp("Page.getFrameTree");
    await cdp("Page.setDocumentContent", {
      frameId: frameTree.frame.id,
      html,
    });
    await new Promise((r) => setTimeout(r, 80));
    const { data } = await cdp("Page.captureScreenshot", {
      format: "webp",
      quality,
    });
    fs.writeFileSync(outPath, Buffer.from(data, "base64"));
  }

  for (const sample of CV_SAMPLES) {
    const html = buildSampleHtml(sample);
    const thumbPath = path.join(OUT_DIR, `${sample.slug}.webp`);
    const zoomPath = path.join(OUT_DIR, `${sample.slug}-zoom.webp`);
    await renderToWebp(html, 800, 1131, 1, 82, thumbPath);
    await renderToWebp(html, 800, 1131, 2, 85, zoomPath);
    const thumbKb = Math.round(fs.statSync(thumbPath).size / 1024);
    const zoomKb = Math.round(fs.statSync(zoomPath).size / 1024);
    console.log(`Generated ${sample.slug}.webp (${thumbKb} KB) + zoom (${zoomKb} KB)`);
  }

  await renderToWebp(buildOgHtml(), 1200, 630, 1, 86, OG_PATH);
  console.log("Generated og-saifurrehman-cv.webp");

  ws.close();
  edge.kill();
  fs.rmSync(userDataDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
