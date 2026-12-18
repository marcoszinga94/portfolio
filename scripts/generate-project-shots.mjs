import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

/**
 * Genera las capturas de los proyectos a partir de su `enlace` en src/data/cv.ts.
 *
 * Usa Chromium headless (del sistema) vía CDP, sin dependencias externas, y guarda:
 * - Portada 1200x675 en public/Images/paginas/<imagen>.webp (tarjetas).
 * - Galería de escritorio y móvil en public/Images/paginas/<slug>/.
 *
 * Uso:
 *   npm run generate-shots            # todos los proyectos
 *   node scripts/generate-project-shots.mjs --only=kura
 *   CHROME_PATH=/usr/bin/chromium npm run generate-shots
 */

const dataModule = await import("../src/data/cv.ts");
const proyectosPublicos = dataModule.proyectosPublicos;

const OUT_DIR = path.resolve(process.cwd(), "public/Images/paginas");
const DESKTOP_VIEWPORT = { width: 1200, height: 675 };
const MOBILE_VIEWPORT = { width: 390, height: 844 };
const SETTLE_MS = Number(process.env.SHOT_SETTLE_MS || 2200);
const LOAD_TIMEOUT_MS = 30000;
const DEBUG_PORT = Number(process.env.CHROME_PORT || 9333);
const DESKTOP_UA =
  process.env.SHOT_UA ||
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36";
const MOBILE_UA =
  process.env.SHOT_MOBILE_UA ||
  "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Mobile Safari/537.36";

const DEFAULT_FRACTIONS = {
  desktop: [0.42, 0.75],
  mobile: [0, 0.4, 0.72],
};

// Posiciones de scroll afinadas por proyecto para que cada captura caiga en una sección útil.
const CAPTURE_PROFILES = {
  turnomaster: { desktop: [0.283, 0.782], mobile: [0, 0.4, 0.72] },
  espartagym: { desktop: [0.26, 0.54], mobile: [0, 0.46, 0.77] },
  "el-socorro": { desktop: [0.42, 0.67], mobile: [0, 0.4, 0.72] },
};

const onlyArg = process.argv.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.split("=")[1] : null;

const proyectos = only ? proyectosPublicos.filter((p) => p.imagen === only) : proyectosPublicos;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function isReachable(url) {
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "user-agent": DESKTOP_UA },
      signal: AbortSignal.timeout(15000),
    });

    // 403/429 suelen ser bloqueos a bots: dejamos que Chromium lo intente.
    if (response.status === 403 || response.status === 429) return true;
    return response.ok;
  } catch {
    return false;
  }
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "chromium",
    "chromium-browser",
    "google-chrome",
    "google-chrome-stable",
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (candidate.includes("/") && spawnSync(candidate, ["--version"]).status === 0) {
      return candidate;
    }
    const which = spawnSync("which", [candidate], { encoding: "utf8" });
    if (which.status === 0 && which.stdout.trim()) return which.stdout.trim();
  }
  return null;
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        this.listeners.get(msg.method)?.forEach((cb) => cb(msg.params));
      }
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.id;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  once(method, timeoutMs = LOAD_TIMEOUT_MS) {
    return new Promise((resolve, reject) => {
      const cbs = this.listeners.get(method) ?? new Set();
      this.listeners.set(method, cbs);
      const cb = (params) => {
        clearTimeout(timer);
        cbs.delete(cb);
        resolve(params);
      };
      cbs.add(cb);
      const timer = setTimeout(() => {
        cbs.delete(cb);
        reject(new Error(`Timeout esperando ${method}`));
      }, timeoutMs);
    });
  }
}

async function waitForBrowser() {
  for (let i = 0; i < 100; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
      if (res.ok) return;
    } catch {
      // todavía arrancando
    }
    await sleep(150);
  }
  throw new Error("Chromium no respondió en el puerto de debug");
}

async function getPageTarget() {
  const list = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json();
  const page = list.find((t) => t.type === "page");
  if (!page) throw new Error("No hay pestaña disponible en Chromium");
  return page.webSocketDebuggerUrl;
}

const chromePath = findChrome();
if (!chromePath) {
  console.error("✖ No encontré Chromium. Definí la variable CHROME_PATH apuntando al ejecutable.");
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
const profileDir = mkdtempSync(path.join(tmpdir(), "shots-profile-"));
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${profileDir}`,
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "ignore"] },
);

const cdp = await (async () => {
  await waitForBrowser();
  const wsUrl = await getPageTarget();
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });
  const client = new CDP(ws);
  await client.send("Page.enable");
  return client;
})();

async function setViewport(viewport, mobile, userAgent) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    ...viewport,
    deviceScaleFactor: 1,
    mobile,
  });
  await cdp.send("Emulation.setUserAgentOverride", { userAgent });
}

async function navigate(url) {
  const loaded = cdp.once("Page.loadEventFired");
  await cdp.send("Page.navigate", { url });
  await loaded.catch(() => {});
  await sleep(SETTLE_MS);
  await cdp
    .send("Runtime.evaluate", {
      expression:
        "document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true",
      awaitPromise: true,
    })
    .catch(() => {});
}

async function scrollToFraction(fraction) {
  await cdp
    .send("Runtime.evaluate", {
      expression: `(async () => {
        // Algunos sitios usan un contenedor interno con scroll propio en vez de la ventana.
        let scroller = null;
        const docMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (docMax > 20) {
          scroller = { kind: "window", max: docMax };
        } else {
          let best = null;
          let bestMax = 0;
          for (const el of document.querySelectorAll("*")) {
            if (el.scrollHeight > el.clientHeight + 20) {
              const overflowY = getComputedStyle(el).overflowY;
              if (overflowY === "auto" || overflowY === "scroll") {
                const max = el.scrollHeight - el.clientHeight;
                if (max > bestMax) {
                  best = el;
                  bestMax = max;
                }
              }
            }
          }
          if (best) scroller = { kind: "element", el: best, max: bestMax };
        }
        if (!scroller) return;

        const target = Math.round(scroller.max * ${fraction});
        const start = scroller.kind === "window" ? window.scrollY : scroller.el.scrollTop;
        const steps = 6;
        for (let i = 1; i <= steps; i++) {
          const y = Math.round(start + (target - start) * (i / steps));
          if (scroller.kind === "window") {
            window.scrollTo(0, y);
          } else {
            scroller.el.scrollTo({ top: y, behavior: "instant" });
          }
          await new Promise((resolve) => setTimeout(resolve, 120));
        }
        if (scroller.kind === "window") {
          window.scrollTo(0, target);
        } else {
          scroller.el.scrollTo({ top: target, behavior: "instant" });
        }
        await new Promise((resolve) => setTimeout(resolve, 400));
      })()`,
      awaitPromise: true,
    })
    .catch(() => {});
  await sleep(900);
}

async function screenshot(outFile) {
  const { data: base64 } = await cdp.send("Page.captureScreenshot", {
    format: "webp",
    quality: 78,
  });
  writeFileSync(outFile, Buffer.from(base64, "base64"));
}

let ok = 0;
let failed = 0;

try {
  console.log(`→ Generando capturas con ${path.basename(chromePath)}\n`);

  for (const proyecto of proyectos) {
    const galleryDir = path.join(OUT_DIR, proyecto.slug);
    process.stdout.write(`  • ${proyecto.nombre.padEnd(14)} ${proyecto.enlace} … `);
    try {
      if (!(await isReachable(proyecto.enlace))) {
        throw new Error("la URL no responde o devuelve un error");
      }

      mkdirSync(galleryDir, { recursive: true });
      const fractions = CAPTURE_PROFILES[proyecto.slug] ?? DEFAULT_FRACTIONS;
      const desktopFiles = fractions.desktop.map((fraction, index) => ({
        fraction,
        file: `escritorio-${index + 2}.webp`,
      }));
      const mobileFiles = fractions.mobile.map((fraction, index) => ({
        fraction,
        file: `movil-${index + 1}.webp`,
      }));

      await setViewport(DESKTOP_VIEWPORT, false, DESKTOP_UA);
      await navigate(proyecto.enlace);
      await scrollToFraction(0);
      await sleep(400);
      await screenshot(path.join(OUT_DIR, `${proyecto.imagen}.webp`));

      for (const { fraction, file } of desktopFiles) {
        await scrollToFraction(fraction);
        await screenshot(path.join(galleryDir, file));
      }

      await setViewport(MOBILE_VIEWPORT, true, MOBILE_UA);
      await navigate(proyecto.enlace);

      for (const { fraction, file } of mobileFiles) {
        await scrollToFraction(fraction);
        await screenshot(path.join(galleryDir, file));
      }

      ok++;
      console.log("ok");
    } catch (error) {
      failed++;
      console.log(`falló (${error.message}) — se conservan las imágenes actuales`);
    }
  }
} finally {
  chrome.kill("SIGKILL");
  await sleep(500);
  try {
    rmSync(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch (error) {
    console.warn(`No se pudo limpiar el perfil temporal: ${error.message}`);
  }
}

console.log(`\n${ok} proyecto(s) capturado(s), ${failed} con error.`);
if (failed > 0 && ok === 0) process.exit(1);
