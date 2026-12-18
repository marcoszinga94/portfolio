import data, { proyectosPublicos } from "../src/data/cv.ts";
import { instalablesPublicos } from "../src/data/instalables.ts";

const site = (process.env.PUBLIC_SITE_URL ?? "https://marcoszingaretti.com.ar").replace(/\/$/, "");

const urls = new Set([
  ...proyectosPublicos.map((proyecto) => proyecto.enlace),
  ...proyectosPublicos.flatMap((proyecto) => [
    `${site}/proyectos/${proyecto.slug}/`,
    `${site}/proyectos/${proyecto.slug}`,
  ]),
  ...instalablesPublicos.map((instalable) => instalable.enlace),
  ...instalablesPublicos.flatMap((instalable) => [
    `${site}/apps/${instalable.slug}/`,
    `${site}/apps/${instalable.slug}`,
  ]),
  ...data.socialLinks.filter((link) => link.name !== "Email").map((link) => link.url),
  `${site}/`,
  `${site}/desarrollo-web-argentina/`,
  `${site}/desarrollo-web-cordoba/`,
  `${site}/desarrollo-web-la-carlota/`,
  `${site}/desarrollo-web-argentina`,
  `${site}/desarrollo-web-cordoba`,
  `${site}/desarrollo-web-la-carlota`,
  `${site}/CV_Marcos_Zingaretti.pdf`,
  `${site}/Images/og-image.jpg`,
  `${site}/favicon.svg`,
  `${site}/robots.txt`,
  `${site}/sitemap-index.xml`,
  `${site}/sitemap-0.xml`,
]);

const USER_AGENT =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36";

const results = await Promise.all(
  [...urls].map(async (url) => {
    try {
      const response = await fetch(url, {
        redirect: "follow",
        headers: { "user-agent": USER_AGENT },
        signal: AbortSignal.timeout(20000),
      });

      return {
        url,
        status: response.status,
        ok: response.status < 400,
        warning: response.status === 403 || response.status === 429,
      };
    } catch (error) {
      return {
        url,
        status: 0,
        ok: false,
        warning: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  }),
);

let failures = 0;

for (const result of results) {
  if (result.ok) {
    console.log(`✓ ${result.status} ${result.url}`);
  } else if (result.warning) {
    console.log(`⚠ ${result.status} ${result.url} (bloqueo a bots; revisar a mano)`);
  } else {
    failures++;
    console.log(
      `✗ ${result.status || "ERR"} ${result.url}${result.error ? ` — ${result.error}` : ""}`,
    );
  }
}

console.log(`\n${results.length} URLs revisadas, ${failures} con error.`);

if (failures > 0) process.exitCode = 1;
