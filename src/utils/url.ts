export const base = import.meta.env.BASE_URL;

/**
 * Prefix a site-relative path with the GitHub Pages base path.
 * BASE_URL may or may not end with a slash, so normalize it here.
 */
export function url(path = ""): string {
  const clean = path.replace(/^\/+/, "");
  const baseWithSlash = base.endsWith("/") ? base : `${base}/`;
  return clean ? `${baseWithSlash}${clean}` : baseWithSlash;
}

/** Absolute URL for canonical links, OG tags and the sitemap. */
export function abs(path = ""): string {
  return new URL(url(path), import.meta.env.SITE).href;
}
