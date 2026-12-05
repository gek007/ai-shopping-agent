// Sentry on the server. Loaded once by instrumentation.ts.
import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "./sentry.options";

Sentry.init(sentryOptions);
