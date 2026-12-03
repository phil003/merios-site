"use client";

import { useState, useMemo } from "react";
import {
  Shell, CalcHead, Eyebrow, CalcTitle, CalcInputs, Fields, Field, Toggle, CalcOutput, ResultPanel,
  ResultBody, Empty, ResultLabel, UnitText, Chip, RangeBar, CalcFoot, Footnote, Cta, round,
  styles as s, type Tone, type Zone,
} from "./_shared";

/**
 * Progesterone unit converter — serum progesterone, ng/mL ↔ nmol/L, with
 * ng/dL and pmol/L readouts.
 *
 * Molar mass: C21H30O2 (PubChem CID 5994, listed as 314.5 g/mol; 314.47 from
 * standard atomic weights), so 1 ng/mL = 1,000 ÷ 314.47 = 3.180 nmol/L and
 * 1 nmol/L = 0.3145 ng/mL. Mayo Clinic Laboratories' SI unit conversion table
 * lists progesterone, serum: ng/mL × 3.18 = nmol/L. Exact: 1 ng/mL = 100 ng/dL,
 * 1 nmol/L = 1,000 pmol/L.
 *
 * Context bands: Mayo Clinic Laboratories test PGSN (Progesterone, Serum),
 * females 18 and older: follicular ≤0.89, luteal 1.8–24, postmenopausal ≤0.20,
 * pregnancy 11–44 / 25–83 / 58–214 ng/mL; "day 21 to 23 serum progesterone
 * concentrations of more than 10 ng/mL indicate normal ovulation".
 * https://www.mayocliniclabs.com/test-catalog/clinical-and-interpretive/8141
 * Men: MedlinePlus "Progesterone blood test", male less than 1 ng/mL.
 * Labs differ; these are not diagnostic cut-offs.
 */
const MOLAR_MASS = 314.47; // g/mol
const NMOL_PER_NGML = 1000 / MOLAR_MASS; // ≈ 3.180

type Unit = "ngml" | "nmol" | "ngdl" | "pmol";
type Context = "fol" | "mid" | "lut" | "post" | "men" | "t1" | "t2" | "t3";

const UNIT_LABEL: Record<Unit, string> = { ngml: "ng/mL", nmol: "nmol/L", ngdl: "ng/dL", pmol: "pmol/L" };
const PLACEHOLDER: Record<Unit, string> = { ngml: "e.g. 12", nmol: "e.g. 38", ngdl: "e.g. 1200", pmol: "e.g. 38000" };

const CONTEXT_LABEL: Record<Context, string> = {
  fol: "Before ovulation",
  mid: "Day-21 test",
  lut: "Luteal phase",
  post: "Postmenopausal",
  men: "Men",
  t1: "1st trimester",
  t2: "2nd trimester",
  t3: "3rd trimester",
};

export default function ProgesteroneConverter() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState<Unit>("ngml");
  const [ctx, setCtx] = useState<Context>("mid");

  const result = useMemo(() => {
    const v = parseFloat(value.replace(",", "."));
    if (!Number.isFinite(v) || v <= 0) return null;
    const ng =
      from === "ngml" ? v : from === "ngdl" ? v / 100 : from === "nmol" ? v / NMOL_PER_NGML : v / 1000 / NMOL_PER_NGML;
    const nmol = ng * NMOL_PER_NGML;
    // Headline: ng/mL entries show nmol/L; every other unit shows ng/mL.
    const main = from === "ngml" ? { out: fmt(nmol), unit: "nmol/L" } : { out: fmt(ng), unit: "ng/mL" };
    return { ...main, ng, nmol, check: checkUnit(from, v, ng), band: bandOf(ng, ctx) };
  }, [value, from, ctx]);

  const scale = SCALE[ctx];

  return (
    <Shell labelledBy="prg-title">
      <CalcHead>
        <Eyebrow>Free interactive tool</Eyebrow>
        <CalcTitle id="prg-title">Progesterone Converter</CalcTitle>
      </CalcHead>

      <CalcInputs>
        <div>
          <Toggle
            legend="Your result is in"
            options={[
              { key: "ngml", label: "ng/mL" },
              { key: "nmol", label: "nmol/L" },
              { key: "ngdl", label: "ng/dL" },
              { key: "pmol", label: "pmol/L" },
            ]}
            value={from}
            onChange={(v) => setFrom(v as Unit)}
          />
        </div>

        <Fields cols="1">
          <Field
            label="Progesterone (serum)"
            unit={UNIT_LABEL[from]}
            placeholder={PLACEHOLDER[from]}
            value={value}
            onChange={setValue}
            inputId="prg-value"
            step={from === "ngdl" || from === "pmol" ? "1" : "0.01"}
          />
        </Fields>

        <div>
          <Toggle
            legend="When was the blood drawn?"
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
              <RangeBar min={0} max={scale.max} value={result.ng} tone={result.band.tone} zones={scale.zones} />
              <p className={s.resultText}>
                That is <strong>{fmt(result.ng)}&nbsp;ng/mL</strong>, <strong>{fmt(result.nmol)}&nbsp;nmol/L</strong>,{" "}
                {Math.round(result.ng * 100).toLocaleString("en-US")}&nbsp;ng/dL or{" "}
                {Math.round(result.nmol * 1000).toLocaleString("en-US")}&nbsp;pmol/L. Multiply ng/mL by 3.18 for nmol/L,
                or nmol/L by 0.3145 for ng/mL.
              </p>
              {result.check && <p className={s.resultText}><strong>Unit check:</strong> {result.check}</p>}
              <p className={s.resultText}>{result.band.description}</p>
            </ResultBody>
          ) : (
            <Empty>
              Enter your progesterone result in the unit on your report. US labs usually print ng/mL; labs in the UK and
              much of Europe usually print nmol/L, so the same level reads about three times higher there. Then
              pick when the blood was drawn: progesterone changes so much across the cycle that the number only means
              something next to the cycle day.
            </Empty>
          )}
        </ResultPanel>
      </CalcOutput>

      <CalcFoot>
        <Footnote>
          Educational tool, not a diagnosis. It converts units of serum progesterone; it does not confirm ovulation,
          pregnancy or a treatment response. Ranges shown are those published by Mayo Clinic Laboratories (women,
          pregnancy) and MedlinePlus (men); your lab&apos;s range may differ. Pregnancy and fertility-treatment results
          are read by your care team. Results are rounded.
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

/* Range bar per context, in ng/mL (presentation only — mirrors bandOf). */
const SCALE: Record<Context, { max: number; zones: Zone[] }> = {
  fol: { max: 3, zones: [{ from: 0, to: 0.89, tone: "ok" }, { from: 0.89, to: 3, tone: "neutral" }] },
  mid: { max: 30, zones: [{ from: 0, to: 10, tone: "warn" }, { from: 10, to: 30, tone: "ok" }] },
  lut: { max: 30, zones: [{ from: 0, to: 1.8, tone: "warn" }, { from: 1.8, to: 24, tone: "ok" }, { from: 24, to: 30, tone: "neutral" }] },
  post: { max: 1, zones: [{ from: 0, to: 0.2, tone: "ok" }, { from: 0.2, to: 1, tone: "warn" }] },
  men: { max: 3, zones: [{ from: 0, to: 1, tone: "ok" }, { from: 1, to: 3, tone: "warn" }] },
  t1: { max: 60, zones: [{ from: 0, to: 11, tone: "neutral" }, { from: 11, to: 44, tone: "ok" }, { from: 44, to: 60, tone: "neutral" }] },
  t2: { max: 100, zones: [{ from: 0, to: 25, tone: "neutral" }, { from: 25, to: 83, tone: "ok" }, { from: 83, to: 100, tone: "neutral" }] },
  t3: { max: 260, zones: [{ from: 0, to: 58, tone: "neutral" }, { from: 58, to: 214, tone: "ok" }, { from: 214, to: 260, tone: "neutral" }] },
};

const nm = (ng: number) => fmt(ng * NMOL_PER_NGML);

/* Flags the two classic slips: ng/dL typed as ng/mL, nmol/L typed as ng/mL. */
function checkUnit(from: Unit, v: number, ng: number): string | null {
  if (from === "ngml" && v > 400) {
    return `${v} ng/mL is far above even the late-pregnancy range Mayo lists. If your report says ng/dL, switch the unit above: ${v} ng/dL is ${fmt(v / 100)} ng/mL.`;
  }
  if (from === "ngdl" && v < 5) {
    return `${v} ng/dL is only ${fmt(ng)} ng/mL. Progesterone is rarely printed in ng/dL; check whether your report says ng/mL.`;
  }
  if (from === "nmol" && v > 1500) {
    return `${v} nmol/L is far above any range listed here. If your report says pmol/L, switch the unit above: ${v} pmol/L is ${fmt(v / 1000)} nmol/L.`;
  }
  return null;
}

function bandOf(ng: number, ctx: Context): { name: string; tone: Tone; description: string } {
  switch (ctx) {
    case "fol":
      return ng <= 0.89
        ? { name: "within the follicular range", tone: "ok", description: `At or below 0.89 ng/mL (${nm(0.89)} nmol/L), the follicular-phase range Mayo Clinic Laboratories lists for adult women. Before ovulation, progesterone is normally low.` }
        : { name: "above the follicular range", tone: "neutral", description: `Above 0.89 ng/mL (${nm(0.89)} nmol/L), the follicular-phase upper limit Mayo Clinic Laboratories lists. The most common reason is timing: once ovulation has happened, progesterone rises, so the cycle day of the draw matters more than the number.` };
    case "mid":
      return ng > 10
        ? { name: "above Mayo's 10 ng/mL mark", tone: "neutral", description: `Above 10 ng/mL (${nm(10)} nmol/L). Mayo Clinic Laboratories notes that day 21 to 23 progesterone above 10 ng/mL typically indicates normal ovulation. This assumes a 28-day cycle; with a longer cycle the test is timed about 7 days before the expected period. Your clinician reads it with your cycle history.` }
        : { name: "at or below Mayo's 10 ng/mL mark", tone: "neutral", description: `At or below 10 ng/mL (${nm(10)} nmol/L). Mayo Clinic Laboratories notes that lower day 21 to 23 values suggest no ovulation that cycle, low luteal progesterone, or a sample taken on the wrong day. A mistimed draw is common when cycles are longer than 28 days, which is why one result is usually rechecked against the date of the next period.` };
    case "lut":
      if (ng < 1.8) return { name: "below the luteal range", tone: "warn", description: `Below 1.8 ng/mL (${nm(1.8)} nmol/L), the lower end of the luteal-phase range Mayo Clinic Laboratories lists (1.8 to 24 ng/mL). Early in the luteal phase or in a cycle without ovulation, progesterone stays low; the cycle day and your clinician's reading decide what it means.` };
      if (ng <= 24) return { name: "within the luteal range", tone: "ok", description: `Within 1.8 to 24 ng/mL (${nm(1.8)} to ${nm(24)} nmol/L), the luteal-phase range Mayo Clinic Laboratories lists for adult women. The range is wide because progesterone climbs after ovulation, peaks about a week later, then falls before the period.` };
      return { name: "above the luteal range", tone: "neutral", description: `Above 24 ng/mL (${nm(24)} nmol/L), the luteal-phase upper limit Mayo Clinic Laboratories lists. MedlinePlus lists pregnancy and ovulation among the reasons for a higher level; progesterone medication also raises it.` };
    case "post":
      return ng <= 0.2
        ? { name: "within the postmenopausal range", tone: "ok", description: `At or below 0.20 ng/mL (${nm(0.2)} nmol/L), the postmenopausal range Mayo Clinic Laboratories lists.` }
        : { name: "above the postmenopausal range", tone: "warn", description: `Above 0.20 ng/mL (${nm(0.2)} nmol/L), the postmenopausal upper limit Mayo Clinic Laboratories lists. Hormone therapy that contains progesterone is a common reason; otherwise it is worth discussing with your clinician.` };
    case "men":
      return ng < 1
        ? { name: "within the range for men", tone: "ok", description: `Below 1 ng/mL (${nm(1)} nmol/L), the range MedlinePlus lists for men.` }
        : { name: "above the range for men", tone: "warn", description: `At or above 1 ng/mL (${nm(1)} nmol/L), the upper limit MedlinePlus lists for men. MedlinePlus lists rare adrenal conditions among the causes of a high level; a result like this is worth discussing with your clinician.` };
    default: {
      const r = ctx === "t1" ? { lo: 11, hi: 44, t: "first" } : ctx === "t2" ? { lo: 25, hi: 83, t: "second" } : { lo: 58, hi: 214, t: "third" };
      const span = `${r.lo} to ${r.hi} ng/mL (${nm(r.lo)} to ${nm(r.hi)} nmol/L)`;
      const where = ng < r.lo ? "below" : ng > r.hi ? "above" : "within";
      return {
        name: `${where} Mayo's ${r.t}-trimester range`, tone: "neutral",
        description: `Mayo Clinic Laboratories lists ${span} for the ${r.t} trimester; MedlinePlus prints a different range, and labs differ. In pregnancy, and during fertility treatment with progesterone support, one value is read by your care team against your dates, your treatment and earlier results, not against a table.`,
      };
    }
  }
}
