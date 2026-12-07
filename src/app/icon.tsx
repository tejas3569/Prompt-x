import { ImageResponse } from "next/og";

export const size = {
  width: 96,
  height: 96,
};

export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: "21px",
        }}
      >
        <svg width="96" height="96" viewBox="0 0 512 512" fill="none">
          <defs>
            <linearGradient id="sw-icon-96" x1="256" y1="74" x2="256" y2="430" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFB020" />
              <stop offset="100%" stopColor="#FF6B1A" />
            </linearGradient>
          </defs>
          <path
            d="M312 74C250 106 206 172 158 258H246C242 320 243 374 247 416C247.8 424.5 251.4 430 256 430C260.6 430 264.2 424.5 265 416C267 386 270 356 286 330C316 288 338 250 354 216H268C272 166 288 118 312 74Z"
            fill="url(#sw-icon-96)"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
