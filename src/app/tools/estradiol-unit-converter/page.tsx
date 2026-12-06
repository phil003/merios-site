import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import CtaScreen from "@/components/calculators/tool-page/CtaScreen";
import ToolHero from "@/components/calculators/tool-page/ToolHero";
import ToolFaq from "@/components/calculators/tool-page/ToolFaq";
import ToolRelated from "@/components/calculators/tool-page/ToolRelated";
import EstradiolConverter from "@/components/calculators/EstradiolConverter";
import { BreadcrumbSchema, FAQPageSchema } from "@/components/StructuredData";
import t from "../tools.module.css";

const TITLE = "Estradiol Unit Converter: pg/mL to pmol/L (×3.671)";
const DESCRIPTION =
  "Estradiol converter: 1 pg/mL = 3.671 pmol/L, so 100 pg/mL is 367 pmol/L. Convert E2 both ways, with Mayo Clinic ranges for men and women and assay caveats.";
const URL = "https://merios.life/tools/estradiol-unit-converter";
const APP_STORE = "https://apps.apple.com/app/merios/id6760352598?pt=128637372&ct=web-estradiol-converter&mt=8";

// Estradiol C18H24O2, 272.382 g/mol (NIST): 1 pg/mL = 1000/272.382 = 3.671 pmol/L,
// the factor in Mayo Clinic Laboratories' SI table. Tables are computed, not typed.
const PMOL_PER_PGML = 1000 / 272.382;
const n = (v: number) =>
  v >= 100 ? Math.round(v).toLocaleString("en-US") : v >= 10 ? v.toFixed(1) : v.toFixed(2);

const FAQ_ITEMS = [
  { q: "How do you convert estradiol pg/mL to pmol/L?", a: "Multiply by 3.671. An estradiol of 30 pg/mL is 110 pmol/L, 100 pg/mL is 367 pmol/L and 200 pg/mL is 734 pmol/L. To go the other way, divide pmol/L by 3.671 (or multiply by 0.2724): 500 pmol/L is 136 pg/mL. A quick mental check is that the pmol/L number is a bit under four times the pg/mL number." },
  { q: "What is the estradiol conversion factor?", a: "3.671. It comes from estradiol's molar mass, 272.38 g/mol (C18H24O2): one pg/mL is 1,000 pg per liter, and 1,000 ÷ 272.38 = 3.671 pmol/L. Mayo Clinic Laboratories lists 3.671 in its SI unit conversion table, and Labcorp rounds it to 3.67. You may also see 3.67 or 3.68 in other sources; the difference is rounding, well under 1%." },
  { q: "Is pg/mL the same as ng/L?", a: "Yes. A picogram per milliliter equals a nanogram per liter, because a liter is 1,000 mL and a nanogram is 1,000 pg. So 45 pg/mL and 45 ng/L are the same estradiol level; some European and Australian labs print ng/L. pmol/L is a different unit, a count of molecules rather than a weight, and is about 3.7 times larger." },
  { q: "What is a normal estradiol level?", a: "It depends on sex, cycle phase, menopause and the lab. As one example, Mayo Clinic Laboratories (test EEST, mass spectrometry) lists 10 to 40 pg/mL (37 to 147 pmol/L) for adult men, 15 to 350 pg/mL (55 to 1,285 pmol/L) for premenopausal women, varying widely across the cycle, and under 10 pg/mL (under 37 pmol/L) after menopause. Ranges vary by laboratory and method, so the range printed next to your result is the one that applies." },
  { q: "What is a normal estradiol level for men in pmol/L?", a: "Mayo Clinic Laboratories lists 10 to 40 pg/mL for adult men, which is 37 to 147 pmol/L. Male estradiol sits close to the lower limit of many routine immunoassays, and the Endocrine Society notes that direct assay results in men are often not reliable; a sensitive estradiol test or mass spectrometry (LC-MS/MS) gives a more trustworthy number, especially when estradiol is followed during testosterone therapy. UK and European reports print the result in pmol/L, so a value like 120 pmol/L is about 33 pg/mL." },
];

// pg/mL -> pmol/L, with the Mayo EEST range edge each value sits on.
const PG_ROWS: [number, string][] = [
  [5, "Within Mayo's postmenopausal range (under 10)"],
  [10, "Mayo: lower limit for men; postmenopausal upper limit"],
  [15, "Mayo: lower limit for premenopausal women"],
  [20, "Within Mayo's range for men"],
  [30, "Within Mayo's range for men"],
  [40, "Mayo: upper limit for men"],
  [50, "Mayo: a period usually starts at 50 to 100"],
  [100, "Within Mayo's premenopausal range"],
  [150, "Within Mayo's premenopausal range"],
  [200, "Within Mayo's premenopausal range"],
  [300, "Mayo: pre-ovulation peak typically above 300"],
  [350, "Mayo: upper limit for premenopausal women"],
  [500, "Above Mayo's premenopausal range"],
];

// pmol/L -> pg/mL.
const PMOL_ROWS: [number, string][] = [
  [20, "Under Mayo's postmenopausal limit (10 pg/mL)"],
  [37, "About 10 pg/mL: Mayo's lower limit for men"],
  [55, "About 15 pg/mL: Mayo's premenopausal lower limit"],
  [100, "Within Mayo's range for men"],
  [147, "About 40 pg/mL: Mayo's upper limit for men"],
  [200, "Within Mayo's premenopausal range"],
  [300, "Within Mayo's premenopausal range"],
  [500, "Within Mayo's premenopausal range"],
  [750, "Within Mayo's premenopausal range"],
  [1000, "Within Mayo's premenopausal range"],
  [1285, "About 350 pg/mL: Mayo's premenopausal upper limit"],
  [2000, "Above Mayo's premenopausal range"],
];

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
    name: TITLE,
    url: URL,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    description: DESCRIPTION,
    featureList: [
      "Estradiol pg/mL to pmol/L conversion",
      "Estradiol pmol/L to pg/mL conversion",
      "ng/L readout",
      "Reference ranges for men, premenopausal and postmenopausal women from Mayo Clinic Laboratories",
      "Reference tables for both directions",
      "Runs entirely in the browser, no data sent to a server",
    ],
    isAccessibleForFree: true,
    citation:
      "Estradiol: 1 pg/mL = 3.671 pmol/L (C18H24O2, 272.38 g/mol, NIST Chemistry WebBook; Mayo Clinic Laboratories SI unit conversion table).",
    inLanguage: "en",
  };
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://merios.life" },
          { name: "Tools", url: "https://merios.life/tools" },
          { name: TITLE, url: URL },
        ]}
      />
      <FAQPageSchema questions={FAQ_ITEMS} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApp) }} />

      <main className={t.main}>
        <ToolHero
          slug="estradiol-unit-converter"
          eyebrow="Estradiol (E2) — pg/mL, pmol/L and ng/L"
          title="Estradiol"
          em="Unit Converter"
          subline="Multiply pg/mL by 3.671 to get pmol/L, so 100 pg/mL is 367 pmol/L; divide to go back. Then see where your number sits for men, before or after menopause, and when the test method matters more than the unit."
        />

        <div className={t.wrap}>
          <EstradiolConverter />
          <section className={t.after}>
            <div className={`editorial-prose ${t.prose}`}>
              <h2>The conversion, in one line</h2>
              <p>
                To go from pg/mL to pmol/L, multiply by 3.671. To go from pmol/L to pg/mL, divide by 3.671 (or multiply
                by 0.2724). The factor is estradiol&apos;s molar mass turned around: one mole weighs 272.38 grams, so one
                picogram per milliliter is 1,000 ÷ 272.38 = 3.671 picomoles per liter. Mayo Clinic Laboratories lists
                the same 3.671 in its SI unit conversion table.
              </p>
              <p>
                One step is exact: 1 pg/mL is 1 ng/L, so a report in ng/L needs no conversion at all to compare with a
                US range. Estradiol is one small, well-defined molecule, so the factor itself is not where results
                disagree. When two numbers do not match after conversion, the usual reasons are the unit, the day of the
                cycle, or the test method.
              </p>

              <h2>Estradiol pg/mL to pmol/L: the reference table</h2>
              <p>
                Common results from 5 to 500 pg/mL, with the same level in pmol/L and the Mayo Clinic Laboratories range
                edge (test EEST, adults) each value sits on. pmol/L is rounded.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={`${t.table} ${t.tableRange}`}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Estradiol in pg/mL converted to pmol/L, 5 to 500 pg/mL</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Estradiol in pg/mL (= ng/L)</th>
                      <th scope="col" className={t.colHead}>Same level in pmol/L</th>
                      <th scope="col" className={t.colHead}>Next to the published ranges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PG_ROWS.map(([pg, note]) => (
                      <tr key={pg}>
                        <th scope="row" className={t.rowHead}>{pg} pg/mL</th>
                        <td className={t.cell}>{n(pg * PMOL_PER_PGML)} pmol/L</td>
                        <td className={t.cellNote}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Estradiol pmol/L to pg/mL: the same table in reverse</h2>
              <p>
                For results from the UK, Europe, Canada or Australia, where estradiol (often spelled oestradiol) is
                usually printed in pmol/L. Divide by 3.671 to get pg/mL, the unit most US sources use.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={`${t.table} ${t.tableRange}`}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Estradiol in pmol/L converted to pg/mL, 20 to 2,000 pmol/L</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Estradiol in pmol/L</th>
                      <th scope="col" className={t.colHead}>Same level in pg/mL</th>
                      <th scope="col" className={t.colHead}>Next to the published ranges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PMOL_ROWS.map(([pmol, note]) => (
                      <tr key={pmol}>
                        <th scope="row" className={t.rowHead}>{pmol.toLocaleString("en-US")} pmol/L</th>
                        <td className={t.cell}>{n(pmol / PMOL_PER_PGML)} pg/mL</td>
                        <td className={t.cellNote}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Estradiol ranges, in both units</h2>
              <p>
                There is no single normal estradiol level. As one example, Mayo Clinic Laboratories lists these adult
                reference values for its mass spectrometry test (EEST):
              </p>
              <ul>
                <li><strong>Men</strong>: 10 to 40 pg/mL (37 to 147 pmol/L).</li>
                <li><strong>Premenopausal women</strong>: 15 to 350 pg/mL (55 to 1,285 pmol/L), varying widely across the cycle. Mayo notes levels may be as low as 15 just after a period, typically peak above 300 before ovulation, and a period usually starts when they are around 50 to 100 pg/mL.</li>
                <li><strong>Postmenopausal women</strong>: under 10 pg/mL (under 37 pmol/L).</li>
              </ul>
              <p>
                Mayo lists separate ranges for children by puberty stage. Ranges vary by laboratory and by method, so the
                range printed on your own report is the one to read your result against.
              </p>

              <h2>What your number can and cannot tell you</h2>
              <p>
                In premenopausal women, a single estradiol is mostly a snapshot of the cycle day: Mayo notes it may
                be as low as 15 pg/mL just after a period and typically above 300 pg/mL before ovulation. Mayo Clinic Laboratories notes
                that low estradiol in young women suggests hypogonadism and is read with LH and FSH, and that irregular
                or absent periods with normal or high estradiol may point toward conditions such as PCOS. In men,
                estradiol above the adult male range is one of the results looked at when breast tissue enlargement is
                evaluated, and testosterone therapy tends to raise it. After menopause, estrogen therapy is a common
                reason for an estradiol above 10 pg/mL. None of these is a diagnosis on its own; your clinician
                reads the value with your symptoms, your other hormones and any medication.
              </p>

              <h2>When the test method matters more than the unit</h2>
              <p>
                Converting units is exact; measuring very low estradiol is not. The Endocrine Society&apos;s 2013
                position statement on estradiol measurement notes that most commercial direct immunoassays cannot
                accurately measure estradiol in postmenopausal women (under about 20 pg/mL, or 73 pmol/L), that direct
                assay results in men are not likely to be trustworthy, and that cross-reacting compounds can inflate
                readings in people taking aromatase inhibitors. Mass spectrometry (LC-MS/MS), which Mayo Clinic
                Laboratories uses for EEST, is generally more reliable at these levels.
              </p>
              <p>
                In practice: if you are a man, postmenopausal, or comparing results from two labs, check whether each
                report says immunoassay, &quot;sensitive&quot; or &quot;ultrasensitive&quot; estradiol, or LC-MS/MS. Two
                results from different methods can differ by more than the change you are trying to track. A result
                printed as &quot;less than&quot; a number means it was below what that assay can measure; convert the
                cut-off like any other value (under 18 pmol/L is under 4.9 pg/mL).
              </p>
              <p>
                For the other hormones that often come on the same panel, the{" "}
                <Link href="/tools/progesterone-unit-converter">progesterone unit converter</Link> and the{" "}
                <Link href="/tools/testosterone-unit-converter">testosterone unit converter</Link> work the same way,
                and the <Link href="/tools/free-androgen-index-calculator">free androgen index calculator</Link>{" "}
                combines testosterone with SHBG. For men, the guide to{" "}
                <Link href="/blog/testosterone-levels-by-age">testosterone levels by age</Link> covers the other side of
                the balance.
              </p>
              <p>
                Already have your bloodwork? <a href={APP_STORE}>Merios</a> reads it next to your Apple Watch data.
                Merios is a preventive health platform that reads your blood test results and Apple Health data and
                tracks 160+ biomarkers over time, on iPhone with iOS 15.1 or later, in the App Store in 174 countries.
                It is not a medical device.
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
                  One estradiol line, <em>whatever unit each lab used.</em>
                </p>
                <p className={t.ctaText}>
                  Merios reads the units off each report you upload and keeps every marker on one scale, so a result in
                  pmol/L from one lab and one in pg/mL from another sit on the same line instead of looking almost four
                  times apart.
                </p>
              </div>
              <div className={t.ctaActions}>
                <Link href="/early-access?from=estradiol-unit-converter" className="btn btn-lime">
                  Get the app
                </Link>
              </div>
              <CtaScreen screen="compare" />
            </div>

            <p className={`${t.reference} ${t.sources}`}>
              References: Mayo Clinic Laboratories, <em>EEST: Estradiol, Serum</em> (reference values and
              interpretation). · Mayo Clinic Laboratories, <em>SI Unit Conversion</em> table. · Labcorp,{" "}
              <em>SI Unit Conversion Table</em>. · NIST Chemistry WebBook, <em>Estradiol</em> (C18H24O2, 272.382
              g/mol). · Rosner W, et al. <em>Challenges to the Measurement of Estradiol: An Endocrine Society Position
              Statement</em>. J Clin Endocrinol Metab. 2013;98(4):1376–1387. · Educational tool, not a diagnosis;
              interpret any result with the reference range printed on your own report and with your physician.
            </p>
          </section>

          <ToolRelated slug="estradiol-unit-converter" />
        </div>
      </main>
      <Footer />
    </>
  );
}
