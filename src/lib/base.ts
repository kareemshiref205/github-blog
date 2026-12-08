/**
 * Prefix internal links with the configured `base` from astro.config.mjs.
 * Use for every internal href so the site works at `<username>.github.io/<repo>/`.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
