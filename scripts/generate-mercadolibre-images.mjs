import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Genera imágenes 1200x1200 para publicaciones de servicios en Mercado Libre.
 *
 * Las primeras seis piezas usan capturas reales de proyectos y foto del
 * profesional, sin textos, logos, marcas de agua, bordes ni datos de contacto
 * superpuestos. Las piezas 07 a 10 son infografías de servicios, proceso y
 * cotización sobre fondo blanco.
 *
 * Salida: public/Images/MercadoLibre/01-portada.jpg … 10-para-cotizar.jpg
 *
 * Uso:
 *   npm run generate-mercadolibre
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public/Images/MercadoLibre");
const DEBUG_PORT = Number(process.env.CHROME_PORT || 9366);
const SIZE = 1200;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function readB64(rel) {
  return readFileSync(path.join(ROOT, rel)).toString("base64");
}

const selfieB64 = readB64("src/assets/selfie.webp");
const geminiB64 = readB64("src/assets/mercadolibre-portada-gemini.jpeg");
const fontB64 = readB64(
  "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
);
const shot = (rel) => `data:image/webp;base64,${readB64(rel)}`;

const ph = JSON.parse(
  readFileSync(path.join(ROOT, "node_modules/@iconify-json/ph/icons.json"), "utf8"),
);

function icon(name, size, color) {
  const def = ph.icons[name];
  if (!def) return "";
  const w = def.width || ph.width || 256;
  const h = def.height || ph.height || 256;
  return `<svg viewBox="0 0 ${w} ${h}" width="${size}" height="${size}" fill="${color}" xmlns="http://www.w3.org/2000/svg">${def.body}</svg>`;
}

const BASE_CSS = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  @font-face {
    font-family: "Manrope";
    src: url(data:font/woff2;base64,${fontB64}) format("woff2");
    font-weight: 200 800;
    font-style: normal;
    font-display: block;
  }
  html, body { background: #fff; }
  body {
    font-family: "Manrope", system-ui, sans-serif; color: #0a0a0a;
    -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;
  }
  .canvas { position: relative; overflow: hidden; background: #fff; width: ${SIZE}px; height: ${SIZE}px; }
  .browser {
    position: absolute; overflow: hidden; border-radius: 24px; background: #fff;
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.16), 0 4px 18px rgba(0, 0, 0, 0.08), 0 0 0 1px #e5e5e5;
  }
  .browser-bar {
    height: 46px; display: flex; align-items: center; gap: 10px; padding: 0 20px;
    background: #f4f4f4; border-bottom: 1px solid #e5e5e5;
  }
  .browser-bar i { width: 12px; height: 12px; border-radius: 9999px; background: #cfcfcf; }
  .browser-bar i:first-child { background: #ff3b3b; }
  .browser img { display: block; width: 100%; height: auto; }
  .phone {
    position: absolute; padding: 10px; border-radius: 46px; background: #111;
    box-shadow: 0 34px 80px rgba(0, 0, 0, 0.22), 0 4px 18px rgba(0, 0, 0, 0.12);
  }
  .phone .screen { position: relative; overflow: hidden; border-radius: 36px; background: #000; }
  .phone .screen img { display: block; width: 100%; height: auto; }
  .phone .notch {
    position: absolute; top: 22px; left: 50%; transform: translateX(-50%);
    width: 86px; height: 22px; border-radius: 9999px; background: #000; z-index: 2;
  }
`;

function html(inner, extraCss = "") {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8" /><style>${BASE_CSS}${extraCss}</style></head><body><div class="canvas">${inner}</div></body></html>`;
}

const INFO_CSS = `
  .info { position: absolute; inset: 0; padding: 68px 72px; display: flex; flex-direction: column; color: #0a0a0a; }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 12px; font-size: 22px; font-weight: 700;
    letter-spacing: 2.4px; text-transform: uppercase; color: #ff3b3b;
  }
  .eyebrow .dot { width: 10px; height: 10px; border-radius: 9999px; background: #ff3b3b; }
  .info h1 { font-size: 54px; font-weight: 800; line-height: 1.07; letter-spacing: -0.03em; margin-top: 14px; }
  .lead { font-size: 25px; line-height: 1.4; color: #555; margin-top: 14px; }
  .card {
    background: #fff; border: 1px solid #e5e5e5; border-radius: 22px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.06);
  }
  .ibox {
    width: 64px; height: 64px; border-radius: 18px; background: #fff2f2;
    display: grid; place-items: center; flex-shrink: 0;
  }
  .chip {
    display: inline-flex; align-items: center; font-size: 20px; font-weight: 600; color: #333;
    background: #f7f7f7; border: 1px solid #ececec; border-radius: 9999px; padding: 8px 18px;
  }
  .tech {
    display: inline-flex; align-items: center; font-size: 17px; font-weight: 700; color: #ff3b3b;
    background: #fff2f2; border-radius: 9999px; padding: 5px 13px;
  }
  .cta {
    display: flex; align-items: center; justify-content: center; gap: 14px;
    background: #ff3b3b; color: #fff; border-radius: 9999px; padding: 22px 32px;
    font-size: 25px; font-weight: 700; line-height: 1.2; text-align: center;
  }
`;

function browser({ src, width, left, top, z = 1, rotate = 0, className = "" }) {
  return `<div class="browser ${className}" style="width:${width}px;left:${left}px;top:${top}px;z-index:${z};transform:rotate(${rotate}deg)">
    <div class="browser-bar"><i></i><i></i><i></i></div>
    <img src="${shot(src)}" alt="" />
  </div>`;
}

function phone({ src, width, left, top, z = 1, rotate = 0, className = "" }) {
  return `<div class="phone ${className}" style="width:${width}px;left:${left}px;top:${top}px;z-index:${z};transform:rotate(${rotate}deg)">
    <div class="notch"></div>
    <div class="screen"><img src="${shot(src)}" alt="" /></div>
  </div>`;
}

/* ----------------------------- Imágenes ----------------------------- */

const templates = [];

// 01 — Portada: foto principal + mockups de proyectos
templates.push({
  name: "01-portada",
  html: html(
    `<div class="cover-photo"><img src="data:image/jpeg;base64,${geminiB64}" alt="" /></div>
    ${browser({ src: "public/Images/paginas/turnomaster.webp", width: 390, left: 60, top: 840, z: 2, rotate: -2, className: "sm" })}
    ${phone({ src: "public/Images/paginas/espartagym/movil-1.webp", width: 210, left: 880, top: 75, z: 3, rotate: 4, className: "sm" })}
    ${browser({ src: "public/Images/paginas/argentista.webp", width: 350, left: 800, top: 860, z: 4, rotate: 2, className: "sm" })}`,
    `
    .cover-photo {
      position: absolute; width: 660px; height: 880px; left: 270px; top: 160px;
      border-radius: 32px; overflow: hidden; background: #fff; z-index: 1;
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.18), 0 4px 18px rgba(0, 0, 0, 0.08), 0 0 0 1px #e5e5e5;
    }
    .cover-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center; }
    .browser.sm { border-radius: 18px; }
    .browser.sm .browser-bar { height: 30px; gap: 7px; padding: 0 14px; }
    .browser.sm .browser-bar i { width: 8px; height: 8px; }
    .phone.sm { padding: 8px; border-radius: 34px; }
    .phone.sm .screen { border-radius: 27px; }
    .phone.sm .notch { top: 16px; width: 64px; height: 16px; }
  `,
  ),
});

// 02 — Webs institucionales y landing pages en ventanas de navegador
templates.push({
  name: "02-webs",
  html: html(
    `${browser({ src: "public/Images/paginas/elsocorro.webp", width: 880, left: 160, top: 120 })}
    ${browser({ src: "public/Images/paginas/turnomaster.webp", width: 520, left: 68, top: 740, z: 2 })}
    ${browser({ src: "public/Images/paginas/argentista.webp", width: 520, left: 612, top: 740, z: 3 })}`,
  ),
});

// 03 — Sistemas de gestión: paneles en escritorio + panel móvil
templates.push({
  name: "03-sistemas",
  html: html(
    `${browser({ src: "public/Images/paginas/kura-medical/escritorio-2.webp", width: 960, left: 80, top: 110 })}
    ${browser({ src: "public/Images/paginas/espartagym/escritorio-2.webp", width: 660, left: 470, top: 560, z: 2 })}
    ${phone({ src: "public/Images/paginas/kura-medical/movil-2.webp", width: 270, left: 100, top: 580, z: 3 })}`,
  ),
});

// 04 — Grilla con los cinco proyectos publicados
templates.push({
  name: "04-proyectos",
  html: html(
    `<div class="bento">
      <div class="tile kura"><img src="${shot("public/Images/paginas/kura.webp")}" alt="" /></div>
      <div class="tile esparta"><img src="${shot("public/Images/paginas/espartagym.webp")}" alt="" /></div>
      <div class="tile turno"><img src="${shot("public/Images/paginas/turnomaster.webp")}" alt="" /></div>
      <div class="tile socorro"><img src="${shot("public/Images/paginas/elsocorro.webp")}" alt="" /></div>
      <div class="tile argentista"><img src="${shot("public/Images/paginas/argentista.webp")}" alt="" /></div>
    </div>`,
    `
    .bento {
      position: absolute; inset: 70px; display: grid;
      grid-template-columns: repeat(12, 1fr);
      grid-template-rows: 340px 320px 352px;
      gap: 24px;
    }
    .tile {
      overflow: hidden; border-radius: 24px; background: #fff;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.14), 0 4px 14px rgba(0, 0, 0, 0.08), 0 0 0 1px #e5e5e5;
    }
    .tile img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center; }
    .kura { grid-column: span 7; }
    .esparta { grid-column: span 5; }
    .turno, .socorro { grid-column: span 6; }
    .argentista { grid-column: span 12; }
  `,
  ),
});

// 05 — Diseño responsive: tres celulares
templates.push({
  name: "05-movil",
  html: html(
    `${phone({ src: "public/Images/paginas/kura-medical/movil-1.webp", width: 300, left: 90, top: 320 })}
    ${phone({ src: "public/Images/paginas/turnomaster/movil-1.webp", width: 300, left: 450, top: 250, z: 2 })}
    ${phone({ src: "public/Images/paginas/espartagym/movil-1.webp", width: 300, left: 810, top: 320, z: 3 })}`,
  ),
});

// 06 — Profesional + proyectos reales
templates.push({
  name: "06-marcos",
  html: html(
    `<div class="avatar"><img src="data:image/webp;base64,${selfieB64}" alt="" /></div>
    <div class="row">
      <div class="mini"><img src="${shot("public/Images/paginas/elsocorro.webp")}" alt="" /></div>
      <div class="mini"><img src="${shot("public/Images/paginas/turnomaster.webp")}" alt="" /></div>
      <div class="mini"><img src="${shot("public/Images/paginas/argentista.webp")}" alt="" /></div>
    </div>`,
    `
    .avatar {
      position: absolute; width: 600px; height: 600px; left: 300px; top: 150px;
      border-radius: 9999px; overflow: hidden; border: 8px solid #ff3b3b;
      box-shadow: 0 0 0 22px rgba(255, 59, 59, 0.1), 0 28px 70px rgba(0, 0, 0, 0.18);
    }
    .avatar img { width: 100%; height: 100%; object-fit: cover; filter: saturate(0.92) brightness(0.98); }
    .row {
      position: absolute; left: 60px; top: 848px; display: flex; gap: 24px;
    }
    .mini {
      width: 344px; height: 194px; overflow: hidden; border-radius: 20px; background: #fff;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.14), 0 4px 14px rgba(0, 0, 0, 0.08), 0 0 0 1px #e5e5e5;
    }
    .mini img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top center; }
  `,
  ),
});

// 07 — Servicios: presentación general, público y stack
const techStack = [
  "Astro",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "Supabase",
  "Mercado Pago",
  "C# Windows Forms",
  "Python",
];
templates.push({
  name: "07-servicios",
  html: html(
    `<div class="info">
      <div>
        <div class="eyebrow"><span class="dot"></span> Servicios</div>
        <h1>Desarrollo web,<br />sistemas de gestión<br />y software a medida</h1>
        <p class="lead">Soluciones digitales funcionales para comercios, profesionales, pymes y clínicas.</p>
      </div>
      <div class="pillars">
        <div class="card pillar">
          <div class="ibox">${icon("globe-simple", 34, "#ff3b3b")}</div>
          <h3>Sitios web rápidos</h3>
          <p>Landing pages, webs corporativas y catálogos optimizados.</p>
        </div>
        <div class="card pillar">
          <div class="ibox">${icon("desktop", 34, "#ff3b3b")}</div>
          <h3>Software de escritorio</h3>
          <p>Aplicaciones para gestión interna y control operativo.</p>
        </div>
        <div class="card pillar">
          <div class="ibox">${icon("cloud", 34, "#ff3b3b")}</div>
          <h3>Plataformas SaaS</h3>
          <p>Plataformas a medida con cobros integrados.</p>
        </div>
      </div>
      <div class="audience">
        <span class="alabel">Para</span>
        <span class="chip">Comercios</span>
        <span class="chip">Profesionales</span>
        <span class="chip">Pymes</span>
        <span class="chip">Clínicas</span>
      </div>
      <div class="stack">
        <span class="slabel">Tecnologías</span>
        <div class="schips">
          ${techStack.map((tech) => `<span class="chip">${tech}</span>`).join("")}
        </div>
      </div>
    </div>`,
    `${INFO_CSS}
    .info { justify-content: center; }
    .pillars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 42px; }
    .pillar { padding: 28px 26px; display: flex; flex-direction: column; gap: 14px; }
    .pillar h3 { font-size: 27px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.15; margin-top: 6px; }
    .pillar p { font-size: 22px; line-height: 1.38; color: #555; }
    .audience { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-top: 34px; }
    .alabel { font-size: 21px; font-weight: 700; margin-right: 4px; }
    .stack {
      margin-top: 32px; padding-top: 26px; border-top: 1px solid #e5e5e5;
      display: flex; align-items: flex-start; gap: 20px;
    }
    .slabel {
      font-size: 18px; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase;
      color: #888; padding-top: 8px; flex-shrink: 0;
    }
    .schips { display: flex; flex-wrap: wrap; gap: 10px; }
    .schips .chip { font-size: 18px; padding: 7px 15px; }
    `,
  ),
});

// 08 — Qué puedo desarrollar
const developItems = [
  {
    icon: "globe-simple",
    title: "Webs y catálogos",
    text: "Sitios web corporativos, landing pages y catálogos optimizados para SEO y dispositivos móviles.",
    tags: ["Astro", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    icon: "stack",
    title: "Aplicaciones web full-stack",
    text: "Plataformas a medida con autenticación, paneles administrativos y bases de datos en la nube.",
    tags: ["Node.js", "Express", "Supabase"],
  },
  {
    icon: "credit-card",
    title: "Pagos y automatización",
    text: "Integración de pasarelas de pago (Mercado Pago) y automatización de flujos o recordatorios.",
    tags: ["Mercado Pago"],
  },
  {
    icon: "desktop",
    title: "Software de escritorio",
    text: "Para gestión local, control operativo y herramientas internas.",
    tags: ["C# Windows Forms", "Python"],
  },
  {
    icon: "wrench",
    title: "Mantenimiento y rendimiento",
    text: "Mantenimiento, refactorización, diagnóstico técnico y mejoras de rendimiento sobre proyectos existentes.",
    tags: [],
  },
];
templates.push({
  name: "08-que-desarrollo",
  html: html(
    `<div class="info">
      <div>
        <div class="eyebrow"><span class="dot"></span> Servicios</div>
        <h1>¿Qué puedo desarrollar?</h1>
      </div>
      <div class="list">
        ${developItems
          .map(
            (item) => `<div class="card item">
              <div class="ibox">${icon(item.icon, 32, "#ff3b3b")}</div>
              <div class="body">
                <h3>${item.title}</h3>
                <p>${item.text}</p>
                ${
                  item.tags.length
                    ? `<div class="tags">${item.tags.map((tag) => `<span class="tech">${tag}</span>`).join("")}</div>`
                    : ""
                }
              </div>
            </div>`,
          )
          .join("")}
      </div>
    </div>`,
    `${INFO_CSS}
    .info { padding: 56px 64px; }
    .info h1 { font-size: 52px; margin-top: 12px; }
    .list { flex: 1; display: flex; flex-direction: column; gap: 14px; margin-top: 28px; }
    .item { flex: 1; display: flex; align-items: center; gap: 22px; padding: 16px 26px; }
    .item .ibox { width: 60px; height: 60px; border-radius: 16px; }
    .item h3 { font-size: 26px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.15; }
    .item p { font-size: 21px; line-height: 1.35; color: #555; margin-top: 6px; }
    .tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
    `,
  ),
});

// 09 — Forma de trabajo
const processSteps = [
  {
    title: "Relevamiento inicial",
    text: "Definimos alcance, usuarios, pantallas clave y criterios de entrega antes de programar.",
  },
  {
    title: "Prototipo y desarrollo incremental",
    text: "Avances visibles por etapas para validar cambios a tiempo.",
  },
  {
    title: "Pruebas y puesta en marcha",
    text: "Despliegue, configuración de dominio/entorno y entrega del código o instalable según lo acordado.",
  },
  {
    title: "Soporte post-entrega",
    text: "Ventana de ajustes y opciones de mantenimiento continuo.",
  },
];
templates.push({
  name: "09-forma-de-trabajo",
  html: html(
    `<div class="info">
      <div>
        <div class="eyebrow"><span class="dot"></span> Proceso</div>
        <h1>Forma de trabajo</h1>
      </div>
      <div class="steps">
        ${processSteps
          .map(
            (step, i) => `<div class="card step">
              <div class="num">${i + 1}</div>
              <div>
                <h3>${step.title}</h3>
                <p>${step.text}</p>
              </div>
            </div>`,
          )
          .join("")}
      </div>
    </div>`,
    `${INFO_CSS}
    .steps { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 18px; margin-top: 20px; }
    .step { display: flex; align-items: center; gap: 26px; padding: 28px 30px; }
    .num {
      width: 68px; height: 68px; border-radius: 20px; background: #ff3b3b; color: #fff;
      display: grid; place-items: center; font-size: 30px; font-weight: 800; flex-shrink: 0;
    }
    .step h3 { font-size: 30px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.15; }
    .step p { font-size: 24px; line-height: 1.38; color: #555; margin-top: 6px; }
    `,
  ),
});

// 10 — Qué necesito para cotizar
templates.push({
  name: "10-para-cotizar",
  html: html(
    `<div class="info">
      <div>
        <div class="eyebrow"><span class="dot"></span> Cotización</div>
        <h1>¿Qué necesito para cotizar?</h1>
      </div>
      <div class="reqs">
        <div class="card req">
          <div class="ibox">${icon("target", 32, "#ff3b3b")}</div>
          <div>
            <h3>Objetivo principal</h3>
            <p>Vender, captar consultas, ordenar turnos/stock o reemplazar planillas.</p>
          </div>
        </div>
        <div class="card req">
          <div class="ibox">${icon("list-checks", 32, "#ff3b3b")}</div>
          <div>
            <h3>Vistas, módulos e integraciones</h3>
            <p>Cantidad aproximada de vistas/módulos y si necesitás cobros online o integración con sistemas actuales.</p>
          </div>
        </div>
        <div class="card req">
          <div class="ibox">${icon("calendar-check", 32, "#ff3b3b")}</div>
          <div>
            <h3>Plazo y referencias</h3>
            <p>Plazo estimado y ejemplos de referencias que te gusten.</p>
          </div>
        </div>
      </div>
      <div class="note">
        ${icon("info", 28, "#ff3b3b")}
        <p>El precio publicado es orientativo/de referencia para diagnóstico o módulo inicial; el presupuesto final se ajusta al alcance técnico acordado.</p>
      </div>
      <div class="cta">
        ${icon("chat-circle-dots", 30, "#ffffff")}
        <span>Consultá por mensaje indicando tu rubro y necesidad.</span>
      </div>
    </div>`,
    `${INFO_CSS}
    .info { justify-content: center; }
    .info h1 { font-size: 52px; }
    .reqs { display: flex; flex-direction: column; gap: 14px; margin-top: 32px; }
    .req { display: flex; align-items: center; gap: 22px; padding: 22px 26px; }
    .req h3 { font-size: 26px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; }
    .req p { font-size: 22px; line-height: 1.38; color: #555; margin-top: 5px; }
    .note {
      display: flex; align-items: flex-start; gap: 14px; background: #fafafa;
      border: 1px solid #e5e5e5; border-radius: 20px; padding: 20px 24px; margin-top: 22px;
    }
    .note p { font-size: 20.5px; line-height: 1.4; color: #555; }
    .note svg { flex-shrink: 0; margin-top: 2px; }
    .cta { margin-top: 22px; }
    `,
  ),
});

/* ----------------------------- Render ----------------------------- */

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "chromium",
    "chromium-browser",
    "google-chrome",
    "google-chrome-stable",
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (candidate.includes("/") && spawnSync(candidate, ["--version"]).status === 0)
      return candidate;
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
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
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
}

async function waitForBrowser() {
  for (let i = 0; i < 100; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
      if (res.ok) return;
    } catch {
      /* arrancando */
    }
    await sleep(150);
  }
  throw new Error("Chromium no respondió");
}

const chromePath = findChrome();
if (!chromePath) {
  console.error("No encontré Chromium. Definí CHROME_PATH.");
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
const workDir = mkdtempSync(path.join(tmpdir(), "ml-images-"));
const profileDir = mkdtempSync(path.join(tmpdir(), "ml-profile-"));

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
    `--remote-debugging-port=${DEBUG_PORT}`,
    `--user-data-dir=${profileDir}`,
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "ignore"] },
);

try {
  await waitForBrowser();
  const list = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json();
  const page = list.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });

  const cdp = new CDP(ws);
  await cdp.send("Page.enable");

  console.log(`Generando ${templates.length} imagen(es) en public/Images/MercadoLibre/\n`);

  for (const t of templates) {
    const file = path.join(workDir, `${t.name}.html`);
    writeFileSync(file, t.html);
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: SIZE,
      height: SIZE,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: `file://${file}` });
    await sleep(500);
    await cdp.send("Runtime.evaluate", {
      expression:
        "Promise.all([document.fonts.ready, ...[...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))])",
      awaitPromise: true,
    });
    await sleep(300);

    const { data: b64 } = await cdp.send("Page.captureScreenshot", {
      format: "jpeg",
      quality: 94,
    });
    const out = path.join(OUT_DIR, `${t.name}.jpg`);
    writeFileSync(out, Buffer.from(b64, "base64"));
    console.log(`  ✓ ${path.relative(ROOT, out)}  (${SIZE}x${SIZE})`);
  }

  ws.close();
} finally {
  chrome.kill("SIGKILL");
  rmSync(workDir, { recursive: true, force: true });
  rmSync(profileDir, { recursive: true, force: true });
}
