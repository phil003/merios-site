"use client";

import { useState, useMemo } from "react";
import {
  Shell, CalcHead, Eyebrow, CalcTitle, CalcInputs, Fields, Field, Toggle, CalcOutput, ResultPanel,
  ResultBody, Empty, ResultLabel, UnitText, CalcFoot, Footnote, round, styles as s,
} from "./_shared";

/**
 * Indirect (unconjugated) bilirubin = total − direct, in the report's own unit,
 * then converted with the same 17.104 factor as BilirubinConverter.
 *
 * No band is shown on purpose: MedlinePlus lists ranges for total and direct
 * bilirubin, not for indirect, so the range printed on the report applies.
 */
const FACTOR = 17.104; // µmol/L per mg/dL

type Unit = "mg" | "umol";

const UNIT_LABEL: Record<Unit, string> = { mg: "mg/dL", umol: "µmol/L" };

export default function IndirectBilirubinCalculator() {
  const [total, setTotal] = useState("");
  const [direct, setDirect] = useState("");
  const [unit, setUnit] = useState<Unit>("mg");

  const result = useMemo(() => {
    const tot = parseFloat(total.replace(",", "."));
    const dir = parseFloat(direct.replace(",", "."));
    if (!Number.isFinite(tot) || !Number.isFinite(dir) || tot <= 0 || dir < 0) return null;
    if (dir > tot) return { error: true as const };
    const ind = tot - dir;
    const mg = unit === "mg" ? ind : ind / FACTOR;
    const umol = unit === "mg" ? ind * FACTOR : ind;
    return { error: false as const, mg, umol, share: (dir / tot) * 100 };
  }, [total, direct, unit]);

  const ok = result && !result.error ? result : null;

  return (
    <Shell labelledBy="ibili-title">
      <CalcHead>
        <Eyebrow>Total minus direct</Eyebrow>
        <CalcTitle id="ibili-title">Indirect Bilirubin Calculator</CalcTitle>
      </CalcHead>

      <CalcInputs>
        <div>
          <Toggle
            legend="Both results are in"
            options={[
              { key: "mg", label: "mg/dL" },
              { key: "umol", label: "µmol/L" },
            ]}
            value={unit}
            onChange={(v) => setUnit(v as Unit)}
          />
        </div>

        <Fields cols="2">
          <Field
            label="Total bilirubin"
            unit={UNIT_LABEL[unit]}
            placeholder={unit === "mg" ? "e.g. 1.5" : "e.g. 26"}
            value={total}
            onChange={setTotal}
            inputId="ibili-total"
          />
          <Field
            label="Direct bilirubin"
            unit={UNIT_LABEL[unit]}
            placeholder={unit === "mg" ? "e.g. 0.2" : "e.g. 3"}
            value={direct}
            onChange={setDirect}
            inputId="ibili-direct"
          />
        </Fields>
      </CalcInputs>

      <CalcOutput>
        <ResultPanel active={!!ok}>
          {ok ? (
            <ResultBody>
              <ResultLabel>
                <span>Indirect bilirubin in <UnitText>{UNIT_LABEL[unit]}</UnitText></span>
              </ResultLabel>
              <div className={s.bigNumber}>
                {unit === "mg" ? round(ok.mg, 2) : round(ok.umol, 1)} <span className={s.unit}>{UNIT_LABEL[unit]}</span>
              </div>
              <p className={s.resultText}>
                That is <strong>{round(ok.mg, 2)}&nbsp;mg/dL</strong> or <strong>{round(ok.umol, 1)}&nbsp;µmol/L</strong>.
                Direct bilirubin makes up {round(ok.share, 0)}% of your total.
              </p>
              <p className={s.resultText}>
                Compare it with the indirect range printed on your own report, if there is one. The split between direct
                and indirect is one of the things a clinician looks at, together with ALT, AST, ALP and your blood count.
              </p>
            </ResultBody>
          ) : (
            <Empty>
              {result?.error
                ? "Direct bilirubin cannot be higher than the total. Check that both numbers come from the same report and use the same unit."
                : "Enter total and direct bilirubin from the same blood draw, in the same unit. Indirect bilirubin is the difference between the two."}
            </Empty>
          )}
        </ResultPanel>
      </CalcOutput>

      <CalcFoot>
        <Footnote>
          Educational tool, not a diagnosis. Indirect bilirubin is an estimate by subtraction, so rounding in either
          result carries over. Not for interpreting newborn results.
        </Footnote>
      </CalcFoot>
    </Shell>
  );
}
