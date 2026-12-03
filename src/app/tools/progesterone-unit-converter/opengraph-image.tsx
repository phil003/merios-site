import { renderOgCard, OG_SIZE } from "@/lib/og";

/**
 * Open Graph card for /tools/progesterone-unit-converter — same card system as
 * the other tools (src/lib/og.tsx). Static, rendered at build.
 */

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Progesterone converter from ng/mL to nmol/L, free from Merios.";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Free converter",
    title: "Progesterone conversion: ng/mL to nmol/L",
    meta: "1 ng/mL = 3.18 nmol/L · 1 nmol/L = 0.3145 ng/mL",
  });
}
