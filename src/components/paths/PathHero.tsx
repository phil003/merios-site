import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { AppleGlyph } from "@/components/home/icons";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

type Props = {
  pill: string;
  /** The H1, its last words in <em>. */
  title: ReactNode;
  sub: string;
  cta: string;
  /** Campaign for App Store Connect, read by the "Get the app" script. */
  from: string;
  assure: ReactNode;
  facts: string[];
  screen: { src: string; alt: string; caption: string };
};

/**
 * The dawn masthead of a way in (/apple-watch, /bloodwork): pill, H1 at parse
 * time, sub-line, the ink App Store button (straight to the App Store on an
 * iPhone, /early-access and its QR code on a computer), three short facts and
 * one real 2.2 screen with example data. Server-rendered, no JS.
 */
export default function PathHero({ pill, title, sub, cta, from, assure, facts, screen }: Props) {
  return (
    <section className="pth-hero" aria-labelledby="pth-title">
      <div className="hv2-wrap pth-hero__grid">
        <div>
          <p className="hv2-pill hv2-up">
            <span className="hv2-pill__dot" aria-hidden="true" />
            {pill}
          </p>
          <h1 id="pth-title" className="pth-hero__title hv2-up" style={d(0.06)}>
            {title}
          </h1>
          <p className="pth-hero__sub hv2-up" style={d(0.12)}>
            {sub}
          </p>
          <div className="pth-hero__ctas hv2-up" style={d(0.18)}>
            <a className="btn btn-ink hv2-btn-lg" href={`/early-access?from=${from}`}>
              <AppleGlyph />
              {cta}
            </a>
            <p className="pth-hero__assure">{assure}</p>
          </div>
          <ul className="pth-hero__facts hv2-up" style={d(0.24)}>
            {facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <figure className="pth-phone hv2-up" style={d(0.12)}>
          <div className="pth-phone__frame">
            <Image
              src={screen.src}
              alt={screen.alt}
              width={780}
              height={1688}
              preload
              fetchPriority="high"
              sizes="(min-width: 960px) 300px, 74vw"
            />
          </div>
          <figcaption>{screen.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
