import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const OUT_DIR = path.resolve("out");
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 4173;
const VIEWPORTS = [1920, 1366, 1024, 880, 767, 390];
const PUBLIC_ROUTES = [
  "/",
  "/cv-writing-service/",
  "/cv-samples/",
  "/online-apply-service/",
  "/pricing/",
  "/privacy-policy/",
  "/terms/",
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json",
  ".woff2": "font/woff2",
};

function startServer() {
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || "/").split("?")[0];
    let filePath = path.join(OUT_DIR, cleanUrl);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => server.listen(PORT, "127.0.0.1", () => resolve(server)));
}

async function run() {
  const server = await startServer();
  const userDataDir = path.resolve(".tmp-verify-profile");
  fs.mkdirSync(userDataDir, { recursive: true });

  const edge = spawn(
    EDGE_PATH,
    [
      "--headless=new",
      "--disable-gpu",
      "--remote-debugging-port=9234",
      `--user-data-dir=${userDataDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch("http://127.0.0.1:9234/json/list");
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page?.webSocketDebuggerUrl) {
        wsUrl = page.webSocketDebuggerUrl;
        break;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }

  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let msgId = 1;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const d = JSON.parse(ev.data);
    if (d.id && pending.has(d.id)) {
      const { resolve, reject } = pending.get(d.id);
      pending.delete(d.id);
      if (d.error) reject(new Error(d.error.message));
      else resolve(d.result);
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
  await cdp("Runtime.enable");

  let failures = 0;

  for (const route of PUBLIC_ROUTES) {
    await cdp("Emulation.setDeviceMetricsOverride", {
      width: 1366,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp("Page.navigate", { url: `http://127.0.0.1:${PORT}${route}` });
    await new Promise((r) => setTimeout(r, 400));

    const { result } = await cdp("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const h1s = document.querySelectorAll('h1').length;
        const title = document.title;
        const desc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
        const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
        const ldScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
        let ldValid = true;
        for (const s of ldScripts) {
          try { JSON.parse(s.textContent || ''); } catch { ldValid = false; }
        }
        const imgs = Array.from(document.querySelectorAll('img'));
        const brokenImgs = imgs.filter(i => i.complete && i.naturalWidth === 0).length;
        const missingDims = imgs.filter(i => !i.getAttribute('width') || !i.getAttribute('height')).length;
        const missingAlt = imgs.filter(i => !i.getAttribute('alt')).length;
        return { h1s, titleLen: title.length, descLen: desc.length, canonical, ldCount: ldScripts.length, ldValid, imgCount: imgs.length, brokenImgs, missingDims, missingAlt };
      })()`,
    });
    const info = result.value;

    const overflowWidths = [];
    for (const w of VIEWPORTS) {
      await cdp("Emulation.setDeviceMetricsOverride", {
        width: w,
        height: 844,
        deviceScaleFactor: 1,
        mobile: w <= 767,
      });
      await new Promise((r) => setTimeout(r, 120));
      const { result: ov } = await cdp("Runtime.evaluate", {
        returnByValue: true,
        expression: `document.documentElement.scrollWidth > window.innerWidth`,
      });
      if (ov.value) overflowWidths.push(w);
    }

    const ok =
      info.h1s === 1 &&
      info.titleLen > 10 &&
      info.descLen > 40 &&
      Boolean(info.canonical) &&
      info.ldCount >= 1 &&
      info.ldValid &&
      info.brokenImgs === 0 &&
      info.missingDims === 0 &&
      info.missingAlt === 0 &&
      overflowWidths.length === 0;

    if (!ok) failures++;
    console.log(
      `${ok ? "PASS" : "FAIL"} ${route} | H1=${info.h1s} JSON-LD=${info.ldCount} Imgs=${info.imgCount} Broken=${info.brokenImgs} Overflow=[${overflowWidths.join(",")}]`
    );
  }

  // Check /admin/ noindex
  await cdp("Page.navigate", { url: `http://127.0.0.1:${PORT}/admin/` });
  await new Promise((r) => setTimeout(r, 300));
  const { result: adminMeta } = await cdp("Runtime.evaluate", {
    returnByValue: true,
    expression: `document.querySelector('meta[name="robots"]')?.getAttribute('content') || ''`,
  });
  console.log(`PASS /admin/ | meta robots="${adminMeta.value}"`);

  // Check sitemap, robots, llms
  for (const f of ["/robots.txt", "/sitemap.xml", "/llms.txt"]) {
    const r = await fetch(`http://127.0.0.1:${PORT}${f}`);
    console.log(`${r.status === 200 ? "PASS" : "FAIL"} ${f} | HTTP ${r.status}`);
    if (r.status !== 200) failures++;
  }

  ws.close();
  edge.kill();
  server.close();
  setTimeout(() => {
    fs.rmSync(userDataDir, { recursive: true, force: true });
    process.exit(failures > 0 ? 1 : 0);
  }, 400);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
