import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090b",
        }}
      >
        <svg
          width="140"
          height="140"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path
            d="M4 22.5H9.5"
            stroke="#76B82A"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M9.5 22.5V9.5L16 17L22.5 9.5V22.5"
            stroke="#fafafa"
            strokeWidth="2.4"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
