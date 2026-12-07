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
    <html lang="en" className="dark">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#020403",
          color: "#EFF1F0",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "460px",
            borderRadius: "16px",
            border: "1px solid #636B7B",
            backgroundColor: "#0a0d0b",
            overflow: "hidden",
          }}
        >
          <div style={{ height: "2px", backgroundColor: "#CC5500" }} />
          <div style={{ padding: "28px", textAlign: "center" }}>
            <h1 style={{ fontSize: "20px", fontWeight: 700, margin: "0 0 8px" }}>
              Skillwick Application Error
            </h1>
            <p
              style={{
                fontSize: "13px",
                color: "#b4bcc8",
                lineHeight: 1.6,
                margin: "0 0 18px",
              }}
            >
              An unexpected error interrupted loading. Click below to restore cleanly.
            </p>
            {error?.digest && (
              <p style={{ fontSize: "11px", color: "#8a93a3", marginBottom: "18px" }}>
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
                  backgroundColor: "#CC5500",
                  color: "#EFF1F0",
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
                  border: "1px solid #636B7B",
                  borderRadius: "10px",
                  backgroundColor: "transparent",
                  color: "#EFF1F0",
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
