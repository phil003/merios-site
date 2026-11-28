import { renderOgCard, OG_SIZE } from "@/lib/og";

/** Open Graph card for /apple-watch (src/lib/og.tsx card system). */

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Merios for Apple Watch: your Apple Watch knows more than it tells you.";

export default function OgImage() {
  return renderOgCard({
    eyebrow: "For your Apple Watch",
    title: "Your Apple Watch knows more than it tells you.",
    meta: "No extra device needed · Free, every day",
  });
}
