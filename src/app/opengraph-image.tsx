import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { siteUrl, ogImageAlt } from "@/lib/seo";

export const alt = ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const domain = siteUrl.replace(/^https?:\/\//, "");

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 50% -10%, rgba(255,255,255,0.10), transparent 55%)",
          color: "#e9e9ee",
          fontFamily: "sans-serif",
        }}
      >
        {/* Monogram */}
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 84,
              height: 84,
              borderRadius: "9999px",
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.16)",
              fontSize: 36,
              fontWeight: 600,
              color: "#fafafa",
            }}
          >
            {profile.monogram}
          </div>
        </div>

        {/* Name + role */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 40, color: "#a1a1aa" }}>
            {profile.role}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            color: "#71717a",
            borderTop: "1px solid rgba(255,255,255,0.10)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex" }}>{domain}</div>
          <div style={{ display: "flex" }}>{profile.location}</div>
        </div>
      </div>
    ),
    size,
  );
}
