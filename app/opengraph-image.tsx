import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Orris — botanical skincare";

const OpenGraphImage = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f3eee6",
          color: "#1c1915",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: "0.22em", textTransform: "uppercase", color: "#6f675e" }}>
          Lisbon · Est. 2019
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontFamily: "Georgia", lineHeight: 0.9 }}>Skin that asks for less.</div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#1f3d32" }}>Orris</div>
        </div>
      </div>
    ),
    { ...size },
  );

export default OpenGraphImage;
