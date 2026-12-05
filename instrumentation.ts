import * as Sentry from "@sentry/nextjs";

// Cache Components runs everything on Node.js, so there is no edge config.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }
}

// Errors from Server Components, route handlers, Server Actions and the proxy.
export const onRequestError = Sentry.captureRequestError;
