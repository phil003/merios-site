import { renderOgCard, OG_SIZE } from "@/lib/og";

/**
 * Open Graph card for /tools/cortisol-unit-converter — same card system as the
 * other tools (src/lib/og.tsx). Static, rendered at build.
 */

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Cortisol unit converter: nmol/L to mcg/dL (µg/dL), ng/mL and µg/L, free from Merios.";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Free converter",
    title: "Cortisol conversion: nmol/L to mcg/dL",
    meta: "1 mcg/dL = 27.59 nmol/L · 1 mcg/dL = 10 ng/mL",
  });
}
