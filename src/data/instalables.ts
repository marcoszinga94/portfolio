import type { Instalable } from "../types/index.ts";
import { instalablesPublicos as instalablesBase } from "./cv.ts";
import { releaseSources, resolveRelease, type GithubRelease } from "../lib/releases.ts";

const API = "https://api.github.com";
const REQUEST_TIMEOUT_MS = 10_000;
const releasesCache = new Map<string, Promise<GithubRelease[]>>();

async function fetchReleases(repo: string): Promise<GithubRelease[]> {
  const cached = releasesCache.get(repo);
  if (cached) return cached;

  const request = (async () => {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "marcoszingaretti-portfolio",
      "X-GitHub-Api-Version": "2022-11-28",
    };
    const token = process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    const response = await fetch(`${API}/repos/${repo}/releases?per_page=100`, {
      headers,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`GitHub respondió ${response.status}`);

    const data = (await response.json()) as GithubRelease[];
    return Array.isArray(data) ? data : [];
  })().catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`[releases] No se pudo consultar ${repo}: ${message}`);
    return [];
  });

  releasesCache.set(repo, request);
  return request;
}

async function enrichInstalable(instalable: Instalable): Promise<Instalable> {
  const source = releaseSources[instalable.slug];
  if (!source) return instalable;

  const releases = await fetchReleases(source.repo);
  const resolved = resolveRelease(instalable.slug, releases);
  if (!resolved) {
    console.warn(
      `[releases] Sin release utilizable para ${instalable.nombre}; se usan los datos locales.`,
    );
    return instalable;
  }

  return {
    ...instalable,
    version: resolved.version,
    peso: resolved.peso,
    enlace: resolved.enlace,
    releaseUrl: resolved.releaseUrl,
    publishedAt: resolved.publishedAt,
  };
}

/**
 * Apps públicas enriquecidas con la última release de GitHub en tiempo de build.
 * Si la API falla se mantienen los valores de respaldo de `cv.ts`.
 */
export const instalablesPublicos: Instalable[] = await Promise.all(
  instalablesBase.map(enrichInstalable),
);
