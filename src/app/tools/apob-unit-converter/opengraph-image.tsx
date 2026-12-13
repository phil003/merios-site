import { renderOgCard, OG_SIZE } from "@/lib/og";

/**
 * Open Graph card for /tools/apob-unit-converter — same card system as the
 * other tools (src/lib/og.tsx). Static, rendered at build.
 */

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "ApoB unit converter: g/L to mg/dL and mg/dL to g/L, with an nmol/L estimate, free from Merios.";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Free converter",
    title: "ApoB conversion: g/L to mg/dL",
    meta: "1 g/L = 100 mg/dL · mg/dL × 0.01 = g/L",
  });
}
