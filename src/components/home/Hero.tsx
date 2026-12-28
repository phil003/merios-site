import Image from "next/image";
import type { CSSProperties } from "react";
import AmbientVideo from "./AmbientVideo";
import { AppleGlyph, Arrow, ReportGlyph, WatchGlyph } from "./icons";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** The two ways in (two-paths positioning, 26/11/2026): the watch you
 * already wear, or the blood test you already have. Each door opens its own
 * page; the App Store button is the same for both. */
const DOORS = [
  {
    href: "/apple-watch",
    kicker: "Free, every day",
    title: "I have an Apple Watch",
    line: "Recovery, sleep and stress, explained every morning.",
    Icon: WatchGlyph,
  },
  {
    href: "/bloodwork",
    kicker: "Any lab, photo or PDF",
    title: "I have a blood test",
    line: "Every marker, read in your lab's own range.",
    Icon: ReportGlyph,
  },
] as const;

/**
 * Dawn hero (Home2 v24, two doors since the 2.2): the coast-run film over its
 * own first frame, a haze veil on the copy side, a glass eyebrow, the two
 * doors and the ink App Store button. The still is the one preloaded image
 * and the whole view under reduced motion. The film plays once and holds
 * before its loop crossfade, which would double the runner. Under 960px the
 * copy sits above the photo (no text over the runner). Server-rendered: the
 * H1 paints at parse time.
 */
export default function Hero() {
  return (
    <section className="hv2-hero" aria-labelledby="hv2-hero-title">
      <div className="hv2-hero__media">
        <Image
          src="/videos/v2/loop_coast_run_poster.jpg"
          alt="A woman runs along a cliff-top path above the sea at sunrise."
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hv2-hero__img"
        />
        <AmbientVideo
          src="/videos/v2/loop_coast_run.mp4"
          className="hv2-hero__video"
          stopAt={5.6}
          preload="auto"
        />
      </div>
      <div className="hv2-hero__veil" aria-hidden="true" />

      <div className="hv2-wrap hv2-hero__inner">
        <div className="hv2-hero__copy">
          <p className="hv2-pill hv2-up">The preventive health platform</p>
          <h1 id="hv2-hero-title" className="hv2-hero__title hv2-up" style={d(0.06)}>
            Your watch and your blood, <em>finally readable.</em>
          </h1>
          <p className="hv2-hero__sub hv2-up" style={d(0.12)}>
            Recovery, sleep and stress from the Apple Watch you already wear,
            and every marker of the blood test you already have, explained in
            plain English.
          </p>

          <ul className="hv2-doors hv2-up" style={d(0.18)} aria-label="Start with what you have">
            {DOORS.map(({ href, kicker, title, line, Icon }) => (
              <li key={href}>
                <a className="hv2-door" href={href}>
                  <span className="hv2-door__icon">
                    <Icon />
                  </span>
                  <span className="hv2-door__text">
                    <span className="hv2-door__kicker">{kicker}</span>
                    <span className="hv2-door__title">{title}</span>
                    <span className="hv2-door__line">{line}</span>
                  </span>
                  <Arrow className="hv2-door__arrow" width={18} />
                </a>
              </li>
            ))}
          </ul>

          <div className="hv2-hero__ctas hv2-up" style={d(0.24)}>
            <a className="btn btn-ink hv2-btn-lg" href="/early-access">
              <AppleGlyph />
              Download on the App Store
            </a>
            <p className="hv2-hero__assure">
              No extra device needed.
              <br />
              No new blood draw.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
