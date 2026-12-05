import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import CtaScreen from "@/components/calculators/tool-page/CtaScreen";
import ToolHero from "@/components/calculators/tool-page/ToolHero";
import ToolFaq from "@/components/calculators/tool-page/ToolFaq";
import ToolRelated from "@/components/calculators/tool-page/ToolRelated";
import MagnesiumConverter from "@/components/calculators/MagnesiumConverter";
import { BreadcrumbSchema, FAQPageSchema } from "@/components/StructuredData";
import t from "../tools.module.css";

const TITLE = "Magnesium Conversion: mg/dL to mmol/L and mEq/L";
const DESCRIPTION =
  "Magnesium conversion: 1 mg/dL = 0.4114 mmol/L = 0.823 mEq/L. Convert serum magnesium both ways, with a quick table and where it sits in adult ranges.";
const URL = "https://merios.life/tools/magnesium-unit-converter";
const APP_STORE = "https://apps.apple.com/app/merios/id6760352598?pt=128637372&ct=web-magnesium-unit-converter&mt=8";

// Mg standard atomic weight 24.305 g/mol: 1 mg/dL = 10/24.305 = 0.4114 mmol/L;
// divalent, so 1 mmol/L = 2 mEq/L. Tables below are computed from these, not typed.
const MMOL_PER_MGDL = 10 / 24.305;
const f2 = (v: number) => v.toFixed(2);

const FAQ_ITEMS = [
  { q: "How do you convert magnesium mg/dL to mmol/L?", a: "Multiply by 0.4114 (or divide by 2.431). The factor comes from magnesium's atomic weight, 24.305 g/mol: one mg/dL is 10 mg per liter, and 10 ÷ 24.305 = 0.4114 mmol/L. So 2.0 mg/dL is 0.82 mmol/L, 1.7 mg/dL is 0.70 mmol/L and 2.2 mg/dL is 0.91 mmol/L. To go from mmol/L back to mg/dL, multiply by 2.431: 0.75 mmol/L is 1.82 mg/dL." },
  { q: "What is a normal magnesium level in mmol/L?", a: "The NIH Office of Dietary Supplements gives 0.75 to 0.95 mmol/L as the normal serum range and defines hypomagnesemia as under 0.75 mmol/L. MedlinePlus prints 1.7 to 2.2 mg/dL, which is 0.70 to 0.91 mmol/L, and Mayo Clinic Laboratories lists 1.7 to 2.3 mg/dL (0.70 to 0.95 mmol/L) for adults. Ranges vary by lab, so the range printed next to your result is the one that applies." },
  { q: "Is magnesium mEq/L the same as mmol/L?", a: "No. Magnesium carries two charges (Mg2+), so 1 mmol/L is 2 mEq/L, and an mEq/L value is twice the mmol/L value. 0.82 mmol/L is 1.64 mEq/L. One mEq/L is 1.215 mg/dL. mEq/L values (about 1.4 to 1.9 in adults) look a lot like mg/dL values (about 1.7 to 2.3), so check the unit before you compare a result with a range." },
  { q: "Is magnesium 1.7 mg/dL low?", a: "1.7 mg/dL (0.70 mmol/L, 1.40 mEq/L) is the lower limit of the adult range at MedlinePlus and Mayo Clinic Laboratories, so it is at the bottom of normal there. It is below 0.75 mmol/L (1.82 mg/dL), the line under which the NIH Office of Dietary Supplements defines hypomagnesemia. Because serum holds under 1% of the body's magnesium, a borderline value is read with your symptoms, medications and other results by your clinician." },
  { q: "How do you convert magnesium mEq/L to mg/dL?", a: "Multiply by 1.215. Divide mEq/L by 2 to get mmol/L, then multiply by 2.431 for mg/dL; the two steps together are × 1.215. A magnesium of 1.6 mEq/L is 0.80 mmol/L, or 1.94 mg/dL, and 1.4 mEq/L is 1.70 mg/dL." },
];

// mg/dL -> mmol/L and mEq/L, with the published range edge each value sits on.
const MGDL_ROWS: [number, string][] = [
  [1.0, "Mayo: deficiency symptoms do not typically appear until 1.0 or lower"],
  [1.2, "Below adult lab ranges"],
  [1.4, "Below adult lab ranges"],
  [1.5, "Below adult lab ranges"],
  [1.6, "Below adult lab ranges"],
  [1.7, "Lower limit, MedlinePlus and Mayo (1.7)"],
  [1.8, "Lower limit, Merck Manual (1.8); under the NIH ODS 0.75 mmol/L line"],
  [1.9, "Within all adult ranges listed here"],
  [2.0, "Within all adult ranges listed here"],
  [2.1, "Within all adult ranges listed here"],
  [2.2, "Upper limit, MedlinePlus (2.2)"],
  [2.3, "Upper limit, Mayo adults (2.3)"],
  [2.4, "Above Mayo's range, within Merck Manual's"],
  [2.6, "Upper limit, Merck Manual (2.6)"],
  [3.0, "Above all adult ranges listed here"],
];

// mmol/L -> mg/dL and mEq/L.
const MMOL_ROWS: [number, string][] = [
  [0.4, "Under Mayo's 1.0 mg/dL symptom mark"],
  [0.5, "Below adult lab ranges"],
  [0.6, "Below adult lab ranges"],
  [0.65, "Below adult lab ranges"],
  [0.7, "Lower limit, MedlinePlus (0.70)"],
  [0.75, "Lower limit, NIH ODS (under 0.75 = hypomagnesemia)"],
  [0.8, "Within all adult ranges listed here"],
  [0.85, "Within all adult ranges listed here"],
  [0.9, "Within all adult ranges listed here"],
  [0.95, "Upper limit, NIH ODS (0.95)"],
  [1.0, "Above NIH ODS and Mayo, within Merck Manual (up to 1.07)"],
  [1.1, "Above all adult ranges listed here"],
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
      "Magnesium mg/dL to mmol/L conversion",
      "Magnesium mmol/L to mg/dL conversion",
      "mEq/L and mg/L readouts",
      "Adult reference ranges from MedlinePlus, Mayo Clinic Laboratories and the NIH Office of Dietary Supplements",
      "Reference tables for both directions",
      "Runs entirely in the browser, no data sent to a server",
    ],
    isAccessibleForFree: true,
    citation:
      "Magnesium: 1 mg/dL = 0.4114 mmol/L = 0.823 mEq/L (standard atomic weight 24.305 g/mol; divalent ion).",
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
          slug="magnesium-unit-converter"
          eyebrow="Magnesium — mg/dL, mmol/L, mEq/L and mg/L"
          title="Magnesium conversion:"
          em="mg/dL to mmol/L and mEq/L"
          subline="Multiply mg/dL by 0.4114 for mmol/L, then double it for mEq/L: 2.0 mg/dL is 0.82 mmol/L, or 1.65 mEq/L. The same blood result, three numbers, depending on the lab."
        />

        <div className={t.wrap}>
          <MagnesiumConverter />
          <section className={t.after}>
            <div className={`editorial-prose ${t.prose}`}>
              <h2>The conversion, in one line</h2>
              <p>
                To go from mg/dL to mmol/L, multiply by 0.4114 (or divide by 2.431). To go from mmol/L to mg/dL,
                multiply by 2.431. Both numbers come from magnesium&apos;s atomic weight, 24.305 g/mol: one mg/dL is 10
                mg per liter, and 10 ÷ 24.305 = 0.4114 millimoles per liter.
              </p>
              <p>
                mEq/L adds one exact step. Magnesium circulates as Mg2+, an ion with two charges, so 1 mmol/L is 2
                mEq/L. That makes 1 mEq/L equal to 1.215 mg/dL, and 1 mg/dL equal to 0.823 mEq/L. mg/L is simply
                mg/dL × 10.
              </p>

              <h2>Magnesium mg/dL to mmol/L: the quick table</h2>
              <p>
                Common results from 1.0 to 3.0 mg/dL, with the same level in mmol/L and mEq/L, and the published adult
                range edge each value sits on (MedlinePlus, Mayo Clinic Laboratories test MGS, the NIH Office of
                Dietary Supplements and the Merck Manual). Values are rounded to two decimals.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={`${t.table} ${t.tableRange}`}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Magnesium in mg/dL converted to mmol/L and mEq/L, 1.0 to 3.0 mg/dL</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Magnesium in mg/dL</th>
                      <th scope="col" className={t.colHead}>In mmol/L</th>
                      <th scope="col" className={t.colHead}>In mEq/L</th>
                      <th scope="col" className={t.colHead}>Next to the published ranges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MGDL_ROWS.map(([mg, note]) => (
                      <tr key={mg}>
                        <th scope="row" className={t.rowHead}>{mg.toFixed(1)} mg/dL</th>
                        <td className={t.cell}>{f2(mg * MMOL_PER_MGDL)} mmol/L</td>
                        <td className={t.cell}>{f2(mg * MMOL_PER_MGDL * 2)} mEq/L</td>
                        <td className={t.cellNote}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Magnesium mmol/L to mg/dL: the same table in reverse</h2>
              <p>
                For reports that print magnesium in mmol/L. Multiply by 2.431 for
                mg/dL, the unit most US sources use; double it for mEq/L.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={`${t.table} ${t.tableRange}`}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Magnesium in mmol/L converted to mg/dL and mEq/L, 0.40 to 1.10 mmol/L</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Magnesium in mmol/L</th>
                      <th scope="col" className={t.colHead}>In mg/dL</th>
                      <th scope="col" className={t.colHead}>In mEq/L</th>
                      <th scope="col" className={t.colHead}>Next to the published ranges</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MMOL_ROWS.map(([mmol, note]) => (
                      <tr key={mmol}>
                        <th scope="row" className={t.rowHead}>{f2(mmol)} mmol/L</th>
                        <td className={t.cell}>{f2(mmol / MMOL_PER_MGDL)} mg/dL</td>
                        <td className={t.cell}>{f2(mmol * 2)} mEq/L</td>
                        <td className={t.cellNote}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Normal magnesium ranges, in all three units</h2>
              <p>
                Adult ranges sit close together but are not identical, which is why a value near an edge can be
                &quot;normal&quot; on one report and flagged on another:
              </p>
              <ul>
                <li><strong>MedlinePlus</strong>: 1.7 to 2.2 mg/dL (0.70 to 0.91 mmol/L; 1.40 to 1.81 mEq/L).</li>
                <li><strong>Mayo Clinic Laboratories</strong> (test MGS, over 17 years): 1.7 to 2.3 mg/dL (0.70 to 0.95 mmol/L; 1.40 to 1.89 mEq/L).</li>
                <li><strong>NIH Office of Dietary Supplements</strong>: 0.75 to 0.95 mmol/L (1.82 to 2.31 mg/dL; 1.50 to 1.90 mEq/L), with hypomagnesemia defined as under 0.75 mmol/L.</li>
                <li><strong>Merck Manual</strong> (professional version): 1.8 to 2.6 mg/dL (0.74 to 1.07 mmol/L).</li>
              </ul>
              <p>
                Mayo Clinic Laboratories lists slightly different ranges for children. MedlinePlus notes that normal
                ranges vary slightly between labs, so the range printed on your own report is the one to read your
                result against.
              </p>

              <h2>What a low or high result may mean</h2>
              <p>
                Below the lower limit (about 1.7 mg/dL, 0.70 mmol/L or 1.40 mEq/L), MedlinePlus lists possible causes
                that include alcohol use disorder, chronic diarrhea, uncontrolled diabetes, kidney disease, pancreatitis
                and medicines such as proton pump inhibitors and diuretics. Mayo Clinic Laboratories notes that symptoms
                of magnesium deficiency do not typically appear until levels are 1.0 mg/dL (0.41 mmol/L) or lower.
              </p>
              <p>
                Above the upper limit, MedlinePlus lists loss of kidney function, dehydration, diabetic ketoacidosis,
                adrenal insufficiency and lithium use among the possible causes. A clearly low or high magnesium belongs
                with your clinician, who reads it with your other electrolytes, kidney results and medications.
              </p>
              <p>
                The value on any of these reports also has a limit. According to the NIH Office of Dietary Supplements,
                less than 1% of the body&apos;s magnesium is in blood serum, and serum levels do not accurately reflect
                total body magnesium; the Merck Manual says serum magnesium is not closely related to total body or
                intracellular magnesium. A normal result therefore does not rule out low total stores, while a
                markedly low one may reflect reduced total body magnesium (Merck Manual). The{" "}
                <Link href="/blog/magnesium-deficiency-symptoms-women">guide to magnesium deficiency symptoms</Link>{" "}
                covers what else is looked at.
              </p>

              <h2>Blood-test units, not supplement doses</h2>
              <p>
                This converter is for a lab result: magnesium concentration in serum or plasma. It has nothing to do
                with the milligrams on a supplement bottle. Supplement labels declare the amount of elemental
                magnesium in a dose, not the weight of the whole compound (NIH Office of Dietary Supplements), and that
                amount cannot be turned into a blood level. For forms and doses, see{" "}
                <Link href="/blog/magnesium-types-compared">magnesium types compared</Link>.
              </p>
              <p>
                For the other results on the same panel, the{" "}
                <Link href="/tools/corrected-calcium-calculator">corrected calcium calculator</Link> adjusts calcium for
                albumin, and the <Link href="/tools/mmol-to-mg-dl-converter">mmol/L to mg/dL converter</Link> handles
                glucose and cholesterol. The{" "}
                <Link href="/blog/blood-test-results-normal-range-chart">blood test normal range chart</Link> lists
                magnesium next to the rest of a standard panel.
              </p>
              <p>
                Already have your bloodwork? <a href={APP_STORE}>Merios</a> reads it next to your Apple Watch data and
                tracks it over time, across 160+ biomarkers. Merios is a preventive health platform, not a medical
                device.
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
                  One magnesium line, <em>whatever unit each lab used.</em>
                </p>
                <p className={t.ctaText}>
                  Merios keeps your results over time, so a result in mmol/L from one lab and one in mg/dL from another
                  can be read side by side.
                </p>
              </div>
              <div className={t.ctaActions}>
                <Link href="/early-access?from=magnesium-unit-converter" className="btn btn-lime">
                  Get the app
                </Link>
              </div>
              <CtaScreen screen="compare" />
            </div>

            <p className={`${t.reference} ${t.sources}`}>
              References: MedlinePlus, <em>Magnesium blood test</em>, U.S. National Library of Medicine. · Mayo Clinic
              Laboratories, <em>MGS: Magnesium, Serum</em> (reference values and interpretation). · NIH Office of
              Dietary Supplements, <em>Magnesium: Fact Sheet for Health Professionals</em>. · Merck Manual Professional
              Version, <em>Overview of Disorders of Magnesium Concentration</em>. · Educational tool, not a diagnosis;
              interpret any result with the reference range printed on your own report and with your physician.
            </p>
          </section>

          <ToolRelated slug="magnesium-unit-converter" />
        </div>
      </main>
      <Footer />
    </>
  );
}
