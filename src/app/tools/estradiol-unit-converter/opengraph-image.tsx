import { renderOgCard, OG_SIZE } from "@/lib/og";

/**
 * Open Graph card for /tools/estradiol-unit-converter — same card system as
 * the other tools (src/lib/og.tsx). Static, rendered at build.
 */

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Estradiol unit converter from pg/mL to pmol/L, free from Merios.";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "Free converter",
    title: "Estradiol unit converter: pg/mL to pmol/L",
    meta: "1 pg/mL = 3.671 pmol/L · 1 pmol/L = 0.2724 pg/mL",
  });
}
