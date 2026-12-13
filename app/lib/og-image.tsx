import { ImageResponse } from "next/og";
import { type Locale, siteContent } from "../lib/i18n";

export const ogSize = {
  width: 1200,
  height: 630,
};

export function createOgImage(locale: Locale) {
  const isEn = locale === "en";
  const t = siteContent[locale];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "44px",
              height: "3px",
              backgroundColor: "#76B82A",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              letterSpacing: "0.14em",
            }}
          >
            <span style={{ fontWeight: 300, color: "#d4d4d8" }}>MUNK</span>
            <span style={{ fontWeight: 700, color: "#fafafa" }}>TECH</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            {t.hero.heading}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#a1a1aa",
              maxWidth: "820px",
            }}
          >
            {isEn
              ? "Reliable software systems for business and education."
              : "Driftssikre systemer til erhverv og uddannelse."}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272a",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#d4d4d8",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <span>kursmodviden.dk</span>
            <span style={{ color: "#76B82A" }}>·</span>
            <span>booktidhos.dk</span>
            <span style={{ color: "#76B82A" }}>·</span>
            <span>booktimeat.com</span>
          </div>
          <span style={{ color: "#71717a" }}>
            {isEn ? "munktech.dk/en" : "munktech.dk"}
          </span>
        </div>
      </div>
    ),
    {
      ...ogSize,
    }
  );
}
