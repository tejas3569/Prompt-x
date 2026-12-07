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
          background: "#050606",
          borderRadius: "40px",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 512 512" fill="none">
          <path
            d="M310 82C250 112 208 176 160 264H248L256 374C298 328 332 276 352 220H268C272 170 288 122 310 82Z"
            fill="#FF6B1A"
          />
          <rect x="249" y="388" width="14" height="40" rx="7" fill="#EFF1F0" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
