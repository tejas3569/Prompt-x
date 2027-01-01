"use client";

import React from "react";
import Link from "next/link";

export default function GlobalErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="light">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F2E4D4",
          color: "#231812",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "460px",
            borderRadius: "16px",
            border: "1px solid #BA9E84",
            backgroundColor: "#FBF5EC",
            boxShadow:
              "0 1px 2px rgba(66,41,24,0.06), 0 5px 0 -2px #EFE1D1, 0 5px 0 -1px #C7AF97, 0 18px 36px -16px rgba(66,41,24,0.2)",
            overflow: "hidden",
          }}
        >
          <div style={{ height: "2px", backgroundColor: "#C2410C" }} />
          <div style={{ padding: "28px", textAlign: "center" }}>
            <h1 style={{ fontSize: "20px", fontWeight: 700, margin: "0 0 8px" }}>
              Skillwick Application Error
            </h1>
            <p
              style={{
                fontSize: "13px",
                color: "#4F3D31",
                lineHeight: 1.6,
                margin: "0 0 18px",
              }}
            >
              An unexpected error interrupted loading. Click below to restore cleanly.
            </p>
            {error?.digest && (
              <p style={{ fontSize: "11px", color: "#675243", marginBottom: "18px" }}>
                Error Ref: {error.digest}
              </p>
            )}
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                type="button"
                onClick={() => reset()}
                style={{
                  border: "none",
                  borderRadius: "10px",
                  backgroundColor: "#C2410C",
                  color: "#FFFBF5",
                  fontWeight: 600,
                  fontSize: "13px",
                  padding: "10px 18px",
                  cursor: "pointer",
                }}
              >
                Reload View
              </button>
              <Link
                href="/"
                style={{
                  border: "1px solid #BA9E84",
                  borderRadius: "10px",
                  backgroundColor: "#FBF5EC",
                  color: "#231812",
                  fontWeight: 500,
                  fontSize: "13px",
                  padding: "10px 18px",
                  textDecoration: "none",
                }}
              >
                Home
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
