import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.cwd(), "dist/client");
const portArg = process.argv.find((arg) => arg.startsWith("--port="));
const portFlagIndex = process.argv.indexOf("--port");
const hostArg = process.argv.find((arg) => arg.startsWith("--host="));
const hostFlagIndex = process.argv.indexOf("--host");

const port = Number(
  portArg?.split("=")[1] ??
    (portFlagIndex !== -1 ? process.argv[portFlagIndex + 1] : undefined) ??
    process.env.PORT ??
    4321,
);
const host =
  hostArg?.split("=")[1] ??
  (hostFlagIndex !== -1 ? process.argv[hostFlagIndex + 1] : undefined) ??
  process.env.HOST ??
  "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".map": "application/json; charset=utf-8",
  ".wasm": "application/wasm",
};

if (!existsSync(root)) {
  console.error("No existe dist/client. Ejecutá primero: npm run build");
  process.exit(1);
}

async function resolveFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  const target = path.resolve(root, `.${decoded}`);
  if (target !== root && !target.startsWith(`${root}${path.sep}`)) return null;

  try {
    const info = await stat(target);
    return info.isDirectory() ? path.join(target, "index.html") : target;
  } catch {
    if (path.extname(target)) return null;

    const withHtml = `${target}.html`;
    if (existsSync(withHtml)) return withHtml;

    const withIndex = path.join(target, "index.html");
    if (existsSync(withIndex)) return withIndex;

    return null;
  }
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);
  const file = await resolveFile(url.pathname);

  if (!file) {
    const notFound = path.join(root, "404.html");
    if (existsSync(notFound)) {
      const body = await readFile(notFound);
      response.writeHead(404, {
        "content-type": MIME[".html"],
        "content-length": body.byteLength,
        "cache-control": "no-store",
      });
      response.end(body);
    } else {
      response.writeHead(404, { "content-type": MIME[".txt"] });
      response.end("Not found");
    }
    return;
  }

  try {
    const body = await readFile(file);
    const ext = path.extname(file).toLowerCase();
    const status = file.endsWith(`${path.sep}404.html`) ? 404 : 200;

    response.writeHead(status, {
      "content-type": MIME[ext] ?? "application/octet-stream",
      "content-length": body.byteLength,
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    });
    response.end(body);
  } catch {
    response.writeHead(500, { "content-type": MIME[".txt"] });
    response.end("Internal server error");
  }
});

server.on("error", (error) => {
  console.error(`No se pudo iniciar el preview en http://${host}:${port}`);
  console.error(error.message);
  process.exit(1);
});

server.listen(port, host, () => {
  console.log(`Preview en http://${host}:${port}`);
});
