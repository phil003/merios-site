import Image from "next/image";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import {
  BreadcrumbSchema,
  WebApplicationSchema,
} from "@/components/StructuredData";
import { Arrow, Check } from "@/components/home/icons";
import PathClose from "@/components/paths/PathClose";
import PathFaq from "@/components/paths/PathFaq";
import PathHero from "@/components/paths/PathHero";
import { BLOOD_SYSTEMS } from "@/content/biomarkers";
import "@/components/home/home.css";
import "@/components/paths/paths.css";

/*
 * /bloodwork — the blood way in (two-paths positioning, 26/11/2026; doc
 * "Merios — double positionnement (montre / sang)"). Destination of the blood
 * ads and of the home's "I have a blood test" door. Every claim is what the
 * 2.2 does (App Store listing 2.2): the first report is scanned and read
 * free; Merios Plus is every report after it and the depth. Merios reads the
 * reports people already have: no test sold, no new blood draw.
 */

const PAGE_URL = "https://merios.life/bloodwork";
const TITLE = "Blood Test Results App, First Report Free";
const DESCRIPTION =
  "Scan the blood test you already have: every marker read in your lab's range, next to your sleep and activity. First report free, no new blood draw.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${TITLE} | Merios`,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Merios",
    type: "website",
    locale: "en_US",
  },
};

const SCAN: [string, string][] = [
  ["Photograph it, or choose the PDF.", "From Quest, Labcorp, your doctor's portal or any other lab, in a photo or a PDF."],
  ["Every marker, read.", "Each value with its unit, its date and the range your lab printed. Most reports read in under a minute."],
  ["Nothing saved until you check it.", "You confirm the values before they join your timeline."],
  ["Your first report is free.", "Every report after it is part of Merios Plus."],
];

const DEPTH: [string, string, string][] = [
  [
    "Merios Plus",
    "Since your last panel",
    "Each value next to its last reading, improved or worse, said plainly. One result never stands alone.",
  ],
  [
    "Merios Plus",
    "The 4 weeks before each draw",
    "Your sleep, activity and stress in the month before each blood test, so a result sits next to the weeks behind it.",
  ],
  [
    "Merios Plus",
    "Your biological age",
    "PhenoAge, a published model (Levine et al., 2018) that reads 9 standard markers. A way of reading your report, not a prediction.",
  ],
];

const FREE = [
  "Your first lab report, scanned and read",
  "Every value with its unit and your lab's range",
  "What sits outside its range, first, in plain words",
  "Any marker entered by hand, placed in its range",
  "The daily side: Today, Sleep, Activity and Zen",
];
const PLUS = [
  "Every report after the first, next to the ones before",
  "Trends from panel to panel, and biological age",
  "The 4 weeks before each blood test, and patterns in your own days",
  "A monthly report, written from your own numbers",
];

const FAQ = [
  {
    q: "Is the first report really free?",
    a: "Yes. Your first lab report is scanned and read on the free plan: every marker, with its unit and the range your lab printed. Every report after it is part of Merios Plus. Entering a marker by hand is always free.",
  },
  {
    q: "Do I need a new blood test?",
    a: "No. Merios reads the reports you already have, from any lab, as a photo or a PDF. It does not order or sell blood tests.",
  },
  {
    q: "Which labs does Merios read?",
    a: "Any lab that gives you a report: Quest, Labcorp, your doctor's office, a hospital or a longevity panel. Merios recognizes 160+ biomarkers and keeps the reference range your lab printed.",
  },
  {
    q: "What does Merios Plus add?",
    a: "Every report after the first, each value next to its last reading, trends from panel to panel, biological age, the 4 weeks before each blood test, patterns in your own days and a monthly report. It is $44 a year with a 3-day free trial on the annual plan; monthly and weekly plans are also available.",
  },
  {
    q: "What happens to the file I scan?",
    a: "Merios reads the values and does not keep the photo or PDF. Scanning asks your consent first, because the document is sent to OpenAI to read the values; OpenAI may keep the request for up to 30 days for abuse monitoring, never for training. You confirm the values before they are saved.",
  },
  {
    q: "Is Merios a medical device?",
    a: "No. Merios is a preventive health platform. It helps you read and follow your own results; it does not diagnose or treat. A result that worries you is one to discuss with your doctor.",
  },
];

export default function BloodworkPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://merios.life" },
          { name: "Bloodwork", url: PAGE_URL },
        ]}
      />
      <WebApplicationSchema />

      <main className="hv2">
        <PathHero
          pill="For your blood test"
          title={
            <>
              Your last blood test, <em>finally readable.</em>
            </>
          }
          sub="Every marker in your lab's range, next to your sleep, activity and stress. Scan the report you already have."
          cta="Scan your first report free"
          from="bloodwork"
          assure={
            <>
              First report free. No new blood draw.
              <br />
              Any lab, photo or PDF. iPhone.
            </>
          }
          facts={["First report free", "No new blood draw", "160+ biomarkers"]}
          screen={{
            src: "/images/v2/screens/blood-panel.jpg",
            alt: "Merios panel screen, example data: 42 markers, 38 inside the lab's ranges, grouped by system.",
            caption: "The Blood screen · Example data",
          }}
        />

        {/* 01 · Scan */}
        <section className="hv2-sec" aria-labelledby="bw-scan-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">01 · Scan</p>
            <h2 className="hv2-h2" id="bw-scan-title">
              A photo or a PDF. <em>From any lab.</em>
            </h2>
            <div className="pth-split" data-rv="">
              <ul className="pth-list">
                {SCAN.map(([b, t]) => (
                  <li key={b}>
                    <b>{b}</b> {t}
                  </li>
                ))}
              </ul>
              <figure className="pth-phone">
                <div className="pth-phone__frame">
                  <Image
                    src="/images/v2/screens/scan-check.jpg"
                    alt="Merios check screen after a scan, example data: 42 values read, 2 to check before saving."
                    width={780}
                    height={1688}
                    sizes="(min-width: 900px) 300px, 74vw"
                  />
                </div>
                <figcaption>The check screen · Example data</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 02 · In its range */}
        <section className="hv2-sec hv2-days" aria-labelledby="bw-range-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">02 · In your lab&rsquo;s range</p>
            <div className="hv2-headrow">
              <h2 className="hv2-h2" id="bw-range-title">
                Every marker, <em>in its range.</em>
              </h2>
              <p className="hv2-lead">
                What sits outside its range comes first, with a plain-language
                note on what each marker is. Never a red alert: a value outside
                its range is information to bring to your doctor.
              </p>
            </div>
            <p className="pth-fine">160+ biomarkers, grouped into 11 systems:</p>
            <ul className="pth-chips" data-rv="">
              {BLOOD_SYSTEMS.map((s) => (
                <li key={s.slug}>{s.label}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 · Next to your days */}
        <section className="hv2-sec" aria-labelledby="bw-days-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">03 · Next to your days</p>
            <div className="hv2-headrow">
              <h2 className="hv2-h2" id="bw-days-title">
                Your blood test sees one day. <em>Your watch saw the other 364.</em>
              </h2>
              <p className="hv2-lead">
                Merios places every report next to what Apple Health recorded
                around it: your sleep, your activity, your stress. It shows
                patterns, never causes.
              </p>
            </div>
            <ul className="pth-cards" data-rv="">
              {DEPTH.map(([k, h, p]) => (
                <li key={h} className="pth-card">
                  <p className="pth-card__k">{k}</p>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ul>
            <p className="hv2-days__more">
              <a className="hv2-textlink" href="/apple-watch">
                What Merios reads from your Apple Watch <Arrow width={16} />
              </a>
            </p>
          </div>
        </section>

        {/* 04 · Free and Plus */}
        <section className="hv2-sec" aria-labelledby="bw-plans-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">04 · Free and Plus</p>
            <div className="hv2-headrow">
              <h2 className="hv2-h2" id="bw-plans-title">
                Your first report is free. <em>Plus follows the next ones.</em>
              </h2>
              <p className="hv2-lead">
                Start with the report you have. Add Merios Plus when your next
                blood test lands.
              </p>
            </div>
            <div className="hv2-plans__grid" data-rv="">
              <article className="hv2-plan hv2-plan--free">
                <h3 className="hv2-plan__name">Free</h3>
                <p className="hv2-plan__price">
                  <b>$0</b>
                  <span>for good</span>
                </p>
                <ul>
                  {FREE.map((f) => (
                    <li key={f}>
                      <Check />
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="hv2-plan hv2-plan--free">
                <h3 className="hv2-plan__name">Merios Plus</h3>
                <p className="hv2-plan__price">
                  <b>$44</b>
                  <span>a year</span>
                </p>
                <p className="hv2-plan__note">
                  3-day free trial on the annual plan · monthly and weekly plans too
                </p>
                <ul>
                  {PLUS.map((f) => (
                    <li key={f}>
                      <Check />
                      {f}
                    </li>
                  ))}
                </ul>
                <a className="hv2-textlink" href="/pricing">
                  See pricing <Arrow width={16} />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* 05 · Nothing to buy */}
        <section className="hv2-sec" aria-labelledby="bw-buy-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">05 · Nothing to buy</p>
            <h2 className="hv2-h2" id="bw-buy-title">
              No new blood draw. <em>No extra device.</em>
            </h2>
            <ul className="pth-need" data-rv="">
              <li>
                <h3>A testing membership</h3>
                <p>A plan that sells you the blood draw, then reads it.</p>
              </li>
              <li>
                <h3>An at-home kit</h3>
                <p>A new kit to buy for every new draw.</p>
              </li>
              <li className="is-merios">
                <h3>Merios</h3>
                <p>The report you already have, and your iPhone. First report free.</p>
              </li>
            </ul>
            <p className="pth-fine">
              Merios does not sell tests. Your panel often costs $0 when your
              doctor orders it and insurance covers it.{" "}
              <a href="/compare">See how Merios compares</a>.
            </p>
          </div>
        </section>

        {/* 06 · Privacy */}
        <section className="hv2-sec pth-bridge" aria-labelledby="bw-private-title">
          <div className="hv2-wrap">
            <p className="hv2-eyebrow">06 · Privacy</p>
            <h2 className="hv2-h2" id="bw-private-title">
              Your results stay <em>yours.</em>
            </h2>
            <ul className="pth-privacy" data-rv="">
              <li>
                <b>The file is not kept</b>
                Merios reads the values and does not keep the photo or PDF.
              </li>
              <li>
                <b>Your consent first</b>
                Scanning asks your consent before the document goes to the AI that reads it.
              </li>
              <li>
                <b>Never sold</b>
                Your health data is never sold and never used for advertising.
              </li>
              <li>
                <b>Hosted in Ireland</b>
                Encrypted in transit and at rest. Export or delete everything, at any time.
              </li>
            </ul>
            <p className="pth-links">
              <a className="hv2-textlink" href="/privacy">
                Read the privacy policy <Arrow width={16} />
              </a>
              <a className="hv2-textlink" href="/security">
                See where your data goes <Arrow width={16} />
              </a>
            </p>
          </div>
        </section>

        <PathFaq eyebrow="07 · Questions" questions={FAQ} />

        <PathClose
          title={
            <>
              Your first report, <em>read free.</em>
            </>
          }
          sub="Merios, the preventive health platform for your iPhone. No new blood draw, no extra device."
          cta="Scan your first report free"
          from="bloodwork"
        />
      </main>
      <Footer />
    </>
  );
}
