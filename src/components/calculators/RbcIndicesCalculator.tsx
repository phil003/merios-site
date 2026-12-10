"use client";

import { useState, useMemo } from "react";
import {
  Shell, CalcHead, Eyebrow, CalcTitle, CalcInputs, Fields, Field, Toggle, CalcOutput, ResultPanel,
  ResultBody, Empty, ResultLabel, Chip, RangeBar, Refs, RefRow, CalcFoot, Footnote, Cta, round,
  styles as s, type Tone, type Zone,
} from "./_shared";

/**
 * RBC indices calculator: MCV, MCH and MCHC from hemoglobin, hematocrit and RBC count.
 *
 *   MCV  (fL)   = Hct (%) × 10 ÷ RBC (×10⁶/µL)
 *   MCH  (pg)   = Hb (g/dL) × 10 ÷ RBC (×10⁶/µL)
 *   MCHC (g/dL) = Hb (g/dL) × 100 ÷ Hct (%)
 *   Mentzer index = MCV ÷ RBC (screening ratio only; Wikipedia "Mentzer index", citing Mentzer, Lancet 1973)
 *
 * Units: Hb in g/dL (US) or g/L (SI, ÷ 10); Hct in % (US) or L/L (SI, × 100). RBC count in
 * ×10⁶/µL and ×10¹²/L is the same number, so it needs no conversion.
 *
 * Reference ranges (MedlinePlus, "RBC indices", https://medlineplus.gov/ency/article/003648.htm,
 * fetched 2026-12-10): MCV 79–95 fL; MCH 26–33 pg (female), 27–33 pg (male); MCHC 32–36 g/dL
 * (320–360 g/L). "Normal value ranges may vary slightly among different labs."
 * Formulas: Wikipedia "Red blood cell indices" (MCV = (Hct/100)/RBC, MCH = Hb/RBC, MCHC = Hb/(Hct/100)),
 * rewritten here in the conventional units printed on a US report.
 * MCHC above about 37 g/dL and cold agglutinins, plasma opacification (triglycerides, free hemoglobin):
 * Wikipedia "Mean corpuscular hemoglobin concentration". Calculated Hct = RBC × MCV on many
 * analyzers: Wikipedia "Hematocrit".
 *
 * Every input is optional on its own: two of the three values already give one index
 * (Hct + RBC → MCV, Hb + RBC → MCH, Hb + Hct → MCHC).
 */

type Unit = "us" | "si";

// Plausibility limits in US units, only to catch a value typed in the other unit.
const HB_LIMITS = [2, 25] as const; // g/dL
const HCT_LIMITS = [5, 75] as const; // %
const RBC_LIMITS = [0.5, 9] as const; // ×10⁶/µL

function parse(v: string): number | null {
  if (v.trim() === "") return null;
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function inside(v: number, [lo, hi]: readonly [number, number]) {
  return v >= lo && v <= hi;
}

export default function RbcIndicesCalculator() {
  const [unit, setUnit] = useState<Unit>("us");
  const [hb, setHb] = useState("");
  const [hct, setHct] = useState("");
  const [rbc, setRbc] = useState("");

  const si = unit === "si";

  const r = useMemo(() => {
    const hbRaw = parse(hb);
    const hctRaw = parse(hct);
    const rbcRaw = parse(rbc);
    const hbGdl = hbRaw === null ? null : si ? hbRaw / 10 : hbRaw;
    const hctPct = hctRaw === null ? null : si ? hctRaw * 100 : hctRaw;

    const hbBad = hbGdl !== null && !inside(hbGdl, HB_LIMITS);
    const hctBad = hctPct !== null && !inside(hctPct, HCT_LIMITS);
    const rbcBad = rbcRaw !== null && !inside(rbcRaw, RBC_LIMITS);

    const okHb = hbGdl !== null && !hbBad ? hbGdl : null;
    const okHct = hctPct !== null && !hctBad ? hctPct : null;
    const okRbc = rbcRaw !== null && !rbcBad ? rbcRaw : null;

    const mcv = okHct !== null && okRbc !== null ? (okHct * 10) / okRbc : null;
    const mch = okHb !== null && okRbc !== null ? (okHb * 10) / okRbc : null;
    const mchc = okHb !== null && okHct !== null ? (okHb * 100) / okHct : null;
    const mentzer = mcv !== null && okRbc !== null ? mcv / okRbc : null;

    return {
      hbBad, hctBad, rbcBad,
      hbRaw, hctRaw, rbcRaw,
      mcv: mcv === null ? null : round(mcv, 1),
      mch: mch === null ? null : round(mch, 1),
      mchc: mchc === null ? null : round(mchc, 1),
      mentzer: mentzer === null ? null : round(mentzer, 1),
      any: mcv !== null || mch !== null || mchc !== null,
    };
  }, [hb, hct, rbc, si]);

  const hbUnit = si ? "g/L" : "g/dL";
  const hctUnit = si ? "L/L" : "%";
  const rbcUnit = si ? "×10¹²/L" : "×10⁶/µL";

  // The user's numbers as typed, for the worked formulas.
  const hbShown = r.hbRaw === null ? "" : `${r.hbRaw} ${hbUnit}`;
  const hctShown = r.hctRaw === null ? "" : si ? `${r.hctRaw} L/L` : `${r.hctRaw}%`;
  const rbcShown = r.rbcRaw === null ? "" : String(r.rbcRaw);
  // The same values in the US units the formulas use.
  const hbGdlShown = r.hbRaw === null ? 0 : si ? r.hbRaw / 10 : r.hbRaw;
  const hctPctShown = r.hctRaw === null ? 0 : si ? r.hctRaw * 100 : r.hctRaw;

  const mcvB = r.mcv === null ? null : bandMcv(r.mcv);
  const mchB = r.mch === null ? null : bandMch(r.mch);
  const mchcB = r.mchc === null ? null : bandMchc(r.mchc);

  return (
    <Shell labelledBy="rbc-title">
      <CalcHead>
        <Eyebrow>Free interactive tool</Eyebrow>
        <CalcTitle id="rbc-title">MCV, MCH and MCHC from hemoglobin, hematocrit and RBC count</CalcTitle>
      </CalcHead>

      <CalcInputs>
        <div>
          <Toggle
            legend="Units on your report"
            options={[
              { key: "us", label: "g/dL and % (US)" },
              { key: "si", label: "g/L and L/L (SI)" },
            ]}
            value={unit}
            onChange={(v) => { setUnit(v as Unit); setHb(""); setHct(""); setRbc(""); }}
          />
        </div>

        <Fields cols="1">
          <Field
            label="Hemoglobin (Hb)"
            unit={hbUnit}
            placeholder={si ? "e.g. 140" : "e.g. 14"}
            value={hb}
            onChange={setHb}
            inputId="rbc-hb"
            step={si ? "1" : "0.1"}
            invalid={r.hbBad}
            describedBy="rbc-hb-msg"
          />
          <Field
            label="Hematocrit (Hct)"
            unit={hctUnit}
            placeholder={si ? "e.g. 0.42" : "e.g. 42"}
            value={hct}
            onChange={setHct}
            inputId="rbc-hct"
            step={si ? "0.01" : "0.1"}
            invalid={r.hctBad}
            describedBy="rbc-hct-msg"
          />
          <Field
            label="Red blood cell count (RBC)"
            unit={rbcUnit}
            placeholder="e.g. 4.7"
            value={rbc}
            onChange={setRbc}
            inputId="rbc-count"
            step="0.01"
            invalid={r.rbcBad}
            describedBy="rbc-count-msg"
          />
        </Fields>
        {r.hbBad && (
          <p id="rbc-hb-msg" className={s.resultNote}>
            {si
              ? "That hemoglobin is outside 20 to 250 g/L. If your report prints g/dL (a number like 14), switch the units toggle."
              : "That hemoglobin is outside 2 to 25 g/dL. If your report prints g/L (a number like 140), switch the units toggle."}
          </p>
        )}
        {r.hctBad && (
          <p id="rbc-hct-msg" className={s.resultNote}>
            {si
              ? "That hematocrit is outside 0.05 to 0.75 L/L. If your report prints a percentage (a number like 42), switch the units toggle."
              : "That hematocrit is outside 5 to 75%. If your report prints L/L (a number like 0.42), switch the units toggle."}
          </p>
        )}
        {r.rbcBad && (
          <p id="rbc-count-msg" className={s.resultNote}>
            Enter the red cell count as millions per microliter (the same number as ×10¹²/L), usually between 3.5 and
            6. A count printed as 4,700,000 per µL is 4.7.
          </p>
        )}
      </CalcInputs>

      <CalcOutput>
        <ResultPanel active={r.any}>
          {r.any ? (
            <ResultBody>
              <ResultLabel>
                <span>Your red cell indices</span>
              </ResultLabel>

              {r.mcv !== null && mcvB && (
                <IndexBlock
                  name="MCV · mean cell volume"
                  value={r.mcv}
                  unit="fL"
                  band={mcvB}
                  min={60}
                  max={120}
                  zones={MCV_ZONES}
                  formula={`${si ? `${hctShown} → ` : ""}${fmt(hctPctShown)} × 10 ÷ ${rbcShown} = ${r.mcv} fL`}
                />
              )}
              {r.mch !== null && mchB && (
                <IndexBlock
                  name="MCH · mean cell hemoglobin"
                  value={r.mch}
                  unit="pg"
                  band={mchB}
                  min={18}
                  max={40}
                  zones={MCH_ZONES}
                  formula={`${si ? `${hbShown} → ` : ""}${fmt(hbGdlShown)} × 10 ÷ ${rbcShown} = ${r.mch} pg`}
                />
              )}
              {r.mchc !== null && mchcB && (
                <IndexBlock
                  name="MCHC · mean cell hemoglobin concentration"
                  value={r.mchc}
                  unit="g/dL"
                  extra={`${round(r.mchc * 10, 0)} g/L`}
                  band={mchcB}
                  min={26}
                  max={40}
                  zones={MCHC_ZONES}
                  formula={`${fmt(hbGdlShown)} × 100 ÷ ${fmt(hctPctShown)} = ${r.mchc} g/dL`}
                />
              )}

              {r.mentzer !== null && (
                <p className={s.resultNote}>
                  <strong>Mentzer index (screening ratio only): {r.mentzer}</strong>, MCV ÷ RBC = {r.mcv} ÷ {rbcShown}.
                  This 1973 rule of thumb is read only when MCV is low: under 13 has been associated with thalassemia
                  trait and above 13 with iron deficiency. Its accuracy is limited and it is not a diagnosis; iron
                  studies and, where needed, hemoglobin testing answer the question.
                </p>
              )}

              <p className={s.resultText}>{pattern(mcvB?.key, mchB?.key, mchcB?.key)}</p>

              {(r.mcv === null || r.mch === null || r.mchc === null) && (
                <p className={s.resultNote}>
                  Add the missing value to see all three indices. MCV needs hematocrit and RBC count, MCH needs
                  hemoglobin and RBC count, MCHC needs hemoglobin and hematocrit.
                </p>
              )}
            </ResultBody>
          ) : (
            <Empty>
              Enter hemoglobin, hematocrit and red cell count from the red cell section of your CBC. Any two give one
              index; all three give MCV, MCH and MCHC, with each formula worked out using your numbers.
            </Empty>
          )}
        </ResultPanel>

        <Refs>
          <RefRow label="MCV, MedlinePlus range" range="79–95 fL" tone="ok" />
          <RefRow label="MCH, MedlinePlus range" range="26–33 pg (men 27–33)" tone="ok" />
          <RefRow label="MCHC, MedlinePlus range" range="32–36 g/dL (320–360 g/L)" tone="ok" />
          <RefRow label="Mentzer index, screening only" range="13 is the classic split" tone="neutral" />
        </Refs>
      </CalcOutput>

      <CalcFoot>
        <Footnote>
          Educational tool, not a diagnosis. Reference ranges are MedlinePlus figures; laboratories set
          their own, and the range printed on your report takes precedence. Many analyzers measure cell size directly
          and derive hematocrit from it, so recalculating from the rounded values on a report can differ from the
          printed index by a few tenths. A larger gap usually means mixed units or values from different draws. Discuss
          any flagged result with your clinician.
        </Footnote>
        <Cta />
      </CalcFoot>
    </Shell>
  );
}

function fmt(n: number) {
  return String(round(n, 2));
}

type BandKey = "low" | "ok" | "high" | "veryHigh";
type Band = { key: BandKey; name: string; tone: Tone };

function IndexBlock({
  name, value, unit, extra, band, min, max, zones, formula,
}: {
  name: string;
  value: number;
  unit: string;
  extra?: string;
  band: Band;
  min: number;
  max: number;
  zones: Zone[];
  formula: string;
}) {
  return (
    <div>
      <p className={s.barLabel}>{name}</p>
      <div className={s.numbers}>
        <div className={s.midNumber}>
          {value}
          <span className={s.unit}>{unit}</span>
        </div>
        <Chip tone={band.tone}>{band.name}</Chip>
      </div>
      <RangeBar min={min} max={max} value={value} tone={band.tone} zones={zones} />
      <div className={s.monoLine}>
        {formula}
        {extra ? ` · ${extra}` : ""}
      </div>
    </div>
  );
}

/* Range bar scales (presentation only — mirror the bands below). */
const MCV_ZONES: Zone[] = [
  { from: 60, to: 79, tone: "warn" },
  { from: 79, to: 95, tone: "ok" },
  { from: 95, to: 120, tone: "warn" },
];
const MCH_ZONES: Zone[] = [
  { from: 18, to: 26, tone: "warn" },
  { from: 26, to: 33, tone: "ok" },
  { from: 33, to: 40, tone: "warn" },
];
const MCHC_ZONES: Zone[] = [
  { from: 26, to: 32, tone: "warn" },
  { from: 32, to: 36, tone: "ok" },
  { from: 36, to: 37, tone: "warn" },
  { from: 37, to: 40, tone: "bad" },
];

function bandMcv(v: number): Band {
  if (v < 79) return { key: "low", name: "Below range", tone: "warn" };
  if (v > 95) return { key: "high", name: "Above range", tone: "warn" };
  return { key: "ok", name: "Within range", tone: "ok" };
}
function bandMch(v: number): Band {
  if (v < 26) return { key: "low", name: "Below range", tone: "warn" };
  if (v > 33) return { key: "high", name: "Above range", tone: "warn" };
  return { key: "ok", name: "Within range", tone: "ok" };
}
function bandMchc(v: number): Band {
  if (v < 32) return { key: "low", name: "Below range", tone: "warn" };
  if (v > 37) return { key: "veryHigh", name: "Recheck sample", tone: "bad" };
  if (v > 36) return { key: "high", name: "Above range", tone: "warn" };
  return { key: "ok", name: "Within range", tone: "ok" };
}

function pattern(mcv?: BandKey, mch?: BandKey, mchc?: BandKey): string {
  if (mchc === "veryHigh") {
    return "An MCHC above about 37 g/dL can be a sample effect rather than a property of the cells: cold agglutinins (red cells clumping as the tube cools), very high triglycerides or free hemoglobin in the plasma can each push it up, and a lab can rewarm or repeat the sample to check. Worth raising with your clinician rather than interpreting alone.";
  }
  if (mchc === "high" && mcv !== "high" && mcv !== "low" && mch !== "low") {
    return "A slightly high MCHC with MCV and MCH in range is a common isolated flag. Because MCHC is calculated from hemoglobin and hematocrit, anything that nudges either one in the tube moves it; when the cells really are denser, hereditary spherocytosis is one association. A repeat count is a reasonable thing to ask about.";
  }
  if (mcv === "low" || mch === "low") {
    return "Small or hemoglobin-poor cells. MedlinePlus associates a low MCV with low iron levels, lead poisoning or thalassemia, and a low MCH with low iron. Iron studies such as ferritin and transferrin saturation are commonly checked next; the indices alone do not say which cause applies.";
  }
  if (mcv === "high" || mch === "high") {
    return "Larger cells than the MedlinePlus range. MedlinePlus associates a high MCV or MCH with low folate or vitamin B12, chemotherapy or liver disease. Vitamin B12 and folate are commonly checked next; a clinician reads this with the rest of the count.";
  }
  if (mchc === "low") {
    return "Hemoglobin is less concentrated than the MedlinePlus range. A low MCHC tends to travel with a low MCV and MCH in iron deficiency; on its own, slightly low, it can also reflect rounding or measurement differences. Read it with the other indices and hemoglobin.";
  }
  return "Within the MedlinePlus adult ranges for the indices you entered. Indices describe the cells, not how many there are: hemoglobin and hematocrit on the same report tell you whether there is anemia.";
}
