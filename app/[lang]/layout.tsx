import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { PillNav } from "@/components/nav/PillNav";
import { CubeTraveler } from "@/components/glass/CubeTraveler";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { Motion } from "@/components/ui/Motion";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";
import { frReviewed, getDict, isLang, langs } from "@/lib/i18n";
import "../globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

// Serif only for the italic questions on project cards and case-study pages.
const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500"],
  variable: "--font-source-serif",
  display: "swap",
  preload: false,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const fr = lang === "fr";
  const d = getDict(lang);
  return {
  metadataBase: new URL(site.url),
  title: { default: d.meta.title, template: `%s | ${site.name}` },
  description: d.meta.description,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  alternates: { canonical: fr ? "/fr" : "/", languages: frReviewed ? { en: "/", fr: "/fr" } : undefined },
  robots: fr && !frReviewed ? { index: false, follow: true } : undefined,
  openGraph: {
    type: "website",
    url: fr ? "/fr" : "/",
    siteName: site.name,
    title: d.meta.title,
    description: d.meta.description,
    locale: fr ? "fr_FR" : "en_US",
  },
  twitter: { card: "summary_large_image", title: d.meta.title, description: d.meta.description },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#f6f8fa" },
    { media: "(prefers-color-scheme: light)", color: "#f6f8fa" },
  ],
};

// Runs before paint so a stored theme applies without a flash. Clean room (light) is the default.
// On the home page, without reduced motion, the opening plays on a fresh visit or a refresh, not
// when arriving from another page of the site: html[data-intro] shows its cover before the first paint. If the opening's own script never runs, the cover lifts itself after 9 s.
// A tap on the glass before the page has started up is noted, so the opening can still break it.
const introScript = `(function(){try{var p=location.pathname.replace(/\\/$/,"");var n=performance.getEntriesByType("navigation")[0],inside=false;try{inside=new URL(document.referrer).origin===location.origin}catch(e){}if((p===""||p==="/fr"||p==="/en")&&!(inside&&!(n&&n.type==="reload"))&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.dataset.intro="";window.__introT=setTimeout(function(){delete d.dataset.intro},9000);var off=function(){removeEventListener("pointerdown",tap,true);removeEventListener("keydown",tap,true)},tap=function(e){if(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" ")return;window.__introTap=performance.now();off()};window.__introTapOff=off;addEventListener("pointerdown",tap,true);addEventListener("keydown",tap,true)}}catch(e){}})()`;
const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}})()`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = getDict(lang);
  return (
    <html
      lang={lang}
      data-theme="light"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          {d.skip}
        </a>
        <Suspense>
          <PillNav d={d} />
        </Suspense>
        {children}
        <Suspense>
          <SiteFooter d={d} />
        </Suspense>
        <CubeTraveler />
        <SmoothScroll />
        <Cursor />
        <Motion />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
