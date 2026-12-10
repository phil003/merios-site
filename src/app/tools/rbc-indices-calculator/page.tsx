import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import CtaScreen from "@/components/calculators/tool-page/CtaScreen";
import ToolHero from "@/components/calculators/tool-page/ToolHero";
import ToolFaq from "@/components/calculators/tool-page/ToolFaq";
import ToolRelated from "@/components/calculators/tool-page/ToolRelated";
import RbcIndicesCalculator from "@/components/calculators/RbcIndicesCalculator";
import { BreadcrumbSchema, FAQPageSchema } from "@/components/StructuredData";
import t from "../tools.module.css";

const PAGE_URL = "https://merios.life/tools/rbc-indices-calculator";
const TITLE = "RBC Indices Calculator: MCV, MCH and MCHC";
const NAME = "RBC Indices Calculator";
const DESCRIPTION =
  "Free RBC indices calculator: MCV, MCH and MCHC from hemoglobin, hematocrit and RBC count, in US or SI units, with each formula worked out using your numbers.";

// Sources (fetched 2026-12-10):
// - Reference ranges and what high/low MCV and MCH are associated with: MedlinePlus, "RBC indices",
//   https://medlineplus.gov/ency/article/003648.htm (MCV 79–95 fL; MCH 26–33 pg female, 27–33 pg male;
//   MCHC 32–36 g/dL or 320–360 g/L; "Normal value ranges may vary slightly among different labs").
// - Formulas: Wikipedia, "Red blood cell indices", https://en.wikipedia.org/wiki/Red_blood_cell_indices
// - High MCHC (cold agglutinin above about 37 g/dL, plasma opacification from triglycerides or free
//   hemoglobin, spherocytosis): Wikipedia, "Mean corpuscular hemoglobin concentration",
//   https://en.wikipedia.org/wiki/MCHC
// - Calculated hematocrit = RBC count × MCV on many analyzers: Wikipedia, "Hematocrit",
//   https://en.wikipedia.org/wiki/Hematocrit
// - Mentzer index (MCV ÷ RBC, 13 split): Wikipedia, "Mentzer index", https://en.wikipedia.org/wiki/Mentzer_index;
//   original paper as cited there: Mentzer WC, Lancet 1973;1(7808):882 (not opened directly).

// Worked examples (checked by hand, one decimal). Hb g/dL, Hct %, RBC ×10⁶/µL.
const EXAMPLES: [string, string, string, string, string, string][] = [
  ["14 · 42 · 4.7", "89.4", "29.8", "33.3", "19.0", "All three inside the MedlinePlus ranges"],
  ["10 · 32 · 4.2", "76.2", "23.8", "31.3", "18.1", "Small, hemoglobin-poor cells; Mentzer above 13"],
  ["11.5 · 36 · 5.9", "61.0", "19.5", "31.9", "10.3", "Very small cells, high count; Mentzer under 13"],
  ["12 · 37 · 3.4", "108.8", "35.3", "32.4", "32.0", "Large cells; MCHC in range"],
  ["140 g/L · 0.42 L/L · 4.7", "89.4", "29.8", "333 g/L", "19.0", "Row one in SI units: same indices"],
];

const FAQ_ITEMS = [
  {
    q: "How do you calculate MCV, MCH and MCHC?",
    a: "MCV in femtoliters is hematocrit (%) times 10 divided by the red cell count in millions per microliter. MCH in picograms is hemoglobin (g/dL) times 10 divided by the red cell count. MCHC in g/dL is hemoglobin times 100 divided by hematocrit. With hemoglobin 14 g/dL, hematocrit 42% and RBC 4.7, that gives MCV 89.4 fL, MCH 29.8 pg and MCHC 33.3 g/dL. In SI units, divide hemoglobin in g/L by 10 and multiply hematocrit in L/L by 100 first; an RBC count in ×10¹²/L is the same number as in millions per microliter.",
  },
  {
    q: "Why doesn't my calculated MCV, MCH or MCHC match my lab report?",
    a: "Many automated analyzers measure cell size directly and calculate hematocrit from it (red cell count times MCV), so the printed indices come from unrounded internal values. Recalculating from the rounded numbers on the report usually lands within a few tenths. A larger gap is most often a unit mix-up, such as hemoglobin in g/L entered as g/dL, or numbers taken from two different draws.",
  },
  {
    q: "Why is my MCHC high when my MCV and MCH are normal?",
    a: "MCHC is calculated from hemoglobin and hematocrit, so anything that nudges either value in the tube moves it. Cold agglutinins, very high triglycerides and free hemoglobin from hemolysis are known causes of a falsely raised MCHC, and a value above about 37 g/dL raises the question of a sample effect. When the cells really are denser, hereditary spherocytosis is one association. An isolated, slightly high MCHC is worth mentioning to your clinician, who may repeat the count.",
  },
  {
    q: "Can I calculate MCV without hematocrit?",
    a: "Not from hemoglobin and red cell count alone: MCV needs hematocrit and RBC count. If your report prints MCH and MCHC, though, MCV equals MCH divided by MCHC, times 100, because the hemoglobin cancels out. For an MCH of 29.8 pg and an MCHC of 33.3 g/dL, that gives about 89.5 fL, close to the 89.4 calculated from hematocrit directly; the small difference is rounding.",
  },
  {
    q: "What is the Mentzer index, and can it tell iron deficiency from thalassemia?",
    a: "The Mentzer index is MCV divided by red cell count, described in 1973. When MCV is low, a value under 13 has been associated with thalassemia trait and a value above 13 with iron deficiency, because thalassemia trait tends to produce many small cells. It is a screening ratio with limited accuracy, not a diagnosis; iron studies and, where needed, hemoglobin testing are how the question is settled.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

export default function Page() {
  const webApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${PAGE_URL}#tool`,
    name: NAME,
    alternateName: ["Red Cell Indices Calculator", "MCV MCH MCHC Calculator", "RBC Index Calculator"],
    url: PAGE_URL,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    description: DESCRIPTION,
    isAccessibleForFree: true,
    citation: [
      "MedlinePlus Medical Encyclopedia. RBC indices. https://medlineplus.gov/ency/article/003648.htm",
      "Wikipedia. Mean corpuscular hemoglobin concentration. https://en.wikipedia.org/wiki/Mean_corpuscular_hemoglobin_concentration",
    ],
    inLanguage: "en",
  };
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://merios.life" },
          { name: "Tools", url: "https://merios.life/tools" },
          { name: NAME, url: PAGE_URL },
        ]}
      />
      <FAQPageSchema questions={FAQ_ITEMS} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApp) }} />

      <main className={t.main}>
        <ToolHero
          slug="rbc-indices-calculator"
          eyebrow="Red cell indices — size and hemoglobin per cell"
          title="RBC Indices"
          em="Calculator"
          subline="MCV, MCH and MCHC from the three numbers at the top of your CBC: hemoglobin, hematocrit and red cell count. Enter them in g/dL and % or in g/L and L/L, and see each formula worked out with your own values, placed against the MedlinePlus ranges."
        />

        <div className={t.wrap}>
          <RbcIndicesCalculator />
          <section className={t.after}>
            <div className={`editorial-prose ${t.prose}`}>
              <p>
                <strong>MCV = Hct × 10 ÷ RBC; MCH = Hb × 10 ÷ RBC; MCHC = Hb × 100 ÷ Hct.</strong> Example: hemoglobin
                14 g/dL, hematocrit 42% and RBC 4.7 give an MCV of 89.4 fL, an MCH of 29.8 pg and an MCHC of 33.3 g/dL.
                MedlinePlus lists 79–95 fL, 26–33 pg (27–33 in men) and 32–36 g/dL; the range on your own
                report takes precedence.
              </p>

              <h2>How each index is calculated</h2>
              <p>
                The three indices describe the average red cell, and each is a ratio of two values already on your
                count. <strong>MCV</strong>, the size of the average cell, divides the hematocrit (the share of blood
                volume taken by red cells) by the number of cells; the{" "}
                <Link href="/blog/mcv-blood-test">MCV guide</Link> covers it in depth. <strong>MCH</strong>, the
                hemoglobin carried by the average cell, divides hemoglobin by the cell count (
                <Link href="/blog/mch-blood-test">MCH guide</Link>). <strong>MCHC</strong> divides hemoglobin by
                hematocrit, so it describes how densely packed the hemoglobin is, independent of cell size (
                <Link href="/blog/mchc-blood-test">MCHC guide</Link>).
              </p>
              <p className={t.formula}>MCV (fL) = Hct (%) × 10 ÷ RBC (×10⁶/µL)</p>
              <p className={t.formula}>MCH (pg) = Hb (g/dL) × 10 ÷ RBC (×10⁶/µL)</p>
              <p className={t.formula}>MCHC (g/dL) = Hb (g/dL) × 100 ÷ Hct (%)</p>
              <p>
                On an SI report, hemoglobin in g/L is divided by 10 and hematocrit in L/L is multiplied by 100 before
                using these formulas, and an RBC count in ×10¹²/L is the same number as one in millions per
                microliter. MCHC in g/L is simply ten times the g/dL figure.
              </p>

              <h2>RBC indices calculation: worked examples</h2>
              <div className={t.tableWrap} data-rv="">
                <table className={t.table}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>
                    MCV, MCH, MCHC and Mentzer index from hemoglobin (g/dL), hematocrit (%) and RBC (×10⁶/µL)
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Hb · Hct · RBC</th>
                      <th scope="col" className={t.colHead}>MCV (fL)</th>
                      <th scope="col" className={t.colHead}>MCH (pg)</th>
                      <th scope="col" className={t.colHead}>MCHC (g/dL)</th>
                      <th scope="col" className={t.colHead}>Mentzer</th>
                      <th scope="col" className={t.colHead}>Reading</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXAMPLES.map(([input, mcv, mch, mchc, mentzer, note]) => (
                      <tr key={input}>
                        <th scope="row" className={t.rowHead}>{input}</th>
                        <td className={t.cell}>{mcv}</td>
                        <td className={t.cell}>{mch}</td>
                        <td className={t.cell}>{mchc}</td>
                        <td className={t.cell}>{mentzer}</td>
                        <td className={t.cellNote}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>What low and high results can suggest</h2>
              <p>
                MedlinePlus associates a low MCV with low iron levels, lead poisoning or thalassemia, and a high MCV
                with low folate or vitamin B12, chemotherapy or liver disease; a low MCH is often linked to low iron.
                The indices describe the cells, not whether you are anemic, which is why they are read next to
                hemoglobin and the <Link href="/blog/hematocrit-levels-high-low-meaning">hematocrit</Link>. When the
                pattern points toward iron, ferritin and the{" "}
                <Link href="/tools/transferrin-saturation-calculator">transferrin saturation calculator</Link> are
                the usual next pieces. How MCV and MCH move together is covered in{" "}
                <Link href="/blog/mcv-mch-blood-test-meaning">what MCV and MCH mean</Link>.
              </p>
              <p>
                The Mentzer index, MCV divided by RBC count, is a 1973 screening ratio for a low MCV: under 13 has been
                associated with thalassemia trait and above 13 with iron deficiency. It is shown as a secondary figure
                because its accuracy is limited and it never settles the question on its own.
              </p>

              <h2>When your calculation and your report disagree</h2>
              <p>
                Many analyzers do not work the way the formulas suggest: they measure cell size directly and calculate
                hematocrit as red cell count times MCV, then print every value rounded. Recalculating from those
                rounded numbers usually lands within a few tenths of the printed index, which is not a lab error. A
                gap of several units more often means mixed units or values from two different draws.
              </p>
              <p>
                MCHC is the index most prone to artifacts, because hemoglobin and hematocrit are both in it. Cold
                agglutinins, in which red cells clump as the sample cools, very high triglycerides and free hemoglobin
                in the plasma are known causes of a falsely raised MCHC, and a value above about 37 g/dL raises that
                question before any other. Where the whole{" "}
                <Link href="/blog/cbc-blood-test-results-explained">CBC</Link> is read together, a clinician will
                judge which applies; this page is educational and not a diagnosis.
              </p>
              <p>
                You already have the bloodwork. <a href="https://apps.apple.com/app/merios/id6760352598?pt=128637372&ct=web-rbc-indices-calculator&mt=8">Merios</a>{" "}
                is a preventive health platform that reads your lab reports next to your Apple Health data and tracks
                160+ biomarkers over time, so an MCV that drifts across panels is visible before it leaves the range.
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
                  One blood count is a snapshot. <em>Your indices over time tell the story.</em>
                </p>
                <p className={t.ctaText}>
                  Merios reads your CBC next to your iron panel and Apple Health data, so MCV, MCH and MCHC sit beside
                  ferritin and hemoglobin from every report you add.
                </p>
              </div>
              <div className={t.ctaActions}>
                <Link href="/early-access?from=rbc-indices-calculator" className="btn btn-lime">
                  Get the app
                </Link>
                <Link href="/blog/mcv-mch-blood-test-meaning" className="btn btn-ghost-night">
                  What MCV and MCH mean →
                </Link>
              </div>
              <CtaScreen screen="blood-panel" />
            </div>
          </section>

          <ToolRelated slug="rbc-indices-calculator" />
        </div>
      </main>
      <Footer />
    </>
  );
}
