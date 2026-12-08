import { useLayoutEffect, useState, type ComponentType } from "react";
import { BrowserRouter } from "react-router-dom";
import { type Locale } from "./content";
import { PageRoutes } from "./pages";
import { Footer, Header, ScrollReset, type Theme } from "./ui";
import { localeFromPath } from "./routeLocale";

export function AppLayout({ locale, MotionPage }: { locale: Locale; MotionPage?: ComponentType<{ locale: Locale }> }) {
  const [theme, setTheme] = useState<Theme>("light");

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useLayoutEffect(() => {
    document.documentElement.lang = locale === "my" ? "my" : "en";
  }, [locale]);

  return (
    <>
      <ScrollReset />
      <Header
        locale={locale}
        theme={theme}
        onTheme={() => setTheme((value) => value === "light" ? "dark" : "light")}
      />
      <PageRoutes locale={locale} MotionPage={MotionPage} />
      <Footer locale={locale} />
    </>
  );
}

export default function App() {
  const locale = localeFromPath(window.location.pathname);
  return <BrowserRouter basename={locale === "my" ? "/my" : "/"}><AppLayout locale={locale} /></BrowserRouter>;
}
