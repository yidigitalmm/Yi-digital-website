import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppLayout } from "./App";
import { AnimationShowcasePage } from "./animationShowcase";
import { localeFromPath } from "./routeLocale";

export function renderApp(path: string) {
  const locale = localeFromPath(path);
  // Resolve the motion route for crawlable output while keeping it lazy in the browser.
  return renderToString(<StaticRouter location={path} basename={locale === "my" ? "/my" : "/"}>
    <AppLayout locale={locale} MotionPage={AnimationShowcasePage} />
  </StaticRouter>);
}
