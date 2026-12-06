"use client";

import { useState, useMemo } from "react";
import {
  Shell, CalcHead, Eyebrow, CalcTitle, CalcInputs, Fields, Field, Toggle, CalcOutput, ResultPanel,
  ResultBody, Empty, ResultLabel, UnitText, Chip, RangeBar, CalcFoot, Footnote, Cta, round,
  styles as s, type Tone, type Zone,
} from "./_shared";

/**
 * Estradiol (E2) unit converter — serum estradiol, pg/mL ↔ pmol/L, with an
 * ng/L readout.
 *
 * Molar mass: C18H24O2, 272.382 g/mol (NIST Chemistry WebBook), so
 * 1 pg/mL = 1,000 ÷ 272.382 = 3.671 pmol/L and 1 pmol/L = 0.2724 pg/mL.
 * Mayo Clinic Laboratories' SI unit conversion table lists estradiol (mass
 * spectrometry, serum): pg/mL × 3.671 = pmol/L; Labcorp's table rounds it to
 * 3.67. Exact: 1 pg/mL = 1 ng/L.
 *
 * Context bands: Mayo Clinic Laboratories test EEST (Estradiol, Serum,
 * LC-MS/MS), adults, read 2026-12-06: males 10–40 pg/mL; premenopausal
 * females 15–350 pg/mL (varies widely across the cycle); postmenopausal
 * females under 10 pg/mL.
 * https://www.mayocliniclabs.com/test-catalog/clinical-and-interpretive/81816
 * Assay caveat: Endocrine Society position statement (Rosner et al., J Clin
 * Endocrinol Metab 2013;98:1376) — most commercial direct assays cannot
 * accurately measure E2 under about 20–30 pg/mL (men, postmenopausal women,
 * children). https://pmc.ncbi.nlm.nih.gov/articles/PMC3615207
 * Labs differ; these are reference points, not diagnostic cut-offs.
 */
const MOLAR_MASS = 272.382; // g/mol
const PMOL_PER_PGML = 1000 / MOLAR_MASS; // ≈ 3.671

type Unit = "pgml" | "pmol" | "ngl";
type Context = "pre" | "post" | "men";

const UNIT_LABEL: Record<Unit, string> = { pgml: "pg/mL", pmol: "pmol/L", ngl: "ng/L" };
const PLACEHOLDER: Record<Unit, string> = { pgml: "e.g. 100", pmol: "e.g. 367", ngl: "e.g. 100" };

const CONTEXT_LABEL: Record<Context, string> = {
  pre: "Premenopausal",
  post: "Postmenopausal",
  men: "Men",
};

export default function EstradiolConverter() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState<Unit>("pgml");
  const [ctx, setCtx] = useState<Context>("pre");

  const result = useMemo(() => {
    const v = parseFloat(value.replace(",", "."));
    if (!Number.isFinite(v) || v <= 0) return null;
    const pg = from === "pmol" ? v / PMOL_PER_PGML : v; // ng/L = pg/mL
    const pmol = pg * PMOL_PER_PGML;
    // Headline: pmol/L entries show pg/mL; every other unit shows pmol/L.
    const main = from === "pmol" ? { out: fmt(pg), unit: "pg/mL" } : { out: fmt(pmol), unit: "pmol/L" };
    return { ...main, pg, pmol, check: checkUnit(from, v, ctx), band: bandOf(pg, ctx) };
  }, [value, from, ctx]);

  const scale = SCALE[ctx];

  return (
    <Shell labelledBy="e2-title">
      <CalcHead>
        <Eyebrow>Free interactive tool</Eyebrow>
        <CalcTitle id="e2-title">Estradiol Converter</CalcTitle>
      </CalcHead>

      <CalcInputs>
        <div>
          <Toggle
            legend="Your result is in"
            options={[
              { key: "pgml", label: "pg/mL" },
              { key: "pmol", label: "pmol/L" },
              { key: "ngl", label: "ng/L" },
            ]}
            value={from}
            onChange={(v) => setFrom(v as Unit)}
          />
        </div>

        <Fields cols="1">
          <Field
            label="Estradiol, E2 (serum)"
            unit={UNIT_LABEL[from]}
            placeholder={PLACEHOLDER[from]}
            value={value}
            onChange={setValue}
            inputId="e2-value"
            step={from === "pmol" ? "1" : "0.1"}
          />
        </Fields>

        <div>
          <Toggle
            legend="Whose result is it?"
            options={(Object.keys(CONTEXT_LABEL) as Context[]).map((k) => ({ key: k, label: CONTEXT_LABEL[k] }))}
            value={ctx}
            onChange={(v) => setCtx(v as Context)}
          />
        </div>
      </CalcInputs>

      <CalcOutput>
        <ResultPanel active={!!result}>
          {result ? (
            <ResultBody>
              <ResultLabel>
                <span>Same result in <UnitText>{result.unit}</UnitText></span> <Chip tone={result.band.tone}>{result.band.name}</Chip>
              </ResultLabel>
              <div className={s.bigNumber}>
                {result.out} <span className={s.unit}>{result.unit}</span>
              </div>
              <RangeBar min={0} max={scale.max} value={result.pg} tone={result.band.tone} zones={scale.zones} />
              <p className={s.resultText}>
                That is <strong>{fmt(result.pg)}&nbsp;pg/mL</strong> (the same number in ng/L) or{" "}
                <strong>{fmt(result.pmol)}&nbsp;pmol/L</strong>. Multiply pg/mL by 3.671 for pmol/L, or pmol/L by
                0.2724 for pg/mL.
              </p>
              {result.check && <p className={s.resultText}><strong>Unit check:</strong> {result.check}</p>}
              <p className={s.resultText}>{result.band.description}</p>
            </ResultBody>
          ) : (
            <Empty>
              Enter your estradiol (E2) result in the unit on your report. US labs usually print pg/mL; labs in the UK,
              Europe and Australia usually print pmol/L, so the same level reads about 3.7 times higher there. Then pick
              whose result it is: estradiol ranges for men, premenopausal and postmenopausal women are very different.
            </Empty>
          )}
        </ResultPanel>
      </CalcOutput>

      <CalcFoot>
        <Footnote>
          Educational tool, not a diagnosis. It converts units of serum estradiol (E2); it does not apply to estrone,
          estriol or total estrogens, and it does not judge a hormone therapy or fertility treatment. Ranges shown are
          those published by Mayo Clinic Laboratories (test EEST, mass spectrometry); your lab&apos;s range and method
          may differ, especially at low levels. Results are rounded.
        </Footnote>
        <Cta />
      </CalcFoot>
    </Shell>
  );
}

function fmt(v: number): string {
  if (v >= 100) return Math.round(v).toLocaleString("en-US");
  if (v >= 10) return String(round(v, 1));
  return String(round(v, 2));
}

/* Range bar per context, in pg/mL (presentation only — mirrors bandOf). */
const SCALE: Record<Context, { max: number; zones: Zone[] }> = {
  pre: { max: 500, zones: [{ from: 0, to: 15, tone: "warn" }, { from: 15, to: 350, tone: "ok" }, { from: 350, to: 500, tone: "neutral" }] },
  post: { max: 60, zones: [{ from: 0, to: 10, tone: "ok" }, { from: 10, to: 60, tone: "neutral" }] },
  men: { max: 80, zones: [{ from: 0, to: 10, tone: "neutral" }, { from: 10, to: 40, tone: "ok" }, { from: 40, to: 80, tone: "warn" }] },
};

const pm = (pg: number) => fmt(pg * PMOL_PER_PGML);

/* Flags the classic slip: a pmol/L value typed as pg/mL, and the reverse. */
function checkUnit(from: Unit, v: number, ctx: Context): string | null {
  if (from !== "pmol" && v > 1500) {
    return `${v} pg/mL is far above the ranges listed here outside of fertility treatment or pregnancy. If your report says pmol/L, switch the unit above: ${v} pmol/L is ${fmt(v / PMOL_PER_PGML)} pg/mL.`;
  }
  if (from !== "pmol" && ctx !== "pre" && v > 100) {
    return `If your report says pmol/L, switch the unit above: ${v} pmol/L is ${fmt(v / PMOL_PER_PGML)} pg/mL, which is a common value on UK and European reports.`;
  }
  if (from === "pmol" && v < 20) {
    return `${v} pmol/L is only ${fmt(v / PMOL_PER_PGML)} pg/mL. If your report says pg/mL, switch the unit above.`;
  }
  return null;
}

const LOW_ASSAY =
  "At levels this low, the test method matters: the Endocrine Society notes that most direct immunoassays cannot measure estradiol accurately below about 20 to 30 pg/mL, so a sensitive assay or mass spectrometry (LC-MS/MS) gives a more reliable number.";

function bandOf(pg: number, ctx: Context): { name: string; tone: Tone; description: string } {
  switch (ctx) {
    case "pre":
      if (pg < 15) return { name: "below Mayo's premenopausal range", tone: "warn", description: `Below 15 pg/mL (${pm(15)} pmol/L), the lower end of the 15 to 350 pg/mL range Mayo Clinic Laboratories lists for premenopausal women. Mayo notes levels may be as low as 15 pg/mL just after a period, and that low estradiol in young women can suggest hypogonadism (low hormone output from the ovaries or the glands that drive them); it is read with LH, FSH and your cycle history by your clinician. ${LOW_ASSAY}` };
      if (pg <= 350) return { name: "within Mayo's premenopausal range", tone: "ok", description: `Within 15 to 350 pg/mL (${pm(15)} to ${pm(350)} pmol/L), the premenopausal range Mayo Clinic Laboratories lists. The range is wide because estradiol moves through the cycle: Mayo notes it may be as low as 15 just after a period, typically peaks above 300 before ovulation, and a period usually starts when it is around 50 to 100 pg/mL. The cycle day of the draw gives the number its meaning.` };
      return { name: "above Mayo's premenopausal range", tone: "neutral", description: `Above 350 pg/mL (${pm(350)} pmol/L), the top of the premenopausal range Mayo Clinic Laboratories lists. A draw near the pre-ovulation peak, pregnancy, fertility treatment and estrogen medication are common reasons for a high value; outside those, it is worth discussing with your clinician.` };
    case "post":
      return pg < 10
        ? { name: "within Mayo's postmenopausal range", tone: "ok", description: `Below 10 pg/mL (${pm(10)} pmol/L), the postmenopausal range Mayo Clinic Laboratories lists. ${LOW_ASSAY}` }
        : { name: "above Mayo's postmenopausal range", tone: "neutral", description: `At or above 10 pg/mL (${pm(10)} pmol/L), the postmenopausal upper limit Mayo Clinic Laboratories lists. Estrogen-based hormone therapy is a common reason; levels on therapy are read by the prescriber against the dose and timing. Without therapy, a value here is worth mentioning to your clinician. ${LOW_ASSAY}` };
    case "men":
      if (pg < 10) return { name: "below Mayo's range for men", tone: "neutral", description: `Below 10 pg/mL (${pm(10)} pmol/L), the lower limit of the 10 to 40 pg/mL range Mayo Clinic Laboratories lists for adult men. Mayo notes that older men in the lowest estradiol quartile have been associated with higher fracture risk; a low value is read with testosterone by your clinician. ${LOW_ASSAY}` };
      if (pg <= 40) return { name: "within Mayo's range for men", tone: "ok", description: `Within 10 to 40 pg/mL (${pm(10)} to ${pm(40)} pmol/L), the range Mayo Clinic Laboratories lists for adult men. ${LOW_ASSAY}` };
      return { name: "above Mayo's range for men", tone: "warn", description: `Above 40 pg/mL (${pm(40)} pmol/L), the upper limit Mayo Clinic Laboratories lists for adult men. Mayo notes that estradiol above the adult male range is one of the things looked at when breast tissue enlargement (gynecomastia) is evaluated; testosterone therapy also raises estradiol. Before reading much into it, check the test method: direct immunoassay results in men are less reliable than mass spectrometry.` };
  }
}
