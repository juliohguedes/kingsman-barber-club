import { ImageResponse } from "next/og";

import { siteConfig } from "@/constants/site";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#070706",
          color: "#f6eee4",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "center",
          padding: "74px",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(196, 122, 69, 0.46)",
            color: "#c47a45",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: "0.16em",
            padding: "12px 18px",
            textTransform: "uppercase",
            width: "auto",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: 0,
            lineHeight: 0.92,
            marginTop: 42,
            maxWidth: 900,
          }}
        >
          {siteConfig.displayHeadline}
        </div>
        <div
          style={{
            color: "#a59c91",
            fontSize: 30,
            lineHeight: 1.35,
            marginTop: 34,
            maxWidth: 850,
          }}
        >
          {siteConfig.displayDescription}
        </div>
      </div>
    ),
    size
  );
}
