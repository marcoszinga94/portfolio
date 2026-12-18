import {
  releaseSources,
  resolveRelease,
  type GithubRelease,
  type ResolvedRelease,
} from "../lib/releases.ts";

const API = "https://api.github.com";
const CACHE_PREFIX = "mz-gh-releases:v1:";
const CACHE_TTL_MS = 60 * 60 * 1000;
const MAX_RELEASES = 50;

interface CachedReleases {
  fetchedAt: number;
  releases: GithubRelease[];
}

const inflight = new Map<string, Promise<GithubRelease[]>>();

function readCache(repo: string): GithubRelease[] | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + repo);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedReleases;
    if (
      !parsed ||
      Date.now() - parsed.fetchedAt > CACHE_TTL_MS ||
      !Array.isArray(parsed.releases)
    ) {
      return null;
    }
    return parsed.releases;
  } catch {
    return null;
  }
}

function writeCache(repo: string, releases: GithubRelease[]): void {
  try {
    const payload: CachedReleases = { fetchedAt: Date.now(), releases };
    localStorage.setItem(CACHE_PREFIX + repo, JSON.stringify(payload));
  } catch {
    // Sin almacenamiento disponible: se mantiene la consulta en memoria.
  }
}

function trimReleases(releases: GithubRelease[]): GithubRelease[] {
  return releases.slice(0, MAX_RELEASES).map((release) => ({
    tag_name: release.tag_name,
    html_url: release.html_url,
    published_at: release.published_at ?? null,
    draft: Boolean(release.draft),
    prerelease: Boolean(release.prerelease),
    assets: (release.assets ?? []).map((asset) => ({
      name: asset.name,
      size: asset.size,
      browser_download_url: asset.browser_download_url,
    })),
  }));
}

async function getReleases(repo: string): Promise<GithubRelease[]> {
  const cached = readCache(repo);
  if (cached) return cached;

  const pending = inflight.get(repo);
  if (pending) return pending;

  const request = (async () => {
    const response = await fetch(`${API}/repos/${repo}/releases?per_page=100`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new Error(`GitHub respondió ${response.status}`);
    const releases = trimReleases((await response.json()) as GithubRelease[]);
    writeCache(repo, releases);
    return releases;
  })();

  inflight.set(repo, request);
  try {
    return await request;
  } finally {
    inflight.delete(repo);
  }
}

function collectSlugs(): Set<string> {
  const slugs = new Set<string>();
  const selector =
    "[data-release-version], [data-release-size], [data-release-download], [data-release-url]";
  document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    for (const attribute of [
      "data-release-version",
      "data-release-size",
      "data-release-download",
      "data-release-url",
    ]) {
      const slug = element.getAttribute(attribute);
      if (slug) slugs.add(slug);
    }
  });
  return slugs;
}

function applyRelease(slug: string, resolved: ResolvedRelease): void {
  document.querySelectorAll<HTMLElement>(`[data-release-version="${slug}"]`).forEach((element) => {
    element.textContent = resolved.version;
  });

  document.querySelectorAll<HTMLElement>(`[data-release-size="${slug}"]`).forEach((element) => {
    element.textContent = resolved.peso;
  });

  document
    .querySelectorAll<HTMLAnchorElement>(`[data-release-download="${slug}"]`)
    .forEach((anchor) => {
      anchor.href = resolved.enlace;
    });

  document.querySelectorAll<HTMLAnchorElement>(`[data-release-url="${slug}"]`).forEach((anchor) => {
    anchor.href = resolved.releaseUrl;
  });
}

async function refreshReleases(): Promise<void> {
  const slugs = collectSlugs();
  if (slugs.size === 0) return;

  const repos = new Set<string>();
  slugs.forEach((slug) => {
    const source = releaseSources[slug];
    if (source) repos.add(source.repo);
  });

  const resolvedBySlug = new Map<string, ResolvedRelease>();

  await Promise.all(
    Array.from(repos).map(async (repo) => {
      try {
        const releases = await getReleases(repo);
        slugs.forEach((slug) => {
          if (releaseSources[slug]?.repo !== repo) return;
          const resolved = resolveRelease(slug, releases);
          if (resolved) resolvedBySlug.set(slug, resolved);
        });
      } catch {
        // Si GitHub falla o hay rate limit, quedan los datos generados en el build.
      }
    }),
  );

  resolvedBySlug.forEach((resolved, slug) => applyRelease(slug, resolved));
}

void refreshReleases();
