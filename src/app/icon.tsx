import { ImageResponse } from "next/og";
import { AbMark } from "@/components/site/Logo";

// Browser-tab icon: the ab monogram on charcoal, drawn a little heavier so
// it still reads at 16px.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          borderRadius: 14,
          background: "#121114",
        }}
      >
        <AbMark size={50} ink="#f3f1ea" stem="#f472b6" weight={4.6} />
      </div>
    ),
    size,
  );
}
