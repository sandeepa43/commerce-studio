import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const Icon = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1f3d32",
          color: "#f3eee6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
          fontFamily: "Georgia",
        }}
      >
        O
      </div>
    ),
    { ...size },
  );

export default Icon;
