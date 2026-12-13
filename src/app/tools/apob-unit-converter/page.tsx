import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import CtaScreen from "@/components/calculators/tool-page/CtaScreen";
import ToolHero from "@/components/calculators/tool-page/ToolHero";
import ToolFaq from "@/components/calculators/tool-page/ToolFaq";
import ToolRelated from "@/components/calculators/tool-page/ToolRelated";
import ApobConverter from "@/components/calculators/ApobConverter";
import { BreadcrumbSchema, FAQPageSchema } from "@/components/StructuredData";
import t from "../tools.module.css";

const TITLE = "ApoB Conversion: mg/dL to g/L and nmol/L";
const NAME = "ApoB Unit Converter";
const DESCRIPTION =
  "ApoB conversion both ways: mg/dL × 0.01 = g/L, so 90 mg/dL is 0.90 g/L. Also an nmol/L estimate, a quick table, guideline levels, and why ApoB is not LDL.";
const URL = "https://merios.life/tools/apob-unit-converter";
const APP_STORE = "https://apps.apple.com/app/merios/id6760352598?pt=128637372&ct=web-apob-unit-converter&mt=8";

// Mass units: MSD Manuals SI table, apolipoprotein B mg/dL × 0.01 = g/L. Exact.
// Molar units: estimate only. ApoB-100 is 512,723 Da from its sequence (Law et al., PNAS 1986)
// and about 549,000 Da apparent on SDS gels (Kane et al., PNAS 1980): nmol/L = mg/dL × 1e7 ÷ mass.
const NMOL_HI = 1e7 / 512723; // ≈ 19.5 nmol/L per mg/dL
const NMOL_LO = 1e7 / 549000; // ≈ 18.2 nmol/L per mg/dL

const FAQ_ITEMS = [
  { q: "How do you convert ApoB from g/L to mg/dL?", a: "Multiply by 100. An ApoB of 0.8 g/L is 80 mg/dL, 0.9 g/L is 90 mg/dL and 1.3 g/L is 130 mg/dL. To go from mg/dL to g/L, multiply by 0.01 (or divide by 100). Both are mass units, so the conversion is exact: the MSD Manuals SI conversion table lists apolipoprotein B as mg/dL × 0.01 = g/L. US labs usually report mg/dL; labs in Europe, the UK and Canada usually report g/L." },
  { q: "How do you convert ApoB from mg/dL to nmol/L?", a: "Only approximately: multiply mg/dL by about 18 to 19.5. The result depends on the molecular mass assumed for ApoB-100, about 513 kDa for the protein chain alone and about 549 kDa as measured on gels, so 100 mg/dL is roughly 1,820 to 1,950 nmol/L (1.8 to 1.95 µmol/L). Labs do not report ApoB in nmol/L. If your report shows a value in nmol/L, it is most likely Lp(a), which is a different test, or an LDL particle number (LDL-P) from an NMR panel." },
  { q: "Can you convert ApoB to LDL cholesterol?", a: "No. There is no conversion factor between ApoB and LDL-C, because they measure different things: ApoB counts the atherogenic particles (one ApoB molecule per LDL, VLDL, IDL or Lp(a) particle), while LDL-C measures how much cholesterol the LDL particles carry. The two usually move together, but in some people, often with high triglycerides, diabetes or a low LDL-C, they disagree. If ApoB was not measured, non-HDL cholesterol is the closest stand-in on a standard lipid panel." },
  { q: "What is a normal ApoB level?", a: "Lab reference intervals are broad and vary from lab to lab, but guidelines judge ApoB against your overall cardiovascular risk. The 2026 ACC/AHA dyslipidemia guideline lists an ApoB of 120 mg/dL (1.20 g/L) or more as a risk-enhancing factor and gives optional goals of under 90, 70 and 55 mg/dL (mainly for people with elevated triglycerides or diabetes, once LDL-C and non-HDL-C goals are met) (0.90, 0.70 and 0.55 g/L) as risk rises. The 2019 ESC/EAS guidelines set goals of under 80 mg/dL at high risk and under 65 mg/dL at very high risk. Which number applies to you is a question for your clinician." },
  { q: "Why do labs report ApoB in different units?", a: "Convention. Most US labs keep the conventional mass unit, mg/dL, while labs that follow the International System of Units (SI), common in Europe, the UK, Canada and Australia, report mass per liter, g/L. The level is the same: 1 g/L is exactly 100 mg/dL. ApoB is not usually given in molar units such as nmol/L, because its molecular mass is large and not exactly fixed." },
];

// Common values, mg/dL -> g/L, mg/L and the approximate nmol/L range.
const MGDL_VALUES = [40, 55, 60, 65, 70, 80, 90, 100, 120, 130, 150];
const MGDL_ROWS: [string, string, string, string][] = MGDL_VALUES.map((v) => [
  `${v} mg/dL`,
  `${(v / 100).toFixed(2)} g/L`,
  `${(v * 10).toLocaleString("en-US")} mg/L`,
  `≈ ${roundTo10(v * NMOL_LO)}–${roundTo10(v * NMOL_HI)} nmol/L`,
]);

// Reverse, g/L -> mg/dL (× 100).
const GL_VALUES = [0.5, 0.55, 0.65, 0.7, 0.8, 0.9, 1.0, 1.2, 1.3, 1.5];
const GL_ROWS: [string, string][] = GL_VALUES.map((v) => [`${v.toFixed(2)} g/L`, `${Math.round(v * 100)} mg/dL`]);

function roundTo10(v: number): string {
  return (Math.round(v / 10) * 10).toLocaleString("en-US");
}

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
    alternateName: ["ApoB Conversion Calculator", "Apolipoprotein B Unit Converter", "ApoB g/L to mg/dL Converter"],
    url: URL,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    description: DESCRIPTION,
    featureList: [
      "ApoB g/L to mg/dL conversion",
      "ApoB mg/dL to g/L and mg/L conversion",
      "Approximate ApoB nmol/L and µmol/L range, with the molecular mass caveat",
      "2026 ACC/AHA guideline levels in mg/dL and g/L",
      "Unit check that flags a g/L value entered as mg/dL, and an nmol/L value that is likely Lp(a)",
      "Runs entirely in the browser, no data sent to a server",
    ],
    isAccessibleForFree: true,
    citation: "Apolipoprotein B: mg/dL × 0.01 = g/L (MSD Manuals SI conversion table). ApoB-100 molecular mass 512,723 Da from sequence (Law et al., PNAS 1986) and about 549,000 Da apparent (Kane et al., PNAS 1980). 2026 ACC/AHA Guideline on the Management of Dyslipidemia.",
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
          slug="apob-unit-converter"
          eyebrow="ApoB — g/L, mg/dL, mg/L and an nmol/L estimate"
          title="ApoB"
          em="Unit Converter"
          subline="Multiply g/L by 100 to get mg/dL, so 0.9 g/L is 90 mg/dL; multiply mg/dL by 0.01 to go back. Then see why nmol/L is only an estimate for ApoB, and why no factor turns ApoB into LDL cholesterol."
        />

        <div className={t.wrap}>
          <ApobConverter />
          <section className={t.after}>
            <div className={`editorial-prose ${t.prose}`}>
              <h2>The ApoB conversion formula</h2>
              <p className={t.formula}>g/L = mg/dL × 0.01 · mg/dL = g/L × 100 · mg/L = mg/dL × 10</p>
              <p>
                ApoB (apolipoprotein B) is reported as a mass per volume, so changing units is just moving the decimal
                point. A deciliter is a tenth of a liter and a gram is 1,000 milligrams, which makes 1 g/L exactly 100
                mg/dL. The MSD Manuals SI conversion table lists it the same way: apolipoprotein B mg/dL × 0.01 = g/L.
                There is no rounding and no molecule-specific factor, unlike cholesterol (× 0.02586 to mmol/L), which
                is why ApoB is the one lipid marker where the conversion cannot go wrong, as long as the unit is read
                correctly.
              </p>
              <p>
                US labs usually print ApoB in mg/dL. Labs in Europe, the UK and Canada usually
                print g/L, so the same level looks 100 times smaller: 90 mg/dL in Boston is 0.90 g/L in London.
              </p>

              <h2>ApoB conversion table: mg/dL to g/L</h2>
              <p>
                Common values, including the levels guidelines use. The last column is an estimate only (see the next
                section).
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={t.table}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>ApoB in mg/dL converted to g/L, mg/L and an approximate nmol/L range, 40 to 150 mg/dL</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>ApoB in mg/dL</th>
                      <th scope="col" className={t.colHead}>g/L (× 0.01)</th>
                      <th scope="col" className={t.colHead}>mg/L (× 10)</th>
                      <th scope="col" className={t.colHead}>nmol/L (estimate)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MGDL_ROWS.map(([from, gl, mgl, nmol]) => (
                      <tr key={from}>
                        <th scope="row" className={t.rowHead}>{from}</th>
                        <td className={t.cell}>{gl}</td>
                        <td className={t.cell}>{mgl}</td>
                        <td className={t.cell}>{nmol}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>ApoB g/L to mg/dL: the reverse table</h2>
              <p>For a European, UK or Canadian report, multiply by 100.</p>
              <div className={t.tableWrap} data-rv="">
                <table className={t.table}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>ApoB in g/L converted to mg/dL, 0.50 to 1.50 g/L</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>ApoB in g/L</th>
                      <th scope="col" className={t.colHead}>Same level in mg/dL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GL_ROWS.map(([from, to]) => (
                      <tr key={from}>
                        <th scope="row" className={t.rowHead}>{from}</th>
                        <td className={t.cell}>{to}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>ApoB in nmol/L: why it is only an estimate</h2>
              <p>
                Converting a mass into moles needs the molecular mass, and ApoB-100 does not have a single agreed one.
                Its 4,536-amino-acid chain weighs 512,723 daltons by calculation; measured on gels, the protein runs at
                about 549,000, closer to its weight with the sugar chains attached. Dividing by one or the other gives
                1 mg/dL ≈ 18.2 to 19.5 nmol/L, so 100 mg/dL is roughly 1,820 to 1,950 nmol/L, or 1.8 to 1.95 µmol/L.
                Because each atherogenic particle carries exactly one ApoB, that figure is an estimate of the number of
                particles, which is why researchers sometimes use it, but labs report ApoB in mg/dL or g/L.
              </p>
              <p>
                So if your report shows a number in nmol/L, check the line name. nmol/L is the usual unit of{" "}
                <strong>Lp(a)</strong>, a different test: Lp(a) particles carry ApoB too, but the test measures
                only that one particle type, so it cannot be read as an ApoB result; the <Link href="/tools/lpa-unit-converter">Lp(a) unit converter</Link> explains why even Lp(a)
                mg/dL and nmol/L do not convert cleanly. Advanced panels that use NMR also print an{" "}
                <strong>LDL particle number (LDL-P)</strong> in nmol/L. LDL-P counts LDL particles only, by a different
                method, so it cannot be turned into an ApoB result either.
              </p>

              <h2>What guidelines say about ApoB levels</h2>
              <p>
                The <strong>2026 ACC/AHA Guideline on the Management of Dyslipidemia</strong>, which replaced the 2018
                cholesterol guideline in March 2026, lists an ApoB of 120 mg/dL (1.20 g/L) or more as a risk-enhancing
                factor; the 2018 guideline used 130 mg/dL (1.30 g/L). It suggests measuring ApoB once LDL-C and
                non-HDL-C goals are met, especially with high triglycerides or diabetes, and gives optional ApoB goals of
                under 90 mg/dL (0.90 g/L), 70 mg/dL (0.70 g/L) and 55 mg/dL (0.55 g/L) as overall risk rises, mainly for
                people with elevated triglycerides or diabetes once LDL-C and non-HDL-C goals are met. The 2019 ESC/EAS dyslipidaemia guidelines set ApoB goals of under 80 mg/dL
                (0.80 g/L) at high risk and under 65 mg/dL (0.65 g/L) at very high risk. A higher ApoB is associated with higher cardiovascular
                risk, but the goal that applies depends on your overall risk, and no single number is a diagnosis. For
                what sits between these lines, see <Link href="/blog/apob-90-borderline">whether an ApoB of 90 mg/dL is
                borderline</Link>, and for the bigger picture,{" "}
                <Link href="/blog/apob-heart-disease-risk">why ApoB tracks heart risk better than LDL</Link>.
              </p>

              <h2>There is no ApoB to LDL conversion</h2>
              <p>
                It is one of the most searched ApoB questions, and the honest answer is that no factor exists. ApoB is a
                particle count: one molecule sits on every LDL, VLDL, IDL and Lp(a) particle. LDL-C is the mass of
                cholesterol carried inside LDL particles. When particles are small and cholesterol-poor, often with high
                triglycerides, insulin resistance or diabetes, ApoB can be high while LDL-C looks fine, and the reverse
                happens too. That discordance is the reason ApoB is measured at all. If you only have a standard panel,
                non-HDL cholesterol is the closest stand-in, and the{" "}
                <Link href="/tools/non-hdl-cholesterol-calculator">non-HDL cholesterol calculator</Link> works it out
                from total cholesterol and HDL. To switch LDL, HDL or triglycerides between mg/dL and mmol/L, use the{" "}
                <Link href="/tools/cholesterol-unit-converter">cholesterol unit converter</Link>.
              </p>

              <h2>The ApoB/ApoA1 ratio needs matching units</h2>
              <p>
                Some reports, especially in Europe, add apolipoprotein A1 and print an ApoB/ApoA1 ratio. The ratio has
                no unit, so it is the same whether both values are in g/L or both in mg/dL: 0.90 g/L ÷ 1.50 g/L and 90
                mg/dL ÷ 150 mg/dL both give 0.60. The mistake to avoid is dividing a g/L value by an mg/dL one. ApoA1
                converts with the same factor as ApoB (mg/dL × 0.01 = g/L).
              </p>

              <h2>Comparing ApoB results over time</h2>
              <p>
                ApoB changes much less after a meal than triglycerides do. When
                you compare two results, convert them to the same unit first, and keep in mind that different assays can
                differ by a few mg/dL; a small change between labs is not necessarily a real change. A trend over
                several tests says more than any single value.
              </p>
              <p>
                Already have your bloodwork? <a href={APP_STORE}>Merios</a> reads the lab report and tracks ApoB over
                time on one scale, whatever unit each lab used, next to your Apple Health and Apple Watch data. Merios
                is a preventive health platform, not a medical device: it follows 160+ biomarkers on iPhone with iOS
                15.1 or later.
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
                  One ApoB line, <em>whatever unit each lab used.</em>
                </p>
                <p className={t.ctaText}>
                  Already have your bloodwork? Merios reads it next to your Apple Watch data, keeping ApoB on one scale
                  whether a report used mg/dL or g/L.
                </p>
              </div>
              <div className={t.ctaActions}>
                <Link href="/early-access?from=apob-unit-converter" className="btn btn-lime">
                  Get the app
                </Link>
                <Link href="/tools/lpa-unit-converter" className="btn btn-ghost-night">
                  Lp(a) unit converter →
                </Link>
              </div>
              <CtaScreen screen="compare" />
            </div>

            <p className={`${t.reference} ${t.sources}`}>
              Sources: MSD Manuals, <em>SI conversion calculator</em> (apolipoprotein B: mg/dL × 0.01 = g/L). · Law SW
              et al., <em>Human liver apolipoprotein B-100 cDNA: complete nucleic acid and derived amino acid
              sequence</em>, PNAS 1986 (4,536 amino acids, calculated mass 512,723). · Kane JP et al.,{" "}
              <em>Heterogeneity of apolipoprotein B: isolation of a new species from human chylomicrons</em>, PNAS
              1980 (B-100 apparent mass about 549,000). · Blumenthal RS, Morris PB et al., <em>2026 ACC/AHA Guideline
              on the Management of Dyslipidemia</em>, JACC and Circulation, 2026 (ApoB 120 mg/dL or more as a
              risk-enhancing factor; optional ApoB goals under 90, 70 and 55 mg/dL). · Grundy SM et al., <em>2018
              AHA/ACC Guideline on the Management of Blood Cholesterol</em> (ApoB 130 mg/dL or more as a
              risk-enhancing factor). · Mach F et al., <em>2019 ESC/EAS Guidelines for the management of
              dyslipidaemias</em> (ApoB goals under 80 and 65 mg/dL at high and very high risk). · Educational tool,
              not a diagnosis or medical advice; interpret any result with your clinician.
            </p>
          </section>

          <ToolRelated slug="apob-unit-converter" />
        </div>
      </main>
      <Footer />
    </>
  );
}
