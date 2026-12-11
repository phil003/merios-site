"use client";

import { useState, useMemo } from "react";
import {
  Shell, CalcHead, Eyebrow, CalcTitle, CalcInputs, Fields, Field, Toggle, CalcOutput, ResultPanel,
  ResultBody, Empty, ResultLabel, UnitText, Chip, RangeBar, CalcFoot, Footnote, Cta, round,
  styles as s, type Tone, type Zone,
} from "./_shared";

/**
 * Cortisol unit converter — serum/plasma cortisol between mcg/dL (µg/dL),
 * nmol/L, ng/mL and µg/L, in every direction.
 *
 * Molar mass: C21H30O5, 362.46 g/mol, so 1 mcg/dL = 10 µg/L ÷ 362.46 =
 * 27.59 nmol/L (inverse 0.03625). MSD Manuals' SI calculator uses
 * mcg/dL × 27.59 and ng/mL × 2.759 = nmol/L. Mayo Clinic Laboratories' SI
 * table (Cortisol, S) and Labcorp's SI table round it to 27.6 (Labcorp
 * reverse: × 0.036). 1 mcg/dL = 10 ng/mL = 10 µg/L.
 * https://www.mayocliniclabs.com/order-tests/si-unit-conversion.html
 * https://www.labcorp.com/resource/si-unit-conversion-table
 *
 * Context: an 8 a.m. serum cortisol is commonly about 5–25 mcg/dL
 * (≈138–690 nmol/L); afternoon and evening values are lower and many labs
 * print a separate, lower interval. Labs and assays differ; these are
 * reference points, not diagnostic cut-offs.
 */
const MOLAR_MASS = 362.46; // g/mol
const NMOL_PER_MCGDL = 10000 / MOLAR_MASS; // ≈ 27.59

type Unit = "mcgdl" | "nmol" | "ngml" | "ugl";
type Time = "am" | "pm";

const UNIT_LABEL: Record<Unit, string> = { mcgdl: "mcg/dL", nmol: "nmol/L", ngml: "ng/mL", ugl: "µg/L" };
const PLACEHOLDER: Record<Unit, string> = { mcgdl: "e.g. 18", nmol: "e.g. 500", ngml: "e.g. 180", ugl: "e.g. 180" };

const AM_LO = 5; // mcg/dL
const AM_HI = 25; // mcg/dL
const BAR_MAX = 40; // mcg/dL

export default function CortisolConverter() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState<Unit>("nmol");
  const [time, setTime] = useState<Time>("am");

  const result = useMemo(() => {
    const v = parseFloat(value.replace(",", "."));
    if (!Number.isFinite(v) || v <= 0) return null;
    const mcg = from === "mcgdl" ? v : from === "nmol" ? v / NMOL_PER_MCGDL : v / 10; // ng/mL = µg/L = mcg/dL × 10
    const nmol = mcg * NMOL_PER_MCGDL;
    // Headline: nmol/L entries show mcg/dL; every other unit shows nmol/L.
    const main = from === "nmol" ? { out: fmt(mcg), unit: "mcg/dL" } : { out: fmt(nmol), unit: "nmol/L" };
    return { ...main, mcg, nmol, check: checkUnit(from, v), band: bandOf(mcg, time) };
  }, [value, from, time]);

  const zones: Zone[] =
    time === "am"
      ? [
          { from: 0, to: AM_LO, tone: "neutral" },
          { from: AM_LO, to: AM_HI, tone: "ok" },
          { from: AM_HI, to: BAR_MAX, tone: "neutral" },
        ]
      : [{ from: 0, to: BAR_MAX, tone: "neutral" }];

  return (
    <Shell labelledBy="cortisol-title">
      <CalcHead>
        <Eyebrow>Free interactive tool</Eyebrow>
        <CalcTitle id="cortisol-title">Cortisol Converter</CalcTitle>
      </CalcHead>

      <CalcInputs>
        <div>
          <Toggle
            legend="Your result is in"
            options={[
              { key: "nmol", label: "nmol/L" },
              { key: "mcgdl", label: "mcg/dL (µg/dL)" },
              { key: "ngml", label: "ng/mL" },
              { key: "ugl", label: "µg/L" },
            ]}
            value={from}
            onChange={(v) => setFrom(v as Unit)}
          />
        </div>

        <Fields cols="1">
          <Field
            label="Cortisol (serum or plasma)"
            unit={UNIT_LABEL[from]}
            placeholder={PLACEHOLDER[from]}
            value={value}
            onChange={setValue}
            inputId="cortisol-value"
            step={from === "mcgdl" ? "0.1" : "1"}
          />
        </Fields>

        <div>
          <Toggle
            legend="When was the blood drawn?"
            options={[
              { key: "am", label: "Morning (around 8 a.m.)" },
              { key: "pm", label: "Afternoon or evening" },
            ]}
            value={time}
            onChange={(v) => setTime(v as Time)}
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
              <RangeBar min={0} max={BAR_MAX} value={result.mcg} tone={result.band.tone} zones={zones} />
              <p className={s.resultText}>
                That is <strong>{fmt(result.mcg)}&nbsp;mcg/dL</strong> (the same as µg/dL),{" "}
                <strong>{fmt(result.nmol)}&nbsp;nmol/L</strong>, or <strong>{fmt(result.mcg * 10)}&nbsp;ng/mL</strong>{" "}
                (the same number in µg/L). Multiply mcg/dL by 27.59 for nmol/L, or nmol/L by 0.03625 for mcg/dL.
              </p>
              {result.check && <p className={s.resultText}><strong>Unit check:</strong> {result.check}</p>}
              <p className={s.resultText}>{result.band.description}</p>
            </ResultBody>
          ) : (
            <Empty>
              Enter your cortisol result in the unit printed on your report. US labs usually print mcg/dL (µg/dL);
              labs in the UK, Europe, Canada and Australia usually print nmol/L, so the same level reads about 27.6
              times higher there. Then pick when the blood was drawn: a morning and an afternoon cortisol are not
              read against the same interval.
            </Empty>
          )}
        </ResultPanel>
      </CalcOutput>

      <CalcFoot>
        <Footnote>
          Educational tool, not a diagnosis. It converts units of serum or plasma cortisol; saliva and 24-hour urine
          tests use their own units and much lower or different intervals. The morning interval shown (about 5 to 25
          mcg/dL) is one many labs use; your lab&apos;s interval and assay may differ, and some tables use a rounded
          factor of 27.6 instead of 27.59. Results are rounded. Ask the clinician who ordered the test to interpret it.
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

const nm = (mcg: number) => fmt(mcg * NMOL_PER_MCGDL);

/* Flags the classic slip: an nmol/L value typed as mcg/dL, and the reverse. */
function checkUnit(from: Unit, v: number): string | null {
  if (from === "mcgdl" && v > 100) {
    return `${v} mcg/dL would be ${fmt(v * NMOL_PER_MCGDL)} nmol/L, far above the values labs usually report. If your report says nmol/L, switch the unit above: ${v} nmol/L is ${fmt(v / NMOL_PER_MCGDL)} mcg/dL.`;
  }
  if (from === "nmol" && v < 15) {
    return `${v} nmol/L is only ${fmt(v / NMOL_PER_MCGDL)} mcg/dL. If your report says mcg/dL or µg/dL, switch the unit above.`;
  }
  if ((from === "ngml" || from === "ugl") && v < 5) {
    return `${v} ${UNIT_LABEL[from]} is only ${fmt(v / 10)} mcg/dL. If your report says mcg/dL or µg/dL, switch the unit above.`;
  }
  return null;
}

function bandOf(mcg: number, time: Time): { name: string; tone: Tone; description: string } {
  if (time === "pm") {
    return {
      name: "compare with your lab's afternoon interval", tone: "neutral",
      description: `Cortisol peaks shortly after waking and falls through the day, so afternoon and evening values are commonly lower than morning ones. Many labs print a separate, lower interval for afternoon draws; the 5 to 25 mcg/dL (${nm(AM_LO)} to ${nm(AM_HI)} nmol/L) morning interval does not apply here. Read this number against the afternoon interval on your own report.`,
    };
  }
  if (mcg < AM_LO) return {
    name: "below a common morning interval", tone: "neutral",
    description: `Below about 5 mcg/dL (${nm(AM_LO)} nmol/L), the low end of the 8 a.m. interval many labs use. The exact time of the draw matters: a sample taken later in the morning can read lower. A single value is not a diagnosis; if your result is outside your lab's interval, the clinician who ordered it decides whether further tests are needed.`,
  };
  if (mcg <= AM_HI) return {
    name: "within a common morning interval", tone: "ok",
    description: `Within about 5 to 25 mcg/dL (${nm(AM_LO)} to ${nm(AM_HI)} nmol/L), the 8 a.m. interval many labs use. The interval printed on your report is the one that applies, since it depends on the lab's assay.`,
  };
  return {
    name: "above a common morning interval", tone: "neutral",
    description: `Above about 25 mcg/dL (${nm(AM_HI)} nmol/L), the top of the 8 a.m. interval many labs use. Acute stress or illness, poor sleep, oral estrogen or birth control pills, and pregnancy can all raise a cortisol result, and glucocorticoid medicines such as prednisone or hydrocortisone can interfere with the test. Worth discussing with the clinician who ordered the test.`,
  };
}
