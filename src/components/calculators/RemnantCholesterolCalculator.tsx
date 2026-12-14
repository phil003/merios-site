"use client";

import { useState, useMemo } from "react";
import {
  Shell, CalcHead, Eyebrow, CalcTitle, CalcInputs, Fields, Field, Toggle, CalcOutput, ResultPanel,
  ResultBody, Empty, ResultLabel, Chip, RangeBar, Refs, RefRow, CalcFoot, Footnote, round,
  styles as s, type Tone, type Zone,
} from "./_shared";

/**
 * Remnant cholesterol calculator.
 *
 *   remnant cholesterol = total cholesterol − HDL-C − LDL-C      (same unit for all three)
 *   1 mmol/L cholesterol = 38.67 mg/dL
 *
 * Circularity: Friedewald LDL-C = TC − HDL-C − TG/5 (mg/dL) or TG/2.2 (mmol/L)
 * (Friedewald, Levy, Fredrickson, Clin Chem 1972), so with a Friedewald LDL the
 * "remnant" is just TG/5 (or TG/2.2). Friedewald is not valid with TG at or above
 * 400 mg/dL (4.5 mmol/L).
 *
 * There is no guideline cut-off for remnant cholesterol. Markers used here are
 * study figures only:
 * - Quispe R et al., Eur Heart J 2021;42(42) (PMID 34293083, PMC8572557):
 *   RC = TC − HDL-C − Martin/Hopkins LDL-C in 17,532 ARIC/MESA/CARDIA adults;
 *   median RC 20 mg/dL (IQR 15.5–26.6); RC cutpoints of 12, 16 and 24 mg/dL were
 *   the population-percentile equivalents of LDL-C 70, 100 and 130 mg/dL.
 * - Varbo A et al., J Am Coll Cardiol 2013;61:427-436 (PMID 23265341): each
 *   1 mmol/L (39 mg/dL) higher nonfasting remnant cholesterol, causal OR 2.8 for
 *   ischemic heart disease (observational HR 1.4).
 */

const FACTOR = 38.67;
const TG_LIMIT_MG = 400;
const TG_LIMIT_SI = 4.5;

type Band = { upTo: number; name: string; tone: Tone; description: string };

const BANDS: Band[] = [
  {
    upTo: 15.99, name: "under 16 mg/dL", tone: "ok",
    description:
      "Under 16 mg/dL (0.41 mmol/L). In the 2021 Johns Hopkins analysis of 17,532 US adults (Quispe and colleagues), 16 mg/dL was the remnant level that sat at the same population percentile as an LDL of 100 mg/dL. No guideline sets a remnant target, so read this as a lower value in that study population, not as a clean bill of health.",
  },
  {
    upTo: 23.99, name: "16 to 23 mg/dL", tone: "warn",
    description:
      "16 to 23 mg/dL (0.41 to 0.61 mmol/L), around the middle of the same study, where the median was 20 mg/dL. On its own this is unremarkable; it is the trend over several panels, together with your triglycerides, LDL and non-HDL cholesterol, that says more.",
  },
  {
    upTo: Infinity, name: "24 mg/dL or more", tone: "bad",
    description:
      "24 mg/dL (0.62 mmol/L) or more. That is the cutpoint the Johns Hopkins study matched to an LDL of 130 mg/dL, and the source of the often-quoted \"over 24\" figure: people with remnant cholesterol at or above it had a higher rate of heart attack and stroke over about 18 years, even when their LDL was below 130. It is an association in a study, not a diagnosis or a guideline threshold. Worth reviewing with your clinician alongside triglycerides, non-HDL cholesterol and, if available, ApoB.",
  },
];

const ZONES: Zone[] = [
  { from: 0, to: 16, tone: "ok" },
  { from: 16, to: 24, tone: "warn" },
  { from: 24, to: 60, tone: "bad" },
];

type LdlSource = "measured" | "friedewald" | "unsure";

export default function RemnantCholesterolCalculator() {
  const [unit, setUnit] = useState<"mg" | "si">("mg");
  const [source, setSource] = useState<LdlSource>("unsure");
  const [tc, setTc] = useState("");
  const [hdl, setHdl] = useState("");
  const [ldl, setLdl] = useState("");
  const [tg, setTg] = useState("");

  const result = useMemo(() => {
    const t = parseFloat(tc);
    const h = parseFloat(hdl);
    const l = parseFloat(ldl);
    if (![t, h, l].every((v) => Number.isFinite(v) && v > 0)) return null;
    if (h + l >= t) return { error: true as const };
    const rc = t - h - l;
    const mg = unit === "mg" ? rc : rc * FACTOR;
    const band = BANDS.find((b) => Math.round(mg) <= b.upTo) ?? BANDS[BANDS.length - 1];

    const g = parseFloat(tg);
    const hasTg = Number.isFinite(g) && g > 0;
    // Friedewald VLDL-C estimate from triglycerides, in the entered unit.
    const tgPart = hasTg ? (unit === "mg" ? g / 5 : g / 2.2) : null;
    const tgPartMg = tgPart === null ? null : unit === "mg" ? tgPart : tgPart * FACTOR;
    const tgHigh = hasTg && g >= (unit === "mg" ? TG_LIMIT_MG : TG_LIMIT_SI);
    // Within 2 mg/dL of TG/5: the lab's LDL was very likely Friedewald-calculated.
    const looksFriedewald = tgPartMg !== null && Math.abs(tgPartMg - mg) <= 2;

    return {
      error: false as const,
      main: unit === "mg" ? round(rc, 0) : round(rc, 2),
      other: unit === "mg" ? round(rc / FACTOR, 2) : round(mg, 0),
      pct: round((rc / t) * 100, 0),
      mg,
      band,
      tgPart: tgPart === null ? null : unit === "mg" ? round(tgPart, 0) : round(tgPart, 2),
      tgHigh,
      looksFriedewald,
    };
  }, [tc, hdl, ldl, tg, unit]);

  const u = unit === "mg" ? "mg/dL" : "mmol/L";
  const otherU = unit === "mg" ? "mmol/L" : "mg/dL";
  const step = unit === "mg" ? "1" : "0.01";

  const friedewaldNote =
    result && !result.error
      ? source === "friedewald" || result.looksFriedewald
        ? `Your LDL ${source === "friedewald" ? "is" : "looks"} calculated with the Friedewald formula, which estimates VLDL cholesterol as triglycerides ÷ ${unit === "mg" ? "5" : "2.2"}. With that LDL, remnant cholesterol is simply your triglycerides ÷ ${unit === "mg" ? "5" : "2.2"} by construction, so this number adds no information your triglycerides did not already give. A directly measured LDL, or one calculated with the Martin/Hopkins or Sampson equation, gives a more meaningful estimate.`
        : source === "measured"
          ? "Your LDL was measured directly or calculated with the Martin/Hopkins or Sampson equation, so this is a genuine estimate of the cholesterol in triglyceride-rich particles, though still an estimate: it inherits the measurement error of all three inputs."
          : "If your report says \"LDL, calculated\" without naming the method, it is often Friedewald. Add your triglycerides to check: if the result equals triglycerides ÷ 5 (mg/dL), the number is circular."
      : null;

  return (
    <Shell labelledBy="remnant-title">
      <CalcHead>
        <Eyebrow>Free interactive tool</Eyebrow>
        <CalcTitle id="remnant-title">Remnant cholesterol from your lipid panel</CalcTitle>
      </CalcHead>

      <CalcInputs>
        <div>
          <Toggle
            legend="Your lab reports in"
            options={[{ key: "mg", label: "mg/dL" }, { key: "si", label: "mmol/L" }]}
            value={unit}
            onChange={(v) => { setUnit(v as typeof unit); setTc(""); setHdl(""); setLdl(""); setTg(""); }}
          />
        </div>

        <Fields>
          <Field label="Total cholesterol" unit={u} placeholder={unit === "mg" ? "e.g. 210" : "e.g. 5.4"} value={tc} onChange={setTc} inputId="remnant-tc" step={step} />
          <Field label="HDL cholesterol" unit={u} placeholder={unit === "mg" ? "e.g. 50" : "e.g. 1.3"} value={hdl} onChange={setHdl} inputId="remnant-hdl" step={step} />
          <Field label="LDL cholesterol" unit={u} placeholder={unit === "mg" ? "e.g. 130" : "e.g. 3.4"} value={ldl} onChange={setLdl} inputId="remnant-ldl" step={step} />
          <Field label="Triglycerides" hint="optional" unit={u} placeholder={unit === "mg" ? "e.g. 150" : "e.g. 1.7"} value={tg} onChange={setTg} inputId="remnant-tg" step={step} />
        </Fields>

        <div>
          <Toggle
            legend="How was your LDL obtained?"
            options={[
              { key: "measured", label: "Direct / Martin / Sampson" },
              { key: "friedewald", label: "Friedewald" },
              { key: "unsure", label: "Not sure" },
            ]}
            value={source}
            onChange={(v) => setSource(v as LdlSource)}
          />
        </div>
      </CalcInputs>

      <CalcOutput>
        <ResultPanel active={!!result && !result.error}>
          {result && !result.error ? (
            <ResultBody>
              <ResultLabel>
                <span>Remnant cholesterol</span> <Chip tone={result.band.tone}>{result.band.name}</Chip>
              </ResultLabel>
              <div className={s.bigNumber}>
                {result.main} <span className={s.unit}>{u}</span>
              </div>
              <div className={s.monoLine}>
                = {result.other} {otherU} · {result.pct}% of total cholesterol
              </div>
              <RangeBar min={0} max={60} value={result.mg} tone={result.band.tone} zones={ZONES} />
              <p className={s.resultText}>{result.band.description}</p>
              {friedewaldNote && (
                <p className={s.resultText}>
                  <strong>Which LDL?</strong> {friedewaldNote}
                </p>
              )}
              {result.tgPart !== null && !result.tgHigh && (
                <p className={s.resultText}>
                  For comparison, triglycerides ÷ {unit === "mg" ? "5" : "2.2"} = {result.tgPart} {u}, the value a
                  Friedewald LDL would imply.
                </p>
              )}
              {result.tgHigh && (
                <p className={s.resultText}>
                  <strong>Triglycerides at or above {unit === "mg" ? "400 mg/dL" : "4.5 mmol/L"}:</strong> the
                  Friedewald formula is not valid at this level and most calculated LDL values become unreliable, so
                  this remnant estimate is too. Labs usually measure LDL directly in this case; a triglyceride level
                  this high is itself worth discussing with your clinician.
                </p>
              )}
            </ResultBody>
          ) : result && result.error ? (
            <Empty>
              HDL plus LDL cannot be equal to or larger than total cholesterol, because both are part of the total.
              Check that all three values are in the same unit and copied from the same report.
            </Empty>
          ) : (
            <Empty>
              Enter total cholesterol, HDL and LDL from the same lipid panel, in the same unit. Remnant cholesterol is
              what is left: total minus HDL minus LDL. Add triglycerides to see whether your LDL makes the result
              circular.
            </Empty>
          )}
        </ResultPanel>

        <Refs>
          <RefRow label="Lower (study)" range="under 16 mg/dL" tone="ok" />
          <RefRow label="Study median" range="about 20 mg/dL" tone="warn" />
          <RefRow label="Higher (study)" range="24 mg/dL or more" tone="bad" />
        </Refs>
      </CalcOutput>

      <CalcFoot>
        <Footnote>
          Educational tool, not a diagnosis or medical advice. There is no guideline target for remnant cholesterol;
          the markers shown are study figures from Quispe and colleagues (European Heart Journal, 2021), where 16 and
          24 mg/dL were the population equivalents of LDL 100 and 130 mg/dL. Remnant cholesterol calculated from a
          Friedewald LDL is triglycerides ÷ 5 (mg/dL) or ÷ 2.2 (mmol/L) by construction.
        </Footnote>
      </CalcFoot>
    </Shell>
  );
}
