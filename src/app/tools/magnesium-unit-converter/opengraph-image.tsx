import { renderOgCard, OG_SIZE } from "@/lib/og";

/**
 * Open Graph card for /tools/magnesium-unit-converter — same card system as
 * the other tools (src/lib/og.tsx). Static, rendered at build.
 */

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Magnesium converter from mg/dL to mmol/L and mEq/L, free from Merios.";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Free converter",
    title: "Magnesium conversion: mg/dL to mmol/L",
    meta: "1 mg/dL = 0.4114 mmol/L · 1 mmol/L = 2 mEq/L",
  });
}
