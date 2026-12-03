/** Product-wide constants. The name is a placeholder until one is chosen. */
export const siteConfig = {
  name: "ShopAgent",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Placeholder until a support address exists.
  supportEmail: "support@example.com",
};

/**
 * Task counts are placeholders and prices are unset until the cost spike.
 * The pricing section reads from here, so it never shows a number that
 * was not decided.
 */
export const PRICING: {
  planPriceCents: number | null;
  planTasks: number;
  packPriceCents: number | null;
  packTasks: number;
  freeTasks: number;
} = {
  planPriceCents: null,
  planTasks: 50,
  packPriceCents: null,
  packTasks: 20,
  freeTasks: 5,
};

export function formatPrice(cents: number | null): string | null {
  if (cents === null) return null;
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}
