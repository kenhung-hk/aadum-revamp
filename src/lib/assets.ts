const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prepends the configured Next.js basePath (e.g. "/aadum-revamp" on GitHub Pages
 * project URLs, or "" on custom domains like aadum.co and Vercel) to local public assets.
 */
export function assetPath(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
