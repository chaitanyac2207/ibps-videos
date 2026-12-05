import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard } from "../ui";

type TrapPairItem = {
  n: string;
  q: string;
  wrong: string;
  fix: string;
  ans: string;
};

export const S21_TrapsTen3C: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 20);

  const inIntro = !reached("t12_w");
  const pair12 = reached("t12_w") && !reached("t34_w");
  const pair34 = reached("t34_w") && !reached("t56_w");
  const pair56 = reached("t56_w") && !reached("t78_w");
  const pair78 = reached("t78_w") && !reached("t90_w");
  const pair90 = reached("t90_w");

  const activePairs: { title: string; items: TrapPairItem[]; showFix: boolean } | null = pair12
    ? {
        title: "TRAPS 1 & 2 • BODMAS & 'OF' CHAIN",
        showFix: reached("t12_r"),
        items: [
          { n: "TRAP 01", q: "12 − 3 × 4 + 2", wrong: "38 ❌ (did 12 − 3 first!)", fix: "Multiply first: 12 − 12 + 2", ans: "= 2 ✓" },
          { n: "TRAP 02", q: "1/4 of 1/2 of 200", wrong: "150 ❌ (added fractions!)", fix: "Multiply 'of's: (1/4 × 1/2) × 200 = 1/8 × 200", ans: "= 25 ✓" },
        ],
      }
    : pair34
      ? {
          title: "TRAPS 3 & 4 • NESTED % & DECIMAL POWERS",
          showFix: reached("t34_r"),
          items: [
            { n: "TRAP 03", q: "20% of 50% of 400", wrong: "280 ❌ (added 20% + 50% = 70%!)", fix: "50% of 400 = 200 ⟶ 20% of 200", ans: "= 40 ✓" },
            { n: "TRAP 04", q: "0.1 × 0.1 × 0.1", wrong: "0.1 ❌ (forgot decimal places!)", fix: "1+1+1 = 3 decimal places", ans: "= 0.001 ✓" },
          ],
        }
      : pair56
        ? {
            title: "TRAPS 5 & 6 • DISTRIBUTING '+' INSIDE ROOTS & SQUARES",
            showFix: reached("t56_r"),
            items: [
              { n: "TRAP 05", q: "√(16 + 9)", wrong: "4 + 3 = 7 ❌ (never split √ over +!)", fix: "Add under roof first: √25", ans: "= 5 ✓" },
              { n: "TRAP 06", q: "(3 + 4)²", wrong: "3² + 4² = 25 ❌ (missed 2ab!)", fix: "7²  or  9 + 2(12) + 16", ans: "= 49 ✓" },
            ],
          }
        : pair78
          ? {
              title: "TRAPS 7 & 8 • DIVIDE BY <1 & LEFT-TO-RIGHT ORDER",
              showFix: reached("t78_r"),
              items: [
                { n: "TRAP 07", q: "100 ÷ 0.5", wrong: "50 ❌ (confused ÷0.5 with ×0.5!)", fix: "Shift 1 decimal place: 1,000 ÷ 5", ans: "= 200 ✓" },
                { n: "TRAP 08", q: "10 + 20 ÷ 5 × 2 − 4", wrong: "8 ❌ (did 5 × 2 first!)", fix: "Left-to-right ÷/×: (20÷5)×2 = 8 ⟶ 10 + 8 − 4", ans: "= 14 ✓" },
              ],
            }
          : pair90
            ? {
                title: "TRAPS 9 & 10 • NEGATIVE EXPONENT & CROSSING '='",
                showFix: reached("t90_r"),
                items: [
                  { n: "TRAP 09", q: "2⁻² = ?", wrong: "−4 ❌ (thought negative power = negative!)", fix: "Negative power flips: 1 / 2²", ans: "= 1/4 ✓" },
                  { n: "TRAP 10", q: "Move term across '='", wrong: "Kept same sign after crossing '=' ❌", fix: "Always flip operation (+ ⟷ −, × ⟷ ÷)", ans: "Sign Flips ✓" },
                ],
              }
            : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inIntro && (
        <ConceptStage
          badge="MODULE 3C • FULL TRAP SHIELD"
          title="10 Simplification Traps — Studied Clearly Just 2 at a Time"
          meaning="Most −0.25 negative marks happen on easy-looking traps. First see the mistake ❌, then lock in the instant fix ✓!"
          accent={C.teal}
          points={[
            { badge: "2 PER SCREEN", text: "No cluttered 10-card wall — clear focus on just 1 trap pair per stage", visible: true, active: true, tone: "teal" },
            { badge: "EXACT FIX", text: "Notice WHY each shortcut fails before replacing it with the safe rule", visible: true, tone: "emerald" },
          ]}
        />
      )}

      {activePairs && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: C.teal, letterSpacing: 1.3 }}>
            {activePairs.title}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
            {activePairs.items.map((it) => (
              <GlowCard
                key={it.n}
                active={!activePairs.showFix || activeCue.endsWith("_r")}
                emeraldGlow={activePairs.showFix}
                accent={activePairs.showFix ? C.emerald : C.coral}
                style={{ padding: "28px 30px", display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: activePairs.showFix ? C.emerald : C.coral, padding: "4px 12px", borderRadius: 8 }}>
                    {it.n}
                  </span>
                </div>

                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>{it.q}</div>

                <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.coral, background: C.coralSoft, padding: "12px 16px", borderRadius: 12 }}>
                  WRONG: {it.wrong}
                </div>

                {activePairs.showFix && (
                  <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "14px 16px", borderRadius: 12, border: `1.5px solid ${C.emerald}70` }}>
                    FIX: {it.fix}   ⟹   {it.ans}
                  </div>
                )}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
