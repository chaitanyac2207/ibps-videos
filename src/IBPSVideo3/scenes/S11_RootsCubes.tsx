import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S11_RootsCubes: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 10);

  const inBracket = !reached("concept_gap");
  const inFormula = reached("concept_gap") && !reached("ex2_q");
  const inExample = reached("ex2_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_fin");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inBracket && (
        <ConceptStage
          badge="RULE 2 • NEAREST PERFECT SQUARE & CUBE"
          title="Never Long-Divide Non-Perfect Roots — Bracket Them!"
          meaning="Recall Video 2 perfect squares & cubes, find the closest benchmark, and snap directly."
          accent={C.teal}
          points={[
            { badge: "NEAREST √", text: "49² = 2,401   ⟹   √2,410 ≈ 49 ✓  (Super close to 2,401!)", visible: reached("ex1_sq"), active: activeCue === "ex1_sq", tone: "teal" },
            { badge: "NEAREST ∛", text: "15³ = 3,375  ⟹  ∛3,370 ≈ 15 ✓   |   13³ = 2,197  ⟹  ∛2,196 ≈ 13 ✓", visible: reached("ex1_cu"), active: activeCue === "ex1_cu", tone: "gold" },
          ]}
        />
      )}

      {inFormula && (
        <ConceptStage
          badge="PRO TRICK • WHEN A ROOT SITS BETWEEN TWO SQUARES"
          title="The Linear Gap Formula:  √(N² − g) ≈ N − g / (2N)"
          meaning="Why divide by 2N? Because between N² and (N+1)², the distance is roughly 2N — so each unit step equals 1 / (2N)!"
          accent={C.gold}
          points={[
            { badge: "FORMULA", text: "Find closest square N², measure gap g = |N² − number|, shift by g ÷ (2N)", visible: true, active: true, tone: "gold" },
            { badge: "ACCURACY", text: "Usually accurate to within 0.01–0.05 — strong enough for tightest options!", visible: true, tone: "emerald" },
          ]}
        />
      )}

      {inExample && (
        <MathTraceBoard
          tag="GAP FORMULA TRACE • √7,990"
          question="√7,990 ≈ ?   (Between 89² = 7,921 and 90² = 8,100)"
          tagColor={C.teal}
          greenGlow={reached("ex2_ans")}
          steps={[
            { label: "STEP 1 • GAP g", expr: "Nearest square N² = 90² = 8,100   ⟶   gap g = 8,100 − 7,990 = 110", visible: reached("ex2_s1"), active: activeCue === "ex2_s1", tone: "teal" },
            { label: "STEP 2 • g ÷ (2N)", expr: "2N = 2 × 90 = 180   ⟶   110 ÷ 180 = 11/18 ≈ 0.6", visible: reached("ex2_s2"), active: activeCue === "ex2_s2", tone: "gold" },
            { label: "FINAL ANSWER", expr: "90 − 0.6 = 89.4 ✓   (Calculator: 89.387!)", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", isAnswer: true },
          ]}
        />
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="Estimate:   √2,410 + 15.1² ≈ ?"
          />

          <GlowCard active={reached("ans_fin")} emeraldGlow={reached("ans_fin")} accent={reached("ans_fin") ? C.emerald : C.teal} style={{ padding: "28px 34px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>√2,410 + 15.1² ≈ ?</div>
            {reached("ans_fin") && (
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "14px 18px", borderRadius: 12, border: `1.5px solid ${C.emerald}70` }}>
                √2,410 ≈ 49  &amp;  15.1 ≈ 15   ⟹   49 + 225 = 274 ✓   (Exact: 277.1)
              </div>
            )}
          </GlowCard>
        </div>
      )}
    </div>
  );
};
