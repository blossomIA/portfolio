import { ImageResponse } from "next/og";
import { AbMark } from "@/components/site/Logo";

// Home-screen icon (iOS rounds the corners itself, so the square is full-bleed).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#121114",
        }}
      >
        <AbMark size={124} ink="#f3f1ea" stem="#f472b6" weight={3.8} />
      </div>
    ),
    size,
  );
}
