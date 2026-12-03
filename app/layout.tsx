import type { Metadata, Viewport } from "next";
import { Archivo, Doto } from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";

// One family does display and body: the width axis carries the difference.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

// Dot-matrix digits for prices, times and step numbers: the price-tag voice.
const doto = Doto({
  variable: "--font-doto",
  subsets: ["latin"],
  axes: ["ROND"],
  display: "swap",
});

const description = `Ask for what you need. ${siteConfig.name} searches Walmart in a live browser you can watch, compares the options and comes back with its picks and the links to buy them.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: a shopping agent you can watch`,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  openGraph: {
    title: `${siteConfig.name}: a shopping agent you can watch`,
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${doto.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
