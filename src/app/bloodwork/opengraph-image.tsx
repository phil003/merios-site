import { renderOgCard, OG_SIZE } from "@/lib/og";

/** Open Graph card for /bloodwork (src/lib/og.tsx card system). */

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Merios: your last blood test, finally readable. No new blood draw.";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "For your blood test",
    title: "Your last blood test, finally readable.",
    meta: "Any lab, photo or PDF · No new blood draw",
  });
}
