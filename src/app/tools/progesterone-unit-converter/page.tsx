import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import CtaScreen from "@/components/calculators/tool-page/CtaScreen";
import ToolHero from "@/components/calculators/tool-page/ToolHero";
import ToolFaq from "@/components/calculators/tool-page/ToolFaq";
import ToolRelated from "@/components/calculators/tool-page/ToolRelated";
import ProgesteroneConverter from "@/components/calculators/ProgesteroneConverter";
import { BreadcrumbSchema, FAQPageSchema } from "@/components/StructuredData";
import t from "../tools.module.css";

const TITLE = "Progesterone Conversion: ng/mL to nmol/L (×3.18)";
const DESCRIPTION =
  "Progesterone conversion: 1 ng/mL = 3.18 nmol/L. Multiply ng/mL by 3.18 (12 ng/mL = 38.2 nmol/L) or divide nmol/L by 3.18 for ng/mL. Free converter with ranges.";
const URL = "https://merios.life/tools/progesterone-unit-converter";
const APP_STORE = "https://apps.apple.com/app/merios/id6760352598?pt=128637372&ct=web-progesterone-unit-converter&mt=8";

const FAQ_ITEMS = [
  { q: "What is the progesterone conversion factor?", a: "3.18. One ng/mL of progesterone is 3.18 nmol/L, and one nmol/L is 0.3145 ng/mL. The factor comes from progesterone's molar mass, about 314.5 g/mol (C21H30O2), and it is the factor Mayo Clinic Laboratories lists in its SI unit conversion table. ng/dL and pmol/L are exact steps from there: 1 ng/mL is 100 ng/dL, and 1 nmol/L is 1,000 pmol/L." },
  { q: "How do you convert progesterone from nmol/L to ng/mL?", a: "Divide by 3.18, or multiply by 0.3145. A progesterone of 30 nmol/L is 9.43 ng/mL, 40 nmol/L is 12.58 ng/mL and 60 nmol/L is 18.87 ng/mL. This is the step you need when a UK or European result has to be compared with a US source, which almost always quotes ng/mL." },
  { q: "How do you convert progesterone from ng/mL to nmol/L?", a: "Multiply by 3.18. A progesterone of 5 ng/mL is 15.9 nmol/L, 10 ng/mL is 31.8 nmol/L and 20 ng/mL is 63.6 nmol/L. Some reports print ng/dL instead: divide ng/dL by 100 first to get ng/mL, so 1,200 ng/dL is 12 ng/mL, or 38.2 nmol/L." },
  { q: "What progesterone level suggests ovulation?", a: "Mayo Clinic Laboratories notes that a progesterone above 10 ng/mL (31.8 nmol/L) on day 21 to 23 typically indicates normal ovulation, and that lower values can mean no ovulation that cycle, low luteal progesterone, or a sample taken on the wrong day. Labs and clinics use their own cut-offs, often printed on the report; the result is read by your clinician with your cycle dates." },
  { q: "Is 25 nmol/L progesterone good on day 21?", a: "25 nmol/L is 7.86 ng/mL, below the 10 ng/mL (31.8 nmol/L) mark Mayo Clinic Laboratories uses for day 21 to 23. The most common reason a value lands there is timing: day 21 only matches the mid-luteal phase in a 28-day cycle. If your period came more or less than 7 days after the draw, the test caught a different phase, which is why clinicians often repeat it at the right point of the cycle." },
  { q: "Why is my progesterone result in pmol/L?", a: "Some labs and research papers use pmol/L. Divide by 1,000 to get nmol/L, then by 3.18 for ng/mL: 38,000 pmol/L is 38 nmol/L, or 11.95 ng/mL. pmol/L is also common for estradiol, which sits on the same report, so check which line the number belongs to." },
  { q: "Does Merios store these numbers?", a: "No. The converter runs entirely in your browser. Your inputs never leave your device and are not sent to a server." },
];

// ng/mL -> nmol/L (x 1000/314.47 = 3.180) and ng/dL (x 100). Context = the
// published range edges each value sits on (Mayo PGSN, MedlinePlus).
const NGML_ROWS: [string, string, string, string][] = [
  ["0.2 ng/mL", "0.64 nmol/L", "20 ng/dL", "Mayo postmenopausal upper limit (0.20)"],
  ["0.5 ng/mL", "1.59 nmol/L", "50 ng/dL", "Within Mayo's follicular range"],
  ["0.89 ng/mL", "2.83 nmol/L", "89 ng/dL", "Mayo follicular upper limit (0.89)"],
  ["1 ng/mL", "3.18 nmol/L", "100 ng/dL", "MedlinePlus limit for men and before ovulation (under 1)"],
  ["1.8 ng/mL", "5.72 nmol/L", "180 ng/dL", "Mayo luteal lower limit (1.8)"],
  ["3 ng/mL", "9.54 nmol/L", "300 ng/dL", "Within Mayo's luteal range"],
  ["5 ng/mL", "15.9 nmol/L", "500 ng/dL", "MedlinePlus mid-cycle lower limit (5)"],
  ["10 ng/mL", "31.8 nmol/L", "1,000 ng/dL", "Mayo's day 21–23 mark (above 10)"],
  ["15 ng/mL", "47.7 nmol/L", "1,500 ng/dL", "Within Mayo's luteal range"],
  ["20 ng/mL", "63.6 nmol/L", "2,000 ng/dL", "MedlinePlus mid-cycle upper limit (20)"],
  ["24 ng/mL", "76.3 nmol/L", "2,400 ng/dL", "Mayo luteal upper limit (24)"],
  ["44 ng/mL", "140 nmol/L", "4,400 ng/dL", "Mayo 1st-trimester upper limit (11 to 44)"],
  ["83 ng/mL", "264 nmol/L", "8,300 ng/dL", "Mayo 2nd-trimester upper limit (25 to 83)"],
  ["214 ng/mL", "681 nmol/L", "21,400 ng/dL", "Mayo 3rd-trimester upper limit (58 to 214)"],
];

// nmol/L -> ng/mL (divide by 3.180), two decimals.
const NMOL_ROWS: [string, string, string][] = [
  ["1 nmol/L", "0.31 ng/mL", "Within Mayo's follicular range"],
  ["3 nmol/L", "0.94 ng/mL", "Just above Mayo's follicular limit (0.89 ng/mL)"],
  ["5 nmol/L", "1.57 ng/mL", "Below Mayo's luteal range (from 1.8 ng/mL)"],
  ["10 nmol/L", "3.14 ng/mL", "Within Mayo's luteal range"],
  ["15 nmol/L", "4.72 ng/mL", "Within Mayo's luteal range"],
  ["20 nmol/L", "6.29 ng/mL", "Within Mayo's luteal range"],
  ["25 nmol/L", "7.86 ng/mL", "Below Mayo's 10 ng/mL day 21–23 mark"],
  ["30 nmol/L", "9.43 ng/mL", "Just below Mayo's 10 ng/mL mark (31.8 nmol/L)"],
  ["35 nmol/L", "11.01 ng/mL", "Above Mayo's 10 ng/mL mark"],
  ["40 nmol/L", "12.58 ng/mL", "Above Mayo's 10 ng/mL mark"],
  ["50 nmol/L", "15.72 ng/mL", "Above Mayo's 10 ng/mL mark"],
  ["60 nmol/L", "18.87 ng/mL", "Above Mayo's 10 ng/mL mark"],
  ["80 nmol/L", "25.16 ng/mL", "Above Mayo's luteal upper limit (24 ng/mL)"],
  ["100 nmol/L", "31.45 ng/mL", "Within Mayo's 1st- and 2nd-trimester ranges"],
  ["300 nmol/L", "94.34 ng/mL", "Within Mayo's 3rd-trimester range"],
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
      "ng/mL to nmol/L conversion",
      "nmol/L to ng/mL conversion",
      "ng/dL and pmol/L readouts",
      "Cycle-phase, postmenopausal, male and pregnancy reference ranges",
      "Reference tables for both directions",
      "Runs entirely in the browser, no data sent to a server",
    ],
    isAccessibleForFree: true,
    citation:
      "Progesterone: 1 ng/mL = 3.18 nmol/L (C21H30O2, PubChem CID 5994; Mayo Clinic Laboratories SI unit conversion table).",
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
          slug="progesterone-unit-converter"
          eyebrow="Progesterone — ng/mL, nmol/L, ng/dL and pmol/L"
          title="Progesterone conversion:"
          em="ng/mL to nmol/L"
          subline="Conversion factor 3.18: multiply ng/mL by 3.18 to get nmol/L, so 12 ng/mL is 38.2 nmol/L. To go back, divide nmol/L by 3.18. The same result reads about three times higher on a UK or European report."
        />

        <div className={t.wrap}>
          <ProgesteroneConverter />
          <section className={t.after}>
            <div className={`editorial-prose ${t.prose}`}>
              <h2>The conversion, in one line</h2>
              <p>
                To go from ng/mL to nmol/L, multiply by 3.18. To go from nmol/L to ng/mL, divide by 3.18 (or multiply by
                0.3145). The factor is progesterone&apos;s molar mass turned around: one mole weighs about 314.5 grams, so
                one nanogram per milliliter is 1,000 ÷ 314.5 = 3.18 nanomoles per liter. Mayo Clinic Laboratories lists
                the same 3.18 in its SI unit conversion table.
              </p>
              <p>
                Two more steps are exact: 1 ng/mL is 100 ng/dL, and 1 nmol/L is 1,000 pmol/L. Unlike some proteins,
                progesterone is one small, well-defined molecule, so every lab and every converter should agree on 3.18;
                if two numbers disagree by more than rounding, the unit is the thing to check.
              </p>

              <h2>Progesterone ng/mL to nmol/L: the reference table</h2>
              <p>
                The values on this table are the edges of the ranges published by Mayo Clinic Laboratories (test PGSN,
                adult women) and MedlinePlus, so you can see which published range a number sits on. nmol/L is rounded to
                three significant figures.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={`${t.table} ${t.tableRange}`}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Progesterone in ng/mL converted to nmol/L and ng/dL, 0.2 to 214 ng/mL</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Progesterone in ng/mL</th>
                      <th scope="col" className={t.colHead}>Same level in nmol/L</th>
                      <th scope="col" className={t.colHead}>In ng/dL</th>
                      <th scope="col" className={t.colHead}>Published range it marks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NGML_ROWS.map(([from, nmol, ngdl, note]) => (
                      <tr key={from}>
                        <th scope="row" className={t.rowHead}>{from}</th>
                        <td className={t.cell}>{nmol}</td>
                        <td className={t.cell}>{ngdl}</td>
                        <td className={t.cellNote}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Progesterone nmol/L to ng/mL: the same table in reverse</h2>
              <p>
                For results from the UK and Europe, where progesterone is usually printed in nmol/L.
                Divide by 3.18 to get ng/mL, the unit most US sources and calculators use.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={`${t.table} ${t.tableRange}`}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Progesterone in nmol/L converted to ng/mL, 1 to 300 nmol/L</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Progesterone in nmol/L</th>
                      <th scope="col" className={t.colHead}>Same level in ng/mL</th>
                      <th scope="col" className={t.colHead}>Next to the published ranges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {NMOL_ROWS.map(([from, to, note]) => (
                      <tr key={from}>
                        <th scope="row" className={t.rowHead}>{from}</th>
                        <td className={t.cell}>{to}</td>
                        <td className={t.cellNote}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Progesterone ranges, in both units</h2>
              <p>
                Progesterone has an unusually cycle-dependent &quot;normal range&quot;: it is near zero before
                ovulation, rises after it, peaks about a week later and falls again before the period. Mayo Clinic
                Laboratories lists these reference values for adult women (central 90 percent of a healthy population):
              </p>
              <ul>
                <li><strong>Follicular phase</strong> (before ovulation): 0.89 ng/mL or less (2.83 nmol/L or less).</li>
                <li><strong>Ovulation</strong>: 12 ng/mL or less (38.2 nmol/L or less).</li>
                <li><strong>Luteal phase</strong> (after ovulation): 1.8 to 24 ng/mL (5.72 to 76.3 nmol/L).</li>
                <li><strong>Postmenopausal</strong>: 0.20 ng/mL or less (0.64 nmol/L or less).</li>
                <li><strong>Pregnancy</strong>: 11 to 44 ng/mL in the first trimester (35 to 140 nmol/L), 25 to 83 ng/mL in the second (79.5 to 264 nmol/L), 58 to 214 ng/mL in the third (184 to 681 nmol/L).</li>
              </ul>
              <p>
                MedlinePlus prints simpler bands: under 1 ng/mL (3.18 nmol/L) before ovulation, after menopause and in
                men; 5 to 20 ng/mL (15.9 to 63.6 nmol/L) mid-cycle; and pregnancy ranges that differ from Mayo&apos;s. The gap
                between the two sources is the point: ranges vary by lab and method, and the range printed on your own
                report is the one that applies to your result.
              </p>

              <h2>The day-21 test: why the day matters more than the number</h2>
              <p>
                The most common reason to measure progesterone is to check whether ovulation happened. The UK&apos;s
                National Institute for Health and Care Excellence (NICE) fertility guideline describes the test as a
                mid-luteal progesterone, on day 21 of a 28-day cycle, and later in a longer cycle (for example day 28 of a
                35-day cycle). In practice that means about 7 days before the next period is expected, not day 21 of
                every cycle.
              </p>
              <p>
                Mayo Clinic Laboratories notes that a day 21 to 23 progesterone above 10 ng/mL (31.8 nmol/L) typically
                indicates normal ovulation, and that lower values suggest no ovulation that cycle, low luteal
                progesterone, or a sample taken on the wrong day. Clinics and labs set their own cut-offs, and UK
                reports often print theirs in nmol/L next to the result. A low value is usually re-read once the next
                period has started: if it arrived much later than 7 days after the draw, the test simply came too early.
              </p>

              <h2>Why your report says nmol/L, ng/dL or pmol/L</h2>
              <p>
                <strong>nmol/L</strong> is the SI unit, which labs in the UK and much of Europe print, so a
                UK result of 38 nmol/L and a US result of 12 ng/mL describe the same level. <strong>ng/mL</strong> is the
                US conventional unit. <strong>ng/dL</strong> turns up on some reports and in some apps; it is 100 times
                ng/mL, so 1,200 ng/dL is 12 ng/mL. Typing ng/dL as ng/mL is the slip that makes a normal luteal value look
                a hundred times too high. <strong>pmol/L</strong> is 1,000 times nmol/L and appears in some lab systems
                and papers; estradiol is often printed in pmol/L on the same report, so check the line before you
                convert.
              </p>

              <h2>Pregnancy and fertility treatment</h2>
              <p>
                In early pregnancy and during IVF or other treatment with progesterone support, results are read by the
                care team against your dates, your medication (which changes what the blood test shows) and earlier
                results. The converter and the tables above only change the unit; they do not tell you whether a
                pregnancy or a treatment cycle is going well. MedlinePlus lists pregnancy and ovulation among the reasons
                for a higher level, and a range of conditions, including miscarriage and ectopic pregnancy, among the
                reasons for a lower one; any concern during pregnancy belongs with your clinician, not a table.
              </p>
              <p>
                For the other hormones that often come on the same panel, the{" "}
                <Link href="/tools/testosterone-unit-converter">testosterone unit converter</Link> and the{" "}
                <Link href="/tools/dhea-unit-converter">DHEA unit converter</Link> work the same way, and the{" "}
                <Link href="/tools/free-androgen-index-calculator">free androgen index calculator</Link> combines
                testosterone with SHBG.
              </p>
              <p>
                Already have your bloodwork? <a href={APP_STORE}>Merios</a> reads your lab reports next to your Apple
                Health and Apple Watch data, across 160+ biomarkers. Your first lab report is read free; every report
                after it is part of Merios Plus ($44/year); the Daily is free. iPhone, iOS 15.1 or later.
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
                  One hormone line, <em>whatever unit each lab used.</em>
                </p>
                <p className={t.ctaText}>
                  Merios reads the units off each report you upload and keeps every marker on one scale, so a result in
                  nmol/L from one lab and one in ng/mL from another sit on the same line instead of looking three times
                  apart.
                </p>
              </div>
              <div className={t.ctaActions}>
                <Link href="/early-access?from=progesterone-unit-converter" className="btn btn-lime">
                  Get the app
                </Link>
              </div>
              <CtaScreen screen="compare" />
            </div>

            <p className={`${t.reference} ${t.sources}`}>
              References: Mayo Clinic Laboratories, <em>PGSN: Progesterone, Serum</em> (reference values and
              interpretation). · Mayo Clinic Laboratories, <em>SI Unit Conversion</em> table. · MedlinePlus,{" "}
              <em>Progesterone blood test</em>, U.S. National Library of Medicine. · National Institute for Health and
              Care Excellence, <em>Fertility problems: assessment and treatment</em> (NG257), recommendations 1.18.7 and 1.18.8.
              · PubChem, <em>Progesterone, CID 5994</em>. · Educational tool, not a diagnosis; interpret any result with
              the reference range printed on your own report and with your physician.
            </p>
          </section>

          <ToolRelated slug="progesterone-unit-converter" />
        </div>
      </main>
      <Footer />
    </>
  );
}
