"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

/**
 * Shown when the root layout itself fails. It replaces the layout, so it
 * brings its own document and styles: the app's CSS and fonts are not loaded.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeContent: "center",
          gap: "1.25rem",
          padding: "1.5rem",
          background: "#000",
          color: "#f4efe9",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <title>Something went wrong</title>
        <h1 style={{ margin: 0, fontSize: "1.75rem" }}>Something went wrong</h1>
        <p style={{ margin: 0, color: "#9ba5aa" }}>
          The error has been reported. Please try again.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          style={{
            justifySelf: "center",
            padding: "0.75rem 1.5rem",
            border: 0,
            borderRadius: "999px",
            background: "#f4efe9",
            color: "#000",
            font: "inherit",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
