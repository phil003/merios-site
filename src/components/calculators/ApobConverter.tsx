"use client";

import { useState, useMemo } from "react";
import {
  Shell, CalcHead, Eyebrow, CalcTitle, CalcInputs, Fields, Field, Toggle, CalcOutput, ResultPanel,
  ResultBody, Empty, ResultLabel, UnitText, Chip, RangeBar, CalcFoot, Footnote, Cta, round,
  styles as s, type Tone, type Zone,
} from "./_shared";

/**
 * ApoB (apolipoprotein B) unit converter — mg/dL, g/L and mg/L exactly, and an
 * approximate nmol/L / µmol/L figure.
 *
 * Mass units: MSD Manuals SI conversion table, "Apolipoprotein B mg/dL × 0.01
 * = g/L" (https://www.msdmanuals.com/medical-calculators/SI_Chem_SI-en.htm).
 * 1 mg/dL = 10 mg/L.
 *
 * Molar units depend on the molecular mass assumed for apoB-100:
 *  - 512,723 Da, calculated from the 4,536-amino-acid sequence (Law et al.,
 *    PNAS 1986, PMC386883), protein only;
 *  - about 549,000 Da apparent mass on SDS gels (Kane et al., PNAS 1980,
 *    PMID 6930644), closer to the glycosylated protein.
 * nmol/L = mg/dL × 1e7 ÷ mass (g/mol): 19.5 (512.7 kDa) to 18.2 (549 kDa).
 * Labs report ApoB in mg/dL or g/L; nmol/L is the usual unit of Lp(a).
 *
 * Guideline levels (2026 ACC/AHA Guideline on the Management of Dyslipidemia):
 * apoB ≥120 mg/dL is a risk-enhancing factor; optional apoB goals of <90,
 * <70 and <55 mg/dL by risk group. Reference points, not diagnostic cut-offs.
 */
const MASS_LO = 512723; // g/mol, sequence-derived apoB-100
const MASS_HI = 549000; // g/mol, apparent mass on SDS gels
const NMOL_HI = 1e7 / MASS_LO; // nmol/L per mg/dL, ≈ 19.5
const NMOL_LO = 1e7 / MASS_HI; // nmol/L per mg/dL, ≈ 18.2
const NMOL_MID = (NMOL_HI + NMOL_LO) / 2; // used only to read an nmol/L entry back

type Unit = "mgdl" | "gl" | "mgl" | "nmol";

const UNIT_LABEL: Record<Unit, string> = { mgdl: "mg/dL", gl: "g/L", mgl: "mg/L", nmol: "nmol/L" };
const PLACEHOLDER: Record<Unit, string> = { mgdl: "e.g. 90", gl: "e.g. 0.9", mgl: "e.g. 900", nmol: "e.g. 1700" };

const RISK_ENHANCER = 120; // mg/dL, 2026 ACC/AHA
const BAR_MAX = 180; // mg/dL

export default function ApobConverter() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState<Unit>("gl");

  const result = useMemo(() => {
    const v = parseFloat(value.replace(",", "."));
    if (!Number.isFinite(v) || v <= 0) return null;
    const mgdl = from === "mgdl" ? v : from === "gl" ? v * 100 : from === "mgl" ? v / 10 : v / NMOL_MID;
    const main =
      from === "mgdl"
        ? { out: fmtGl(mgdl / 100), unit: "g/L" }
        : { out: fmt(mgdl), unit: "mg/dL" };
    return { ...main, mgdl, check: checkUnit(from, v), band: bandOf(mgdl) };
  }, [value, from]);

  const zones: Zone[] = [
    { from: 0, to: RISK_ENHANCER, tone: "neutral" },
    { from: RISK_ENHANCER, to: BAR_MAX, tone: "warn" },
  ];

  return (
    <Shell labelledBy="apob-title">
      <CalcHead>
        <Eyebrow>Free interactive tool</Eyebrow>
        <CalcTitle id="apob-title">ApoB Converter</CalcTitle>
      </CalcHead>

      <CalcInputs>
        <div>
          <Toggle
            legend="Your result is in"
            options={[
              { key: "gl", label: "g/L" },
              { key: "mgdl", label: "mg/dL" },
              { key: "mgl", label: "mg/L" },
              { key: "nmol", label: "nmol/L" },
            ]}
            value={from}
            onChange={(v) => setFrom(v as Unit)}
          />
        </div>

        <Fields cols="1">
          <Field
            label="ApoB (apolipoprotein B)"
            unit={UNIT_LABEL[from]}
            placeholder={PLACEHOLDER[from]}
            value={value}
            onChange={setValue}
            inputId="apob-value"
            step={from === "gl" ? "0.01" : "1"}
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
              <RangeBar min={0} max={BAR_MAX} value={result.mgdl} tone={result.band.tone} zones={zones} />
              <p className={s.resultText}>
                That is <strong>{fmt(result.mgdl)}&nbsp;mg/dL</strong>, <strong>{fmtGl(result.mgdl / 100)}&nbsp;g/L</strong>{" "}
                and <strong>{fmt(result.mgdl * 10)}&nbsp;mg/L</strong>. In molar units it is roughly{" "}
                <strong>{fmtInt(result.mgdl * NMOL_LO)} to {fmtInt(result.mgdl * NMOL_HI)}&nbsp;nmol/L</strong>{" "}
                ({fmtUmol(result.mgdl * NMOL_LO / 1000)} to {fmtUmol(result.mgdl * NMOL_HI / 1000)}&nbsp;µmol/L), an
                estimate that depends on the molecular mass assumed for ApoB.
              </p>
              {result.check && <p className={s.resultText}><strong>Unit check:</strong> {result.check}</p>}
              <p className={s.resultText}>{result.band.description}</p>
            </ResultBody>
          ) : (
            <Empty>
              Enter your ApoB in the unit printed on your report. US labs usually print mg/dL; labs in Europe, the UK
              and Canada usually print g/L, so the same level reads 100 times smaller there: 90 mg/dL is 0.90 g/L.
            </Empty>
          )}
        </ResultPanel>
      </CalcOutput>

      <CalcFoot>
        <Footnote>
          Educational tool, not a diagnosis or medical advice. mg/dL, g/L and mg/L convert exactly (mg/dL × 0.01 =
          g/L). nmol/L is only an estimate, because it depends on the molecular mass assumed for ApoB-100 (about 513
          to 549 kDa); labs do not report ApoB that way. The levels shown come from the 2026 ACC/AHA dyslipidemia
          guideline; which one applies depends on your overall risk, which the clinician who ordered the test
          assesses.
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

function fmtGl(v: number): string {
  return v.toFixed(2);
}

function fmtInt(v: number): string {
  return (Math.round(v / 10) * 10).toLocaleString("en-US");
}

function fmtUmol(v: number): string {
  return v.toFixed(2);
}

/* Flags the classic slips: g/L typed as mg/dL and the reverse, and an nmol/L figure that is really Lp(a). */
function checkUnit(from: Unit, v: number): string | null {
  if (from === "mgdl" && v < 5) {
    return `${v} mg/dL would be an extremely low ApoB. If your report says g/L, switch the unit above: ${v} g/L is ${fmt(v * 100)} mg/dL.`;
  }
  if (from === "gl" && v > 5) {
    return `${v} g/L would be ${fmt(v * 100)} mg/dL, far above the values labs report. If your report says mg/dL, switch the unit above: ${v} mg/dL is ${fmtGl(v / 100)} g/L.`;
  }
  if (from === "mgl" && v < 50) {
    return `${v} mg/L is only ${fmt(v / 10)} mg/dL. Check the unit on your report: most labs print mg/dL or g/L.`;
  }
  if (from === "nmol" && v < 600) {
    return `ApoB is almost never reported in nmol/L, and ${v} nmol/L would be an ApoB of only about ${fmt(v / NMOL_MID)} mg/dL. A result in nmol/L is usually Lp(a), or an LDL particle number (LDL-P) from an NMR test. For Lp(a), use the Lp(a) unit converter.`;
  }
  if (from === "nmol") {
    return `ApoB is almost never reported in nmol/L, so this reverse figure is an estimate. If the line on your report says Lp(a) or LDL-P (LDL particle number), it is a different test and does not convert to ApoB.`;
  }
  return null;
}

function bandOf(mgdl: number): { name: string; tone: Tone; description: string } {
  if (mgdl < 55) return {
    name: "below 55 mg/dL (0.55 g/L)", tone: "ok",
    description: "Below 55 mg/dL (0.55 g/L), the lowest optional ApoB goal in the 2026 ACC/AHA dyslipidemia guideline, which it reserves for people at very high risk. Whether any goal applies to you depends on your overall risk, not on ApoB alone.",
  };
  if (mgdl < 70) return {
    name: "below 70 mg/dL (0.70 g/L)", tone: "ok",
    description: "Below 70 mg/dL (0.70 g/L), the optional ApoB goal the 2026 ACC/AHA guideline suggests for high-risk groups, and above the 55 mg/dL (0.55 g/L) goal it suggests at very high risk. Which goal applies depends on your overall risk.",
  };
  if (mgdl < 90) return {
    name: "below 90 mg/dL (0.90 g/L)", tone: "ok",
    description: "Below 90 mg/dL (0.90 g/L), the highest optional ApoB goal in the 2026 ACC/AHA guideline (mainly for people with elevated triglycerides or diabetes); higher-risk groups have lower goals (70 and 55 mg/dL). Which goal applies depends on your overall risk.",
  };
  if (mgdl < RISK_ENHANCER) return {
    name: "90 to 119 mg/dL (0.90 to 1.19 g/L)", tone: "neutral",
    description: "At or above 90 mg/dL (0.90 g/L), the highest optional ApoB goal in the 2026 ACC/AHA guideline, but below the 120 mg/dL (1.20 g/L) level it counts as a risk-enhancing factor. This range can still sit inside a lab's reference interval; guidelines judge it against your overall risk. Worth discussing with your clinician.",
  };
  return {
    name: "120 mg/dL (1.20 g/L) or higher", tone: "warn",
    description: "At or above 120 mg/dL (1.20 g/L), the level the 2026 ACC/AHA dyslipidemia guideline lists as a risk-enhancing factor (the 2018 guideline used 130 mg/dL). A higher ApoB is associated with higher cardiovascular risk; it is not a diagnosis. Worth discussing with the clinician who ordered the test.",
  };
}
