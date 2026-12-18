/** Configuración y utilidades de releases de GitHub compartidas entre build y cliente. */

export interface ReleaseSource {
  repo: string;
  /** Prefijo de tag cuando varias apps comparten repositorio (por ejemplo "afinador-"). */
  tagPrefix?: string;
  /** Expresión regular (sin flags) para elegir el asset descargable. */
  assetPattern: string;
}

export interface GithubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

export interface GithubRelease {
  tag_name: string;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: GithubAsset[];
}

export interface ResolvedRelease {
  version: string;
  peso: string;
  enlace: string;
  releaseUrl: string;
  publishedAt?: string;
  assetName?: string;
}

export const releaseSources: Record<string, ReleaseSource> = {
  "negocios-inmobiliarios": {
    repo: "marcoszinga94/gestion-inmobiliaria-releases",
    assetPattern: "^Negocios\\.Inmobiliarios_.*_x64-setup\\.exe$",
  },
  dictavoz: {
    repo: "marcoszinga94/dictavoz",
    assetPattern: "^DictaVoz-Setup\\.exe$",
  },
  "auto-clicker": {
    repo: "marcoszinga94/auto-clicker",
    assetPattern: "^AutoClicker\\.exe$",
  },
  afinador: {
    repo: "marcoszinga94/apks-android",
    tagPrefix: "afinador-",
    assetPattern: "\\.apk$",
  },
  pizarra: {
    repo: "marcoszinga94/apks-android",
    tagPrefix: "pizarra-",
    assetPattern: "\\.apk$",
  },
  qrlab: {
    repo: "marcoszinga94/apks-android",
    tagPrefix: "qrlab-",
    assetPattern: "\\.apk$",
  },
  localia: {
    repo: "marcoszinga94/apks-android",
    tagPrefix: "localia-",
    assetPattern: "\\.apk$",
  },
};

/** Formatea bytes en MB decimales con coma (ej: 25106168 → "25,1 MB"). */
export function formatSize(bytes: number): string {
  const mb = bytes / 1_000_000;
  return `${mb.toLocaleString("es-AR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })} MB`;
}

/** Convierte el tag de una release en la versión visible (ej: "afinador-v1.0" → "v1.0"). */
export function normalizeVersion(tag: string, tagPrefix?: string): string {
  return tagPrefix && tag.startsWith(tagPrefix) ? tag.slice(tagPrefix.length) : tag;
}

/**
 * Busca la release más reciente publicada (no borrador ni prerelease) y su asset
 * descargable según la configuración de la app.
 */
export function resolveRelease(appSlug: string, releases: GithubRelease[]): ResolvedRelease | null {
  const source = releaseSources[appSlug];
  if (!source || releases.length === 0) return null;

  const candidates = releases
    .filter((release) => !release.draft && !release.prerelease)
    .filter((release) => !source.tagPrefix || release.tag_name.startsWith(source.tagPrefix))
    .sort(
      (a, b) => (Date.parse(b.published_at ?? "") || 0) - (Date.parse(a.published_at ?? "") || 0),
    );

  const pattern = new RegExp(source.assetPattern, "i");

  for (const release of candidates) {
    const asset = (release.assets ?? []).find((item) => pattern.test(item.name));
    if (!asset) continue;

    return {
      version: normalizeVersion(release.tag_name, source.tagPrefix),
      peso: formatSize(asset.size),
      enlace: asset.browser_download_url,
      releaseUrl: release.html_url,
      publishedAt: release.published_at ?? undefined,
      assetName: asset.name,
    };
  }

  return null;
}
