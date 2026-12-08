import { ImageResponse } from "next/og";

export const alt = "Absolute Legend Labs - practical AI and software built for real people";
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
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#faf9f4",
          color: "#122638",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 470,
            height: 470,
            right: -45,
            top: -95,
            borderRadius: 999,
            background: "#f9d44b",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 330,
            height: 330,
            right: 120,
            bottom: -175,
            border: "32px solid #e87962",
            borderRadius: 999,
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "56px 64px 52px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 62,
                height: 62,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#122638",
                color: "white",
                fontSize: 19,
                fontWeight: 800,
                letterSpacing: -1,
              }}
            >
              ALL
            </div>
            <div style={{ display: "flex", fontSize: 25, fontWeight: 800, letterSpacing: -1 }}>
              absolute<span style={{ fontWeight: 400 }}>legend</span>
              <span style={{ marginLeft: 5, color: "#b95b48" }}>labs</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 855 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 20,
                color: "#b95b48",
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 3,
              }}
            >
              <span style={{ width: 10, height: 10, borderRadius: 999, background: "#e87962" }} />
              UK PRODUCT &amp; AI STUDIO
            </div>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 0.98, fontWeight: 800, letterSpacing: -5 }}>
              <span>Practical AI &amp; software</span>
              <span>built for <span style={{ color: "#e87962" }}>real people.</span></span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 18 }}>
            <span style={{ color: "#56636d" }}>Useful websites, automations and AI tools. Zero faff.</span>
            <span style={{ fontWeight: 700 }}>absolutelegendlabs.com</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
