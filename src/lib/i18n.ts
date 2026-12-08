/**
 * Language routing.
 *  - English lives at the normal paths:  /services/stroke-care
 *  - Marathi lives under /mr:            /mr/services/stroke-care
 * The language is read from the URL (never from local storage), so Google sees one language per URL
 * and the hreflang tags can point to the real Marathi pages.
 */
export type Lang = "en" | "mr";

export const MR_PREFIX = "/mr";

/** Pages that exist only in English (legal text must be translated and checked by a person first). */
const EN_ONLY = ["/privacy-policy", "/terms"];

export const langFromPath = (pathname: string | null | undefined): Lang =>
  pathname === MR_PREFIX || pathname?.startsWith(`${MR_PREFIX}/`) ? "mr" : "en";

/** "/mr/services" -> "/services" */
export function stripLang(pathname: string): string {
  if (pathname === MR_PREFIX) return "/";
  if (pathname.startsWith(`${MR_PREFIX}/`)) return pathname.slice(MR_PREFIX.length);
  return pathname;
}

export const hasMarathi = (path: string) => !EN_ONLY.some((p) => path === p || path.startsWith(`${p}/`));

/** Turn an English path into the path for `lang`. Keeps #hash and ?query. */
export function localizePath(path: string, lang: Lang): string {
  if (lang === "en" || !path.startsWith("/") || path.startsWith(`${MR_PREFIX}/`) || path === MR_PREFIX) return path;
  const cut = path.search(/[?#]/);
  const base = cut === -1 ? path : path.slice(0, cut);
  const rest = cut === -1 ? "" : path.slice(cut);
  if (!hasMarathi(base)) return path;
  return (base === "/" ? MR_PREFIX : `${MR_PREFIX}${base}`) + rest;
}
