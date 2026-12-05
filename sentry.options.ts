/**
 * Sentry options shared by the browser and the server.
 *
 * SDK v11 collects everything unless told otherwise. Message text and page
 * content must never be sent, so each category that could carry them is off.
 */

/** Headers and query parameters that could identify a person. */
const personal = { deny: ["forwarded", "-ip", "remote-", "via", "-user"] };

export const sentryOptions = {
  // Without a DSN the SDK sends nothing.
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: { request: personal, response: personal },
    httpBodies: [],
    urlQueryParams: personal,
    genAI: { inputs: false, outputs: false },
    mcp: { inputs: false, outputs: false },
    graphQL: { document: false, variables: false },
    databaseQueryData: false,
    // Local variables in a stack trace could hold a user's message.
    stackFrameVariables: false,
  },

  // Everything is traced in development, one in ten in production.
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,
};
