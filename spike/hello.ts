// Phase 0 hello-world spike: start a Browserbase session, read a page with
// Stagehand v4, print the replay link. Throwaway, like everything in spike/.
// Run: node --env-file=.env spike/hello.ts
import { browserbase, Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v4";

const apiKey = process.env.BROWSERBASE_API_KEY;
if (!apiKey) throw new Error("BROWSERBASE_API_KEY is not set");
const anthropicKey = process.env.ANTHROPIC_API_KEY;
if (!anthropicKey) throw new Error("ANTHROPIC_API_KEY is not set");

// Star ratings are left out: the page shows them only as a CSS class, which
// Stagehand’s accessibility snapshot does not include.
const Books = z.object({
  books: z
    .array(
      z.object({
        title: z.string(),
        price: z.string().describe("price as shown, with currency symbol"),
      }),
    )
    .max(5),
});

// Plain session: no proxies, no stealth, no CAPTCHA solving.
const browser = await browserbase.launch({ apiKey });
console.log(`Session: https://www.browserbase.com/sessions/${browser.sessionId}`);

try {
  // Own Anthropic key: LLM calls go straight to Anthropic, not Model Gateway.
  const stagehand = await Stagehand.create({
    browser,
    model: { modelName: "anthropic/claude-haiku-5-5", apiKey: anthropicKey },
  });
  try {
    const [page] = await browser.context.pages();
    await page.goto("https://books.toscrape.com/", { waitUntil: "domcontentloaded" });

    const started = Date.now();
    const result = await stagehand.extract(
      "Extract the first 5 books listed on the page with their title and price.",
      Books,
    );
    console.log(JSON.stringify(result.data, null, 2));
    console.log(`extract took ${((Date.now() - started) / 1000).toFixed(1)} s`);
  } finally {
    await stagehand.close();
  }
} finally {
  await browser.close();
}
