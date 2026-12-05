import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withSentryConfig(nextConfig, {
  org: "kostya-co-s1",
  project: "ai-shopping-agent",

  // Source maps are uploaded after a build when this token is set.
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Only print source map upload logs in CI.
  silent: !process.env.CI,
});
