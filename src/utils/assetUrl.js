/**
 * Resolves relative public asset paths (e.g. "assets/images/banner.svg")
 * against Vite's configured base URL so assets work both locally and on GitHub Pages.
 */
export function resolveAssetUrl(path) {
  if (!path) return "";
  if (/^(https?:|data:|mailto:)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}
