import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import CtaScreen from "@/components/calculators/tool-page/CtaScreen";
import ToolHero from "@/components/calculators/tool-page/ToolHero";
import ToolFaq from "@/components/calculators/tool-page/ToolFaq";
import ToolRelated from "@/components/calculators/tool-page/ToolRelated";
import CortisolConverter from "@/components/calculators/CortisolConverter";
import { BreadcrumbSchema, FAQPageSchema } from "@/components/StructuredData";
import t from "../tools.module.css";

const TITLE = "Cortisol Conversion: nmol/L to mcg/dL (µg/dL)";
const NAME = "Cortisol Unit Converter";
const DESCRIPTION =
  "Cortisol conversion both ways: 1 mcg/dL = 27.59 nmol/L, so 18 mcg/dL is 497 nmol/L. Also ng/mL and µg/L, a quick table, and why time of day changes the range.";
const URL = "https://merios.life/tools/cortisol-unit-converter";
const APP_STORE = "https://apps.apple.com/app/merios/id6760352598?pt=128637372&ct=web-cortisol-converter&mt=8";

// Cortisol C21H30O5, 362.46 g/mol: 1 mcg/dL = 10 µg/L ÷ 362.46 = 27.59 nmol/L (MSD Manuals SI calculator: 27.59).
// Mayo Clinic Laboratories and Labcorp SI tables round it to 27.6. Tables are computed, not typed.
const NMOL_PER_MCGDL = 10000 / 362.46;

const FAQ_ITEMS = [
  { q: "How do you convert cortisol from nmol/L to mcg/dL?", a: "Divide by 27.59, or multiply by 0.03625. A cortisol of 50 nmol/L is 1.8 mcg/dL, 276 nmol/L is 10 mcg/dL and 500 nmol/L is 18.1 mcg/dL. To go the other way, multiply mcg/dL by 27.59. The factor comes from cortisol's molar mass, 362.46 g/mol; Mayo Clinic Laboratories and Labcorp print it rounded to 27.6 (Labcorp lists 0.036 for the reverse), so tables can differ in the last digit." },
  { q: "What is 18 mcg/dL of cortisol in nmol/L?", a: "About 497 nmol/L: 18 × 27.59 = 496.6. With the rounded factor of 27.6 that many lab tables use, it is 496.8, which also rounds to 497 nmol/L. 18 mcg/dL is also 180 ng/mL, or 180 µg/L." },
  { q: "Is µg/dL the same as mcg/dL?", a: "Yes. µg and mcg are two ways to write microgram, so 12 µg/dL and 12 mcg/dL are the same cortisol level; some reports also write ug/dL. ng/mL and µg/L are a different pair of equal units, 10 times larger in number: 1 mcg/dL is 10 ng/mL and 10 µg/L." },
  { q: "What is a normal morning cortisol in nmol/L?", a: "Many labs use an 8 a.m. serum interval of about 5 to 25 mcg/dL, which is about 138 to 690 nmol/L. Afternoon and evening values are lower, and labs print a separate interval for them. Ranges vary by lab and assay, so the interval printed next to your result is the one that applies. A single value outside it is not a diagnosis; the clinician who ordered the test interprets it." },
  { q: "Why is my cortisol result different between labs?", a: "Usually for three reasons. First, the time of the draw: cortisol peaks shortly after waking and falls through the day, so a 10 a.m. sample is not comparable with an 8 a.m. one. Second, the assay: immunoassays and mass spectrometry (LC-MS/MS) do not give identical numbers, and some medicines such as prednisone can interfere with immunoassays. Third, rounding: a factor of 27.6 instead of 27.59 changes the nmol/L value slightly. Compare each result with its own lab's interval." },
];

// Common serum values, mcg/dL -> nmol/L with the exact factor and with the rounded 27.6 lab tables use, and ng/mL.
const MCG_VALUES = [1, 3, 5, 10, 15, 18, 20, 25];
const MCG_ROWS: [string, string, string, string][] = MCG_VALUES.map((v) => [
  `${v} mcg/dL`,
  `${(v * NMOL_PER_MCGDL).toFixed(1)} nmol/L`,
  `${(v * 27.6).toFixed(1)} nmol/L`,
  `${v * 10} ng/mL`,
]);

// Reverse, nmol/L -> mcg/dL (÷ 27.59).
const NMOL_VALUES = [50, 100, 138, 200, 300, 400, 500, 690];
const NMOL_ROWS: [string, string][] = NMOL_VALUES.map((v) => [
  `${v} nmol/L`,
  `${(v / NMOL_PER_MCGDL).toFixed(2)} mcg/dL`,
]);

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
  },
};

export default function Page() {
  const webApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${URL}#tool`,
    name: NAME,
    alternateName: ["Cortisol Conversion Calculator", "Cortisol nmol/L to mcg/dL Converter", "Cortisol µg/dL to nmol/L Converter"],
    url: URL,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    description: DESCRIPTION,
    featureList: [
      "Cortisol nmol/L to mcg/dL (µg/dL) conversion",
      "Cortisol mcg/dL to nmol/L conversion",
      "ng/mL and µg/L conversion",
      "Morning versus afternoon context for serum cortisol",
      "Unit check that flags an nmol/L value entered as mcg/dL and the reverse",
      "Runs entirely in the browser, no data sent to a server",
    ],
    isAccessibleForFree: true,
    citation: "Cortisol: 1 mcg/dL = 27.59 nmol/L (molar mass 362.46 g/mol; MSD Manuals SI calculator); Mayo Clinic Laboratories and Labcorp SI conversion tables round to 27.6.",
    inLanguage: "en",
  };
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://merios.life" },
          { name: "Tools", url: "https://merios.life/tools" },
          { name: NAME, url: URL },
        ]}
      />
      <FAQPageSchema questions={FAQ_ITEMS} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApp) }} />

      <main className={t.main}>
        <ToolHero
          slug="cortisol-unit-converter"
          eyebrow="Cortisol — nmol/L, mcg/dL (µg/dL), ng/mL and µg/L"
          title="Cortisol"
          em="Unit Converter"
          subline="Multiply mcg/dL by 27.59 to get nmol/L, so 18 mcg/dL is 497 nmol/L; multiply nmol/L by 0.03625 to go back. Then see why a morning and an afternoon result are not read against the same interval."
        />

        <div className={t.wrap}>
          <CortisolConverter />
          <section className={t.after}>
            <div className={`editorial-prose ${t.prose}`}>
              <h2>The cortisol conversion formula</h2>
              <p className={t.formula}>nmol/L = mcg/dL × 27.59 · mcg/dL = nmol/L × 0.03625 · ng/mL = µg/L = mcg/dL × 10</p>
              <p>
                The factor comes from cortisol&apos;s molar mass, 362.46 g/mol. One mcg/dL is 10 µg per liter, and
                10,000 ÷ 362.46 = 27.59 nanomoles per liter. MSD Manuals&apos; SI calculator uses 27.59 (and 2.759 for
                ng/mL to nmol/L). Mayo Clinic Laboratories&apos; and Labcorp&apos;s SI conversion tables round it to
                27.6, and Labcorp lists 0.036 for the reverse. mcg/dL, µg/dL and ug/dL are the same unit written three
                ways; ng/mL and µg/L are also equal to each other, and 10 times the mcg/dL number.
              </p>
              <p>
                The rounding is small but real: 18 mcg/dL is 496.6 nmol/L with 27.59 and 496.8 nmol/L with 27.6. Both
                round to 497. A gap of a few nmol/L between a converter and a report is a convention, not a different
                result.
              </p>

              <h2>Cortisol conversion table: mcg/dL to nmol/L</h2>
              <p>
                These values cover the morning range most labs report. The third column shows the rounded 27.6 factor
                printed in the Mayo Clinic Laboratories and Labcorp tables.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={t.table}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Serum cortisol in mcg/dL converted to nmol/L and ng/mL, 1 to 25 mcg/dL</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Cortisol in mcg/dL (µg/dL)</th>
                      <th scope="col" className={t.colHead}>nmol/L (× 27.59)</th>
                      <th scope="col" className={t.colHead}>nmol/L (× 27.6)</th>
                      <th scope="col" className={t.colHead}>ng/mL (µg/L)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MCG_ROWS.map(([from, exact, rounded, ngml]) => (
                      <tr key={from}>
                        <th scope="row" className={t.rowHead}>{from}</th>
                        <td className={t.cell}>{exact}</td>
                        <td className={t.cell}>{rounded}</td>
                        <td className={t.cell}>{ngml}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Cortisol nmol/L to mcg/dL: the reverse table</h2>
              <p>
                Labs in the UK, Europe, Canada and Australia usually report cortisol in nmol/L, while most US reports
                and articles use mcg/dL.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={t.table}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Serum cortisol in nmol/L converted to mcg/dL, 50 to 690 nmol/L</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Cortisol in nmol/L</th>
                      <th scope="col" className={t.colHead}>Same level in mcg/dL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NMOL_ROWS.map(([from, to]) => (
                      <tr key={from}>
                        <th scope="row" className={t.rowHead}>{from}</th>
                        <td className={t.cell}>{to}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Morning or afternoon: the interval depends on the clock</h2>
              <p>
                Cortisol follows a daily rhythm. It peaks shortly after waking and falls through the day, so the time of
                the draw is part of the result. An 8 a.m. serum cortisol is commonly about 5 to 25 mcg/dL (about 138 to
                690 nmol/L) in many labs; afternoon and evening values are lower, and labs that report them print a
                separate, lower interval. A 4 p.m. value that would look low against the morning interval can be
                perfectly ordinary for the afternoon. Ranges also vary by lab and assay, so always compare with the
                interval printed on your own report.
              </p>

              <h2>Serum, saliva and urine are different tests</h2>
              <p>
                This converter is set up for serum or plasma cortisol. Saliva and 24-hour urine tests measure cortisol
                too, but with their own units and intervals. A late-night salivary cortisol reported in mcg/dL or ng/dL
                converts with the same molar factor, yet its interval is far lower than a blood value, so a saliva
                number should never be read against a serum range. 24-hour urine free cortisol is reported per day, in
                mcg/24 h; Mayo Clinic Laboratories multiplies it by 2.76 to get nmol/day. Specialized tests such as the
                ACTH stimulation test, the dexamethasone suppression test, late-night salivary cortisol and 24-hour
                urine free cortisol are ordered and interpreted by a clinician, each against its own criteria.
              </p>

              <h2>What can change a cortisol result</h2>
              <p>
                <strong>Time of day.</strong> The biggest one: a draw an hour or two later in the morning can read
                lower.
              </p>
              <p>
                <strong>Acute stress, illness and poor sleep.</strong> Cortisol is part of the stress response, and a
                rough night or an acute illness before the draw can be associated with a higher value. For how sleep
                debt has been linked with evening cortisol, see{" "}
                <Link href="/blog/combine-wearable-data-with-blood-tests">how to combine wearable data with blood tests</Link>.
              </p>
              <p>
                <strong>Oral estrogen, birth control pills and pregnancy.</strong> They raise cortisol-binding globulin,
                the protein that carries cortisol in blood, so total cortisol can read higher without more free hormone.
              </p>
              <p>
                <strong>Glucocorticoid medicines.</strong> Prednisone, hydrocortisone and even some creams or inhalers
                can interfere with a cortisol result. Tell the person ordering the test about every medicine you use.
              </p>
              <p>
                <strong>The assay.</strong> Immunoassays and mass spectrometry do not give identical numbers, which is
                one more reason to compare a result only with the interval from the same lab. For the clinical meaning
                of any cortisol value, ask the clinician who ordered it.
              </p>
              <p>
                Other hormone units work the same way: the{" "}
                <Link href="/tools/dhea-unit-converter">DHEA unit converter</Link> handles DHEA-S, another adrenal
                hormone, and the <Link href="/tools/testosterone-unit-converter">testosterone unit converter</Link>{" "}
                and <Link href="/tools/progesterone-unit-converter">progesterone unit converter</Link> cover the sex
                hormones. To understand why sleep and stress hormones move together, see{" "}
                <Link href="/blog/deep-sleep-how-to-increase">how to increase deep sleep</Link>.
              </p>
              <p>
                Already have your bloodwork? <a href={APP_STORE}>Merios</a> reads it next to your Apple Watch stress and
                recovery data. Merios is a preventive health platform, not a medical device: it tracks 160+ biomarkers
                over time on iPhone with iOS 15.1 or later. Your daily scores are free; scanning a lab report is part of Merios
                Plus ($79/year, 3-day free trial on the annual plan).
              </p>
            </div>

            <div className={t.faq} data-rv="">
              <h2 className={t.faqTitle}>Frequently asked questions</h2>
              <ToolFaq items={FAQ_ITEMS} />
            </div>

            <div className={`night ${t.cta}`} data-nav="dark" data-rv="">
              <div className={t.ctaCopy}>
                <p className={`label ${t.ctaEyebrow}`}>
                  <span aria-hidden className="label-dot" />
                  Track this in Merios
                </p>
                <p className={t.ctaQuote}>
                  One cortisol line, <em>whatever unit each lab used.</em>
                </p>
                <p className={t.ctaText}>
                  Already have your bloodwork? Merios reads it next to your Apple Watch stress and recovery data,
                  keeping cortisol on one scale whether a report used mcg/dL or nmol/L.
                </p>
              </div>
              <div className={t.ctaActions}>
                <Link href="/early-access?from=cortisol-unit-converter" className="btn btn-lime">
                  Get the app
                </Link>
                <Link href="/tools/dhea-unit-converter" className="btn btn-ghost-night">
                  DHEA unit converter →
                </Link>
              </div>
              <CtaScreen screen="compare" />
            </div>

            <p className={`${t.reference} ${t.sources}`}>
              Sources: Mayo Clinic Laboratories, <em>SI Unit Conversion</em> table (Cortisol, S: mcg/dL × 27.6 =
              nmol/L; urine cortisol mcg/24 h × 2.76 = nmol/day). · Labcorp, <em>SI Unit Conversion Table</em>
              (cortisol, blood: µg/dL × 27.6 = nmol/L; reverse × 0.036). · MSD Manuals, <em>SI conversion
              calculator</em> (cortisol: mcg/dL × 27.59, ng/mL × 2.759 = nmol/L). · Cortisol, C21H30O5, molar mass
              362.46 g/mol. · Educational tool, not a diagnosis; interpret any result with the reference interval
              printed on your own report and with your clinician.
            </p>
          </section>

          <ToolRelated slug="cortisol-unit-converter" />
        </div>
      </main>
      <Footer />
    </>
  );
}
