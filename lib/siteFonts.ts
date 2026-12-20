import { Caveat, Literata } from "next/font/google";

export const siteBody = Literata({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap"
});

export const siteScript = Caveat({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-script",
  display: "swap"
});
