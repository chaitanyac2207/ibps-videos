import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard } from "../ui";

type SingleTrap = {
  num: string;
  expr: string;
  wrong: string;
  fix: string;
  why: string;
  showFix: boolean;
};

export const S20_TrapsPart2: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached } = useSceneTiming(f, 19);

  const inIntro = !reached("t6_w");

  let current: SingleTrap | null = null;
  if (reached("t10_w")) {
    current = {
      num: "TRAP 10 OF 10 • TIME EGO",
      expr: "Stuck > 60s on One Question?",
      wrong: "Keep fighting for 3 minutes out of ego ❌",
      fix: "HARD SKIP at 60s ⟶ Grab 3 easy marks elsewhere ✓",
      why: "One wrong guess costs −0.25; ego costs 3 full marks!",
      showFix: reached("t10_r"),
    };
  } else if (reached("t9_w")) {
    current = {
      num: "TRAP 09 OF 10 • TIGHT OPTIONS",
      expr: "Options: 398,  401,  404",
      wrong: "Rough-round early when gap is only 2–3 ❌",
      fix: "Check option gap FIRST ⟶ calculate closely! ✓",
      why: "Tight options punish sloppy rounding with negative marks!",
      showFix: reached("t9_r"),
    };
  } else if (reached("t8_w")) {
    current = {
      num: "TRAP 08 OF 10 • WRONG SHORTCUT",
      expr: "99 × 99 = ?",
      wrong: "100² − 1² = 9,999 ❌ (Both are −1, not ±1!)",
      fix: "Near-100 Square: (99−1) | 01 = 9,801 ✓",
      why: "Difference of squares ONLY fits opposite pairs (101 × 99)!",
      showFix: reached("t8_r"),
    };
  } else if (reached("t7_w")) {
    current = {
      num: "TRAP 07 OF 10 • SUCCESSIVE % SHIFT",
      expr: "+25% then −25% on 100",
      wrong: "Expecting 100 back again (0% change) ❌",
      fix: "100 ⟶ 125 ⟶ 125 − 31.25 = 93.75  (−6.25% Net!) ✓",
      why: "Second −25% cuts from the NEW higher base 125!",
      showFix: reached("t7_r"),
    };
  } else if (reached("t6_w")) {
    current = {
      num: "TRAP 06 OF 10 • SAME BASE POWERS",
      expr: "2³ × 2² = ?",
      wrong: "(2×2)^(3+2) = 4⁵ ❌ (Multiplied bases!)",
      fix: "Keep base 2, ADD powers: 2^(3+2) = 2⁵ = 32 ✓",
      why: "Same-base multiplication NEVER multiplies the base!",
      showFix: reached("t6_r"),
    };
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inIntro && (
        <ConceptStage
          badge="MODULE 2C • TRAP SHIELD (TRAPS 6–10)"
          title="5 High-Danger Traps: Powers, Base Shifts & Time Ego"
          meaning="Revealed 1 trap at a time — master the mistake first ❌, then lock in the exam-saving habit ✓!"
          accent={C.gold}
          points={[
            { badge: "SCORE SHIELD", text: "Avoiding these 5 traps saves 3 to 5 precious marks in every exam", visible: true, active: true, tone: "gold" },
          ]}
        />
      )}

      {current && (
        <GlowCard
          active
          emeraldGlow={current.showFix}
          accent={current.showFix ? C.emerald : C.coral}
          style={{ padding: "34px 40px", display: "flex", flexDirection: "column", gap: 20 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 900, color: "#FFFFFF", background: current.showFix ? C.emerald : C.coral, padding: "6px 14px", borderRadius: 9 }}>
              {current.num}
            </span>
            <span style={{ fontSize: 16, fontWeight: 800, color: C.sub }}>{current.why}</span>
          </div>

          <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.ink, textAlign: "center", padding: "6px 0" }}>
            {current.expr}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: current.showFix ? "1fr 1fr" : "1fr", gap: 20 }}>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.coral, background: C.coralSoft, border: `2px solid ${C.coral}55`, padding: "18px 22px", borderRadius: 14, textAlign: "center" }}>
              TEMPTING TRAP: {current.wrong}
            </div>

            {current.showFix && (
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, border: `2px solid ${C.emerald}`, padding: "18px 22px", borderRadius: 14, textAlign: "center" }}>
                EXACT FIX: {current.fix}
              </div>
            )}
          </div>
        </GlowCard>
      )}
    </div>
  );
};
