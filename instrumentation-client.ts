// Sentry in the browser. Runs before the app becomes interactive.
// Session Replay is left out on purpose: it would record what is on screen.
import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "./sentry.options";

Sentry.init(sentryOptions);

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
