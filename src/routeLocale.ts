import type { Locale } from "./content.ts";

export function localeFromPath(path: string): Locale {
  return path === "/my" || path.startsWith("/my/") ? "my" : "en";
}

export function unlocalizedPath(path: string) {
  return (localeFromPath(path) === "my" ? path.slice(3) : path) || "/";
}

export function localizePath(path: string, locale: Locale) {
  return locale === "my" ? path === "/" ? "/my" : `/my${path}` : path;
}
