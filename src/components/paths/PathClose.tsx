import Image from "next/image";
import type { ReactNode } from "react";
import { AppleGlyph } from "@/components/home/icons";

type Props = {
  title: ReactNode;
  sub: string;
  cta: string;
  from: string;
};

/** The page's one ink block: the App Store button, and the QR code for a
 * visitor on a computer (hidden under 960px). */
export default function PathClose({ title, sub, cta, from }: Props) {
  return (
    <section className="hv2-sec pth-close" aria-labelledby="pth-close-title">
      <div className="hv2-wrap">
        <div className="night pth-close__card" data-nav="dark" data-rv="">
          <div>
            <h2 className="pth-close__title" id="pth-close-title">
              {title}
            </h2>
            <p className="pth-close__sub">{sub}</p>
          </div>
          <div className="pth-close__row">
            <a className="btn btn-lime hv2-btn-lg" href={`/early-access?from=${from}`}>
              <AppleGlyph />
              {cta}
            </a>
            <div className="hv2-qr">
              <Image
                src="/images/v3/qr-app-store.svg"
                alt="QR code that opens Merios on the App Store"
                width={58}
                height={58}
                unoptimized
              />
              <p>
                <b>On a computer?</b> Point your iPhone camera here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
