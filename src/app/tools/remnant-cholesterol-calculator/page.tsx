import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import CtaScreen from "@/components/calculators/tool-page/CtaScreen";
import ToolHero from "@/components/calculators/tool-page/ToolHero";
import ToolFaq from "@/components/calculators/tool-page/ToolFaq";
import ToolRelated from "@/components/calculators/tool-page/ToolRelated";
import RemnantCholesterolCalculator from "@/components/calculators/RemnantCholesterolCalculator";
import { BreadcrumbSchema, FAQPageSchema } from "@/components/StructuredData";
import t from "../tools.module.css";

const TITLE = "Remnant Cholesterol Calculator (mg/dL and mmol/L)";
const NAME = "Remnant Cholesterol Calculator";
const DESCRIPTION =
  "Free remnant cholesterol calculator in mg/dL or mmol/L: total minus HDL minus LDL, with a check for Friedewald LDL and the study behind the 24 mg/dL figure.";
const URL = "https://merios.life/tools/remnant-cholesterol-calculator";
const APP_STORE = "https://apps.apple.com/app/merios/id6760352598?pt=128637372&ct=web-remnant-cholesterol&mt=8";

// Worked examples: total cholesterol − HDL − LDL. mmol/L converted with 38.67.
const EXAMPLES: [string, string, string, string, string][] = [
  ["190 mg/dL", "60 mg/dL", "115 mg/dL", "190 − 60 − 115", "15 mg/dL (0.39 mmol/L)"],
  ["200 mg/dL", "50 mg/dL", "130 mg/dL", "200 − 50 − 130", "20 mg/dL (0.52 mmol/L)"],
  ["220 mg/dL", "40 mg/dL", "140 mg/dL", "220 − 40 − 140", "40 mg/dL (1.03 mmol/L)"],
  ["5.2 mmol/L", "1.3 mmol/L", "3.3 mmol/L", "5.2 − 1.3 − 3.3", "0.6 mmol/L (about 23 mg/dL)"],
];

const FAQ_ITEMS = [
  { q: "How do you calculate remnant cholesterol?", a: "Subtract HDL and LDL cholesterol from total cholesterol, all from the same panel and in the same unit: remnant cholesterol = total cholesterol − HDL − LDL. A total of 200 mg/dL with an HDL of 50 and an LDL of 130 gives 20 mg/dL. In mmol/L, 5.2 − 1.3 − 3.3 gives 0.6 mmol/L. The result is only as good as the LDL you use: if your LDL was calculated with the Friedewald formula, the answer is simply triglycerides divided by 5 (mg/dL) or 2.2 (mmol/L)." },
  { q: "What is a normal remnant cholesterol level?", a: "There is no guideline target or official normal range for remnant cholesterol. The figures you see quoted come from studies. In a 2021 Johns Hopkins analysis of 17,532 US adults (Quispe and colleagues, European Heart Journal), the median was 20 mg/dL, and 24 mg/dL was the level that sat at the same population percentile as an LDL of 130 mg/dL; people at or above it had more heart attacks and strokes over about 18 years, even with a lower LDL. That makes 24 mg/dL a study cutpoint associated with higher risk, not a diagnosis." },
  { q: "What is remnant cholesterol in mmol/L?", a: "Divide mg/dL by 38.67, the conversion factor for cholesterol. The study markers of 16 and 24 mg/dL are about 0.41 and 0.62 mmol/L, and the 20 mg/dL median is about 0.52 mmol/L. Copenhagen studies (Varbo and colleagues) express remnant cholesterol in mmol/L, where 1 mmol/L equals about 39 mg/dL. If your lab reports in mmol/L, the calculator works directly in that unit." },
  { q: "Is remnant cholesterol the same as VLDL cholesterol?", a: "Close, but not identical. Remnant cholesterol is the cholesterol in all triglyceride-rich lipoproteins: VLDL, intermediate-density lipoprotein and, after a meal, chylomicron remnants. The VLDL line on many lab reports is not measured at all: it is triglycerides divided by 5, the same estimate the Friedewald formula uses. In that case the lab's VLDL and the remnant cholesterol you calculate from a Friedewald LDL are the same number." },
  { q: "Why does my remnant cholesterol equal my triglycerides divided by 5?", a: "Because your LDL was almost certainly calculated with the Friedewald formula, LDL = total cholesterol − HDL − triglycerides ÷ 5. Rearranged, total − HDL − LDL is triglycerides ÷ 5 by construction, so the calculation tells you nothing new. A directly measured LDL, or one calculated with the Martin/Hopkins equation (used in the Johns Hopkins study) or the Sampson equation, gives a remnant estimate that is not just a copy of your triglycerides." },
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
    name: NAME,
    alternateName: ["Remnant Cholesterol Calculation", "Remnant-C Calculator", "Remnant Cholesterol Calculator mmol/L", "Remnant Cholesterol Calculator mg/dL"],
    url: URL,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    description: DESCRIPTION,
    isAccessibleForFree: true,
    featureList: [
      "Remnant cholesterol from total cholesterol, HDL and LDL",
      "mg/dL and mmol/L, with the result shown in both units",
      "Friedewald check: flags when the result is triglycerides ÷ 5 by construction",
      "Warning when triglycerides are at or above 400 mg/dL (4.5 mmol/L)",
      "Study markers from Quispe et al. 2021, with no invented guideline target",
      "Runs entirely in the browser, no data sent to a server",
    ],
    citation: [
      "Quispe R et al. Remnant cholesterol predicts cardiovascular disease beyond LDL and ApoB: a primary prevention study. Eur Heart J. 2021. PMID 34293083.",
      "Varbo A et al. Remnant cholesterol as a causal risk factor for ischemic heart disease. J Am Coll Cardiol. 2013;61:427-436. PMID 23265341.",
    ],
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
          slug="remnant-cholesterol-calculator"
          eyebrow="Remnant cholesterol — the cholesterol in triglyceride-rich particles"
          title="Remnant Cholesterol"
          em="Calculator"
          subline="Remnant cholesterol is what is left of your total cholesterol once HDL and LDL are taken out: the cholesterol carried by VLDL and its remnants. It is already hiding in your lipid panel, in mg/dL or mmol/L, but it only means something if you know how your LDL was obtained."
        />

        <div className={t.wrap}>
          <RemnantCholesterolCalculator />
          <section className={t.after}>
            <div className={`editorial-prose ${t.prose}`}>
              <h2>How to calculate remnant cholesterol</h2>
              <p>
                A standard lipid panel splits cholesterol into HDL and LDL, and reports the total. What is left over
                travels in triglyceride-rich lipoproteins: very-low-density lipoprotein (VLDL), intermediate-density
                lipoprotein and, after a meal, chylomicron remnants. That leftover is remnant cholesterol.
              </p>
              <p className={t.formula}>Remnant cholesterol = total cholesterol − HDL cholesterol − LDL cholesterol</p>
              <p>
                Use three values from the same draw, in the same unit. Because it is a subtraction, the unit does not
                change the arithmetic; a result in mmol/L converts to mg/dL by multiplying by 38.67. Put differently,
                remnant cholesterol is your{" "}
                <Link href="/tools/non-hdl-cholesterol-calculator">non-HDL cholesterol</Link> minus LDL: the part of
                the atherogenic cholesterol that LDL does not count.
              </p>

              <h2>Remnant cholesterol calculation: worked examples</h2>
              <div className={t.tableWrap} data-rv="">
                <table className={t.table}>
                  <caption className={`${t.caption} ${t.captionPlain}`}>Remnant cholesterol calculated from total cholesterol, HDL and LDL</caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Total</th>
                      <th scope="col" className={t.colHead}>HDL</th>
                      <th scope="col" className={t.colHead}>LDL</th>
                      <th scope="col" className={t.colHead}>Calculation</th>
                      <th scope="col" className={t.colHead}>Remnant</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EXAMPLES.map(([tc, hdl, ldl, calc, out]) => (
                      <tr key={calc}>
                        <th scope="row" className={t.rowHead}>{tc}</th>
                        <td className={t.cell}>{hdl}</td>
                        <td className={t.cell}>{ldl}</td>
                        <td className={t.cell}>{calc}</td>
                        <td className={t.cellNote}>{out}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2>Which LDL did your lab use?</h2>
              <p>
                This is the question most remnant cholesterol calculators skip, and it decides whether the number means
                anything. Many labs do not measure LDL; they calculate it with the Friedewald formula from 1972, which
                estimates the cholesterol in VLDL as triglycerides divided by 5 (in mg/dL) or by 2.2 (in mmol/L):
              </p>
              <p className={t.formula}>Friedewald LDL = total cholesterol − HDL − triglycerides ÷ 5</p>
              <p>
                Plug that LDL back into the remnant formula and everything cancels: remnant cholesterol becomes exactly
                triglycerides ÷ 5. With triglycerides of 150 mg/dL you will get 30 mg/dL every time, whatever your
                actual remnant particles carry. The calculation is circular, and your triglycerides already told you
                the same thing. Enter your triglycerides in the calculator and it flags this case.
              </p>
              <p>
                The estimate becomes informative when LDL is measured directly, or calculated with an equation that
                does not assume a fixed ratio, such as the Martin/Hopkins method (180 different factors chosen by
                triglyceride and non-HDL level) or the Sampson equation. The Johns Hopkins study behind the
                &ldquo;24 mg/dL&rdquo; figure used Martin/Hopkins LDL. Your report may say &ldquo;LDL, calculated&rdquo;,
                &ldquo;LDL, direct&rdquo; or name the method; if it does not, the lab can tell you. One more limit: the
                Friedewald formula is not valid when triglycerides are 400 mg/dL (4.5 mmol/L) or higher, and remnant
                estimates at that level are unreliable whatever the method.
              </p>

              <h2>What is a normal remnant cholesterol level?</h2>
              <p>
                There is no official normal range, and no major US guideline sets a remnant cholesterol target. The
                2026 ACC/AHA dyslipidemia guideline sets its goals for LDL and non-HDL cholesterol. The numbers you will find online come from research cohorts, and they are best read as
                &ldquo;associated with&rdquo; rather than &ldquo;normal&rdquo; or &ldquo;abnormal&rdquo;.
              </p>
              <div className={t.tableWrap} data-rv="">
                <table className={`${t.table} ${t.tableKey}`}>
                  <caption className={t.captionNote}>
                    Remnant cholesterol figures used in research, not guideline targets. mmol/L converted with 38.67
                    and rounded.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col" className={t.colHead}>Remnant cholesterol</th>
                      <th scope="col" className={t.colHead}>Where the figure comes from</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr data-tone="ok">
                      <th scope="row" className={t.rowHead}>16 mg/dL (0.41 mmol/L)</th>
                      <td className={t.cellNote}>Quispe 2021: the population-percentile match for an LDL of 100 mg/dL.</td>
                    </tr>
                    <tr data-tone="warn">
                      <th scope="row" className={t.rowHead}>20 mg/dL (0.52 mmol/L)</th>
                      <td className={t.cellNote}>Quispe 2021: median in 17,532 US adults without heart disease (middle half 15.5 to 26.6 mg/dL).</td>
                    </tr>
                    <tr data-tone="bad">
                      <th scope="row" className={t.rowHead}>24 mg/dL (0.62 mmol/L)</th>
                      <td className={t.cellNote}>Quispe 2021: the percentile match for an LDL of 130 mg/dL; at or above it, higher rates of heart attack and stroke even with LDL under 130.</td>
                    </tr>
                    <tr data-tone="bad">
                      <th scope="row" className={t.rowHead}>Each 39 mg/dL (1 mmol/L) higher</th>
                      <td className={t.cellNote}>Varbo 2013, Danish cohorts: 2.8-fold risk of ischemic heart disease in genetic analyses, 1.4-fold in observational ones.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                The 24 mg/dL figure that circulates in articles comes from Quispe and colleagues at Johns Hopkins
                (European Heart Journal, 2021). They pooled 17,532 adults from three US cohorts, followed them for a
                median of 18.7 years and calculated remnant cholesterol with Martin/Hopkins LDL. Higher remnant
                cholesterol was associated with more cardiovascular events after accounting for LDL and ApoB. The
                cutpoints of 16 and 24 mg/dL were not chosen for biological reasons: they are simply the remnant
                levels that sat at the same population percentiles as LDL values of 100 and 130 mg/dL. A remnant of
                25 mg/dL is therefore not &ldquo;abnormal&rdquo;; it is higher than average in that population, and
                the study links that to higher risk.
              </p>
              <p>
                The Copenhagen studies by Varbo, Nordestgaard and colleagues used nonfasting samples and found that
                each 1 mmol/L (39 mg/dL) of extra remnant cholesterol was linked to about 2.8 times the risk of
                ischemic heart disease in genetic analyses, which suggests the relationship is causal rather than a
                side effect of other risk factors. A European Atherosclerosis Society consensus statement (Ginsberg and
                colleagues, 2021) reached a similar view of triglyceride-rich lipoproteins and their remnants. None of
                these studies turns a single result into a diagnosis, and none sets a treatment target.
              </p>

              <h2>Reading your result honestly</h2>
              <p>
                Remnant cholesterol is the smallest number on the panel built from the largest ones, so small errors
                add up. Total cholesterol, HDL and LDL each carry a few percent of measurement and day-to-day
                variation, and a subtraction keeps all of it: a shift of 5 to 10 mg/dL between two panels can be
                noise. Triglycerides, and the remnants that carry them, also rise after a meal, so a fasting and a
                nonfasting result are not directly comparable. One reading is a snapshot; the trend across several
                draws, taken under similar conditions, is what carries weight.
              </p>
              <p>
                The calculator also shows remnant cholesterol as a share of total cholesterol, which some people track.
                There is no validated cut-off for that percentage either; it is a way to follow the same number over
                time, not a separate risk score.
              </p>
              <p>
                A higher remnant cholesterol usually travels with higher triglycerides, insulin resistance and excess
                liver fat, which is why{" "}
                <Link href="/blog/how-to-lower-triglycerides">the steps that lower triglycerides</Link> tend to lower
                it too. If your triglycerides sit around{" "}
                <Link href="/blog/triglycerides-180-high">180 mg/dL</Link>, the Friedewald estimate alone would put
                remnant cholesterol at 36 mg/dL.
              </p>

              <h2>Remnant cholesterol, non-HDL and ApoB</h2>
              <p>
                Remnant cholesterol is one slice of non-HDL cholesterol, the slice LDL misses. Non-HDL counts the
                cholesterol in all atherogenic particles together, and ApoB counts the particles themselves, one ApoB
                molecule per particle. If you want a single number that covers remnants without depending on how LDL
                was calculated, non-HDL cholesterol is already on your panel and needs no fasting. ApoB is the more
                direct measure when the cholesterol numbers disagree; the detail is in{" "}
                <Link href="/blog/apob-heart-disease-risk">ApoB and heart disease risk</Link>, and the{" "}
                <Link href="/tools/cholesterol-unit-converter">cholesterol unit converter</Link> handles the rest of
                the panel between mg/dL and mmol/L.
              </p>
              <p>
                Already have your lipid panel? <a href={APP_STORE}>Merios</a> reads it next to your watch data. Merios
                is a preventive health platform that reads your blood test results, 160+ biomarkers, next to Apple
                Health and Apple Watch data and tracks them over time, so remnant cholesterol, triglycerides and LDL sit
                on one line across every panel. It runs on iPhone with iOS 15.1 or later; the Daily is free and the lab
                report scan is part of Merios Plus ($44/year). It is not a medical device.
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
                  One remnant number is a snapshot. <em>Several panels show the trend.</em>
                </p>
                <p className={t.ctaText}>
                  Merios is for people who already have a lipid panel and want to follow remnant cholesterol,
                  triglycerides and LDL over time, next to their Apple Watch data.
                </p>
              </div>
              <div className={t.ctaActions}>
                <a href={APP_STORE} className="btn btn-lime">
                  Get the app
                </a>
                <Link href="/tools/non-hdl-cholesterol-calculator" className="btn btn-ghost-night">
                  Non-HDL cholesterol calculator →
                </Link>
              </div>
              <CtaScreen screen="compare" />
            </div>

            <p className={`${t.reference} ${t.sources}`}>
              Sources: Quispe R, Martin SS, Michos ED et al., <em>Remnant cholesterol predicts cardiovascular disease
              beyond LDL and ApoB: a primary prevention study</em>, European Heart Journal 2021 (PMID 34293083;
              Martin/Hopkins LDL; median 20 mg/dL; cutpoints 12, 16 and 24 mg/dL matched to LDL 70, 100 and 130
              mg/dL). · Varbo A, Benn M, Tybjærg-Hansen A et al., <em>Remnant cholesterol as a causal risk factor for
              ischemic heart disease</em>, J Am Coll Cardiol 2013;61:427-436 (PMID 23265341; 1 mmol/L, 39 mg/dL,
              causal odds ratio 2.8). · Ginsberg HN, Packard CJ, Chapman MJ, Borén J et al., <em>Triglyceride-rich
              lipoproteins and their remnants</em>, European Atherosclerosis Society consensus, Eur Heart J 2021
              (PMID 34472586). · Friedewald WT, Levy RI, Fredrickson DS, <em>Estimation of the concentration of
              low-density lipoprotein cholesterol in plasma, without use of the preparative ultracentrifuge</em>, Clin
              Chem 1972 (VLDL cholesterol as triglycerides ÷ 5; not valid at 400 mg/dL and above). · Educational tool,
              not a diagnosis or medical advice; interpret any result with your clinician.
            </p>
          </section>

          <ToolRelated slug="remnant-cholesterol-calculator" />
        </div>
      </main>
      <Footer />
    </>
  );
}
