import { ImageResponse } from "next/og";

import { SITE_NAME } from "@/lib/copy";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/locales";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function renderLocalizedOgImage(locale: Locale) {
  const dict = getDictionary(locale);
  const { ogCard } = dict;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "58px 64px",
          background: "#0d1b2a",
          color: "#f4f1ea",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          borderTop: "8px solid #ffa500",
          borderBottom: "8px solid #0088cc",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: "0.14em",
              fontWeight: 700,
              fontFamily: "ui-monospace, monospace",
            }}
          >
            <span>BITCOIN&nbsp;</span>
            <span style={{ color: "#ffa500" }}>QUAY</span>
          </div>
          <div
            style={{
              fontSize: 18,
              padding: "8px 16px",
              border: "2px solid #0088cc",
              color: "#0088cc",
              fontFamily: "ui-monospace, monospace",
              letterSpacing: "0.08em",
            }}
          >
            {ogCard.badge}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.08,
              maxWidth: 980,
              fontFamily: "ui-monospace, monospace",
            }}
          >
            {ogCard.headline}
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              maxWidth: 960,
              color: "#b7c3ce",
            }}
          >
            {ogCard.subheadline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 165, 0, 0.4)",
            paddingTop: 20,
            fontSize: 20,
            color: "#b7c3ce",
            fontFamily: "ui-monospace, monospace",
          }}
        >
          <span>
            {SITE_NAME} · {ogCard.nonCertShort}
          </span>
          <span style={{ color: "#ff1a75", fontWeight: 700 }}>{ogCard.domain}</span>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}