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
          background: "#070908",
          borderRadius: "40px",
          border: "3px solid #262C30",
        }}
      >
        <svg width="118" height="118" viewBox="0 0 24 24" fill="none">
          <path
            d="M13.5 3.5C11.2 6.2 8.8 9 7.2 12.6H11.5L10 20.5C13.1 17.4 15.7 14 17 10.4H12.6L13.5 3.5Z"
            fill="#FF6A1A"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
