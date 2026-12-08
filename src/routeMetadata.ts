import { business, getMedia } from "./cms/siteContent.ts";
import { type Locale } from "./content.ts";
import { getArticles } from "./cms/content.ts";

export { seoCopy as pages } from "./cms/siteContent.ts";
import { seoCopy as pages } from "./cms/siteContent.ts";
import { localeFromPath, localizePath, unlocalizedPath } from "./routeLocale.ts";
import { exporterCasePath, exporterCaseStudy } from "./caseStudy.ts";

const siteUrl = "https://yidigitalmm.com";
const englishRoutes = [...Object.keys(pages.en), exporterCasePath, ...getArticles("en").map(article => `/journal/${article.slug}`)];
export const publicRoutes = [...englishRoutes, ...englishRoutes.map(path => localizePath(path, "my"))];

export function getRouteMetadata(pathname: string, locale: Locale = localeFromPath(pathname)) {
  const path = unlocalizedPath(pathname).replace(/\/+$/, "") || "/";
  const normalized = path === "/previous-work" ? "/our-work" : path;
  const article = getArticles(locale)
    .find(item => normalized === `/journal/${item.slug}`);
  const page = pages[locale][normalized as keyof typeof pages.en];
  const study = normalized === exporterCasePath ? exporterCaseStudy(locale) : undefined;
  const missing = !article && !page && !study;
  const [title, description] = article ? [article.title, article.summary] : study ? [study.title, study.description] : page ?? (locale === "my"
    ? ["စာမျက်နှာကို ရှာမတွေ့ပါ", "ဤစာမျက်နှာကို ရှာမတွေ့ပါ။ Yi Digital ပင်မစာမျက်နှာသို့ ပြန်သွားပါ သို့မဟုတ် ကျွန်ုပ်တို့ကို ဆက်သွယ်ပါ။"]
    : ["Page not found", "This page could not be found. Return to Yi Digital's homepage or contact us for help."]);

  const canonical = `${siteUrl}${localizePath(normalized, locale)}`;
  const alternates = missing ? [] : [
    { language: "en", url: `${siteUrl}${normalized}` },
    { language: "my", url: `${siteUrl}${localizePath(normalized, "my")}` },
    { language: "x-default", url: `${siteUrl}${normalized}` },
  ];
  return { title: `${title} | ${business.brandName}`, description, missing, type: article || study ? "article" : "website", image: article?.image ?? study?.heroImage ?? getMedia("socialShare", "/social-share.png"), imageAlt: article?.imageAlt ?? study?.imageAlt ?? "Yi Digital logo", canonical, alternates };
}
