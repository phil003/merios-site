"use client";

import { useState, useMemo } from "react";
import {
  Shell, CalcHead, Eyebrow, CalcTitle, CalcInputs, Fields, Field, Toggle, CalcOutput, ResultPanel,
  ResultBody, Empty, ResultLabel, UnitText, Chip, RangeBar, CalcFoot, Footnote, Cta,
  styles as s, type Tone, type Zone,
} from "./_shared";

/**
 * Magnesium unit converter — serum or plasma magnesium, mg/dL ↔ mmol/L ↔ mEq/L
 * (and mg/L).
 *
 * Standard atomic weight of Mg: 24.305 g/mol, so
 * 1 mg/dL = 10 mg/L ÷ 24.305 = 0.4114 mmol/L and 1 mmol/L = 2.431 mg/dL.
 * Magnesium is divalent (Mg²⁺): 1 mmol/L = 2 mEq/L, so 1 mEq/L = 1.215 mg/dL.
 * Exact: 1 mg/dL = 10 mg/L.
 *
 * Context bands (adults), read 2026-12-05:
 * - MedlinePlus "Magnesium blood test": 1.7 to 2.2 mg/dL (0.70 to 0.91 mmol/L).
 *   https://medlineplus.gov/ency/article/003487.htm
 * - Mayo Clinic Laboratories test MGS (Magnesium, Serum), over 17 years:
 *   1.7–2.3 mg/dL; "Symptoms of magnesium deficiency do not typically appear
 *   until levels are 1.0 mg/dL or lower."
 *   https://www.mayocliniclabs.com/test-catalog/overview/8448/magnesium-serum
 * - NIH Office of Dietary Supplements, Magnesium fact sheet for health
 *   professionals: normal 0.75–0.95 mmol/L; hypomagnesemia = under 0.75 mmol/L.
 *   https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/
 * - Merck Manual Professional: 1.8 to 2.6 mg/dL (0.74 to 1.07 mmol/L).
 * Labs differ; these are reference points, not diagnostic cut-offs.
 */
const MOLAR_MASS = 24.305; // g/mol
const MMOL_PER_MGDL = 10 / MOLAR_MASS; // ≈ 0.4114
const MEQ_PER_MMOL = 2; // divalent

type Unit = "mgdl" | "mmol" | "meq" | "mgl";

const UNIT_LABEL: Record<Unit, string> = { mgdl: "mg/dL", mmol: "mmol/L", meq: "mEq/L", mgl: "mg/L" };
const PLACEHOLDER: Record<Unit, string> = { mgdl: "e.g. 2.0", mmol: "e.g. 0.82", meq: "e.g. 1.65", mgl: "e.g. 20" };

export default function MagnesiumConverter() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState<Unit>("mgdl");

  const result = useMemo(() => {
    const v = parseFloat(value.replace(",", "."));
    if (!Number.isFinite(v) || v <= 0) return null;
    const mgdl =
      from === "mgdl" ? v : from === "mgl" ? v / 10 : from === "mmol" ? v / MMOL_PER_MGDL : v / MEQ_PER_MMOL / MMOL_PER_MGDL;
    const mmol = mgdl * MMOL_PER_MGDL;
    const meq = mmol * MEQ_PER_MMOL;
    // Headline: mg/dL entries show mmol/L; every other unit shows mg/dL.
    const main = from === "mgdl" ? { out: fmt(mmol), unit: "mmol/L" } : { out: fmt(mgdl), unit: "mg/dL" };
    return { ...main, mgdl, mmol, meq, check: checkUnit(from, v), band: bandOf(mgdl) };
  }, [value, from]);

  return (
    <Shell labelledBy="mg-title">
      <CalcHead>
        <Eyebrow>Free interactive tool</Eyebrow>
        <CalcTitle id="mg-title">Magnesium Converter</CalcTitle>
      </CalcHead>

      <CalcInputs>
        <div>
          <Toggle
            legend="Your result is in"
            options={[
              { key: "mgdl", label: "mg/dL" },
              { key: "mmol", label: "mmol/L" },
              { key: "meq", label: "mEq/L" },
              { key: "mgl", label: "mg/L" },
            ]}
            value={from}
            onChange={(v) => setFrom(v as Unit)}
          />
        </div>

        <Fields cols="1">
          <Field
            label="Magnesium (serum or plasma)"
            unit={UNIT_LABEL[from]}
            placeholder={PLACEHOLDER[from]}
            value={value}
            onChange={setValue}
            inputId="mg-value"
            step={from === "mgl" ? "0.1" : "0.01"}
          />
        </Fields>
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
              <RangeBar min={0} max={3.5} value={result.mgdl} tone={result.band.tone} zones={ZONES} />
              <p className={s.resultText}>
                That is <strong>{fmt(result.mgdl)}&nbsp;mg/dL</strong>, <strong>{fmt(result.mmol)}&nbsp;mmol/L</strong>,{" "}
                <strong>{fmt(result.meq)}&nbsp;mEq/L</strong> or {fmt(result.mgdl * 10)}&nbsp;mg/L. Multiply mg/dL by
                0.4114 for mmol/L; double mmol/L for mEq/L, because each magnesium ion carries two charges.
              </p>
              {result.check && <p className={s.resultText}><strong>Unit check:</strong> {result.check}</p>}
              <p className={s.resultText}>{result.band.description}</p>
            </ResultBody>
          ) : (
            <Empty>
              Enter your magnesium result in the unit printed on your report. Magnesium is reported in mg/dL, mmol/L or
              mEq/L depending on the lab and country. The same normal level reads about 2.0 mg/dL, 0.82 mmol/L or
              about 1.65 mEq/L.
            </Empty>
          )}
        </ResultPanel>
      </CalcOutput>

      <CalcFoot>
        <Footnote>
          Educational tool, not a diagnosis. It converts <strong>serum or plasma magnesium</strong> from a blood test;
          it does not apply to red blood cell (RBC) magnesium, urine magnesium or supplement doses. Ranges shown are
          those published by MedlinePlus, Mayo Clinic Laboratories and the NIH Office of Dietary Supplements for
          adults; your lab&apos;s range may differ. Results are rounded.
        </Footnote>
        <Cta />
      </CalcFoot>
    </Shell>
  );
}

function fmt(v: number): string {
  if (v >= 100) return Math.round(v).toLocaleString("en-US");
  if (v >= 10) return v.toFixed(1);
  return v.toFixed(2);
}

const mm = (mgdl: number) => fmt(mgdl * MMOL_PER_MGDL);
const ODS_LOW_MGDL = 0.75 / MMOL_PER_MGDL; // ≈ 1.82 mg/dL

/* Range bar scale in mg/dL (presentation only — mirrors bandOf). */
const ZONES: Zone[] = [
  { from: 0, to: 1.0, tone: "bad" },
  { from: 1.0, to: 1.7, tone: "warn" },
  { from: 1.7, to: ODS_LOW_MGDL, tone: "neutral" },
  { from: ODS_LOW_MGDL, to: 2.3, tone: "ok" },
  { from: 2.3, to: 2.6, tone: "neutral" },
  { from: 2.6, to: 3.5, tone: "warn" },
];

/* Flags the classic slips: mg/L typed as mg/dL, mg/dL typed as mmol/L, and the reverse. */
function checkUnit(from: Unit, v: number): string | null {
  if (from === "mgdl" && v > 8) {
    return `${v} mg/dL would be far above any adult range. If your report says mg/L, switch the unit above: ${v} mg/L is ${fmt(v / 10)} mg/dL.`;
  }
  if (from === "mgl" && v < 8) {
    return `${v} mg/L is only ${fmt(v / 10)} mg/dL. Most reports that use this scale print values around 17 to 23; check whether yours says mg/dL.`;
  }
  if (from === "mmol" && v > 1.5) {
    return `${v} mmol/L would be well above the ranges listed here. Normal values in mmol/L sit under 1; if your report says mg/dL or mEq/L, switch the unit above.`;
  }
  if (from === "mgdl" && v < 1.2) {
    return `If your report says mmol/L, switch the unit above: ${v} mmol/L is ${fmt(v / MMOL_PER_MGDL)} mg/dL. mmol/L values usually sit between 0.7 and 1.`;
  }
  if (from === "meq") {
    return "mEq/L and mg/dL values look alike (about 1.4 to 1.9 versus 1.7 to 2.3), so check the unit printed next to the result before reading the range.";
  }
  return null;
}

function bandOf(mgdl: number): { name: string; tone: Tone; description: string } {
  if (mgdl <= 1.0) return {
    name: "well below adult ranges", tone: "bad",
    description: `At or below 1.0 mg/dL (${mm(1)} mmol/L). Mayo Clinic Laboratories notes that symptoms of magnesium deficiency do not typically appear until levels are 1.0 mg/dL or lower. A result this low is one to discuss with your clinician promptly rather than to act on alone.`,
  };
  if (mgdl < 1.7) return {
    name: "below adult lab ranges", tone: "warn",
    description: `Below 1.7 mg/dL (${mm(1.7)} mmol/L), the lower limit MedlinePlus and Mayo Clinic Laboratories list for adults. MedlinePlus lists causes such as alcohol use disorder, chronic diarrhea, uncontrolled diabetes, kidney disease and medicines including proton pump inhibitors and diuretics. Worth reviewing with your clinician, who reads it with your other electrolytes and medications.`,
  };
  if (mgdl < ODS_LOW_MGDL) return {
    name: "low end of the range", tone: "neutral",
    description: `Within the 1.7 mg/dL lower limit MedlinePlus and Mayo Clinic Laboratories use, but below 0.75 mmol/L (${fmt(ODS_LOW_MGDL)} mg/dL), the level under which the NIH Office of Dietary Supplements defines hypomagnesemia. Sources draw the line in slightly different places, so a value here is read against your own lab's range.`,
  };
  if (mgdl <= 2.2) return {
    name: "within adult ranges", tone: "ok",
    description: `Within the adult ranges published by MedlinePlus (1.7 to 2.2 mg/dL) and the NIH Office of Dietary Supplements (0.75 to 0.95 mmol/L). Serum holds under 1% of the body's magnesium, so a normal value does not by itself rule out low total stores.`,
  };
  if (mgdl <= 2.3) return {
    name: "upper end of the range", tone: "ok",
    description: `Above the 2.2 mg/dL upper limit MedlinePlus prints, but within the 1.7 to 2.3 mg/dL adult range Mayo Clinic Laboratories lists (${mm(2.3)} mmol/L). Ranges vary by lab; use the one on your report.`,
  };
  if (mgdl <= 2.6) return {
    name: "above most lab ranges", tone: "neutral",
    description: `Above the 2.3 mg/dL (${mm(2.3)} mmol/L) upper limit Mayo Clinic Laboratories lists, though within the 1.8 to 2.6 mg/dL range in the Merck Manual. MedlinePlus lists loss of kidney function, dehydration, adrenal insufficiency and lithium use among the possible causes of a higher level; worth mentioning to your clinician.`,
  };
  return {
    name: "above adult ranges", tone: "warn",
    description: `Above 2.6 mg/dL (${mm(2.6)} mmol/L), the top of every adult range listed here. MedlinePlus lists loss of kidney function, dehydration, diabetic ketoacidosis, adrenal insufficiency and lithium use among the possible causes of a high level. This is a result to review with your clinician.`,
  };
}
