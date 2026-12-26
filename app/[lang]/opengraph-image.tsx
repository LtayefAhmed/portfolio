import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { getDict, langs } from "@/lib/i18n";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colours = ["#8fe3c0", "#f4c25b", "#ff8e7c"];

// Bricolage Grotesque as TTF from Google Fonts, read at build time. Without it the default font is used.
async function display(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@${weight}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

// The preview shown when the site is shared (LinkedIn, WhatsApp...): name, tagline and the three
// state colours, in the page's language, on the Night lab colours.
export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const d = getDict((await params).lang);
  const states = d.how.rules.slice(0, 3).map((r, i) => ({ colour: colours[i], label: r.title }));
  const [bold, regular] = await Promise.all([display(700), display(400)]);
  const fonts = [
    ...(bold ? [{ name: "Bricolage", data: bold, weight: 700 as const }] : []),
    ...(regular ? [{ name: "Bricolage", data: regular, weight: 400 as const }] : []),
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #1a202b, #10141c)",
          color: "#eceff4",
          fontFamily: fonts.length ? "Bricolage" : undefined,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#9aa4b2" }}>{d.hero.role}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{site.name}</div>
          <div style={{ marginTop: 28, fontSize: 52, fontWeight: 400 }}>{d.hero.tagline}</div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 26, color: "#9aa4b2" }}>
          {states.map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 16, height: 16, background: s.colour }} />
              {s.label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
