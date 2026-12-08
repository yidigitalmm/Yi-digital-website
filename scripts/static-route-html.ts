import { business, getMedia } from "../src/cms/siteContent.ts";
import { absoluteImageUrl } from "../src/cms/content.ts";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { createServer, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { getRouteMetadata, publicRoutes } from "../src/routeMetadata.ts";
import { localeFromPath, unlocalizedPath } from "../src/routeLocale.ts";

const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const organization = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://yidigitalmm.com/#organization",
  name: business.brandName,
  url: "https://yidigitalmm.com/",
  logo: absoluteImageUrl(getMedia("logoLight", "/brand/yi-digital-horizontal-light.svg")),
  email: business.email,
  telephone: business.phoneNumber,
  sameAs: [business.instagram, business.linkedin, business.tiktok].filter(Boolean),
}).replaceAll("<", "\\u003c");

export function renderRouteHtml(template: string, path: string, body = "") {
  const meta = getRouteMetadata(path);
  const clean = template.replace(/<title>[\s\S]*?<\/title>/g, "")
    .replace(/<meta\s+(?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>/g, "")
    .replace(/<link\s+rel="canonical"[^>]*>/g, "");
  const tag = (key: string, value: string) => `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escape(value)}" />`;
  const head = [
    `<title>${escape(meta.title)}</title>`,
    ...(unlocalizedPath(path) === "/" ? [`<link rel="preload" as="image" href="${escape(getMedia("heroBrowser", "/images/hero-animation/browser-window-supplied.webp"))}" fetchpriority="high" />`] : []),
    tag("description", meta.description), tag("robots", meta.missing ? "noindex, follow" : "index, follow"),
    tag("og:title", meta.title), tag("og:description", meta.description), tag("og:type", meta.type),
    tag("og:site_name", business.brandName), tag("og:image", absoluteImageUrl(meta.image)), tag("og:image:alt", meta.imageAlt),
    tag("twitter:card", "summary_large_image"),
    ...(!meta.missing ? [tag("og:url", meta.canonical), `<link rel="canonical" href="${escape(meta.canonical)}" />`] : []),
    ...meta.alternates.map(({ language, url }) => `<link rel="alternate" hreflang="${language}" href="${escape(url)}" />`),
    ...(!meta.missing ? [`<script type="application/ld+json">${organization}</script>`] : []),
  ].join("\n    ");
  return clean.replace(/(<html\s+lang=")[^"]+/, `$1${localeFromPath(path)}`)
    .replace("</head>", () => `${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root"${meta.missing ? ' data-route-fallback' : ''}>${body}</div>`);
}

export function staticRouteHtml(): Plugin {
  let outDir: string;
  let root: string;
  return {
    name: "static-route-html",
    apply: "build",
    configResolved(config) { root = config.root; outDir = resolve(root, config.build.outDir); },
    async closeBundle() {
      const template = await readFile(resolve(outDir, "index.html"), "utf8");
      const renderer = await createServer({
        configFile: false,
        root,
        plugins: [react()],
        server: { middlewareMode: true, watch: null, ws: false },
        ssr: { noExternal: ["gsap", "@gsap/react"] },
      });
      try {
        const { renderApp } = await renderer.ssrLoadModule("/src/prerender.tsx") as typeof import("../src/prerender");
        for (const path of [...publicRoutes, "/previous-work", "/404", "/my/404"]) {
          const file = resolve(outDir, path === "/" ? "index.html" : unlocalizedPath(path) === "/404" ? `${path.slice(1)}.html` : `${path.replace(/^\/|\/$/g, "")}/index.html`);
          await mkdir(dirname(file), { recursive: true });
          const body = path === "/previous-work" ? "" : renderApp(path);
          if (publicRoutes.includes(path) && !/<h1(?:\s|>)/.test(body)) throw new Error(`Missing main heading in pre-rendered route ${path}`);
          await writeFile(file, renderRouteHtml(template, path, body));
        }
      } finally {
        await renderer.close();
      }
      await writeFile(resolve(outDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicRoutes.map(path => `  <url><loc>${escape(`https://yidigitalmm.com${path}`)}</loc></url>`).join("\n")}
</urlset>
`);
      console.log(`Pre-rendered ${publicRoutes.length} public routes and the 404 page, plus metadata for the work alias.`);
    },
  };
}
