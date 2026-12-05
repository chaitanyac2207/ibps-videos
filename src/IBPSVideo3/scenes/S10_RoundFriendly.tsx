import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S10_RoundFriendly: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 9);

  const inConcept = !reached("ex_q");
  const inExample = reached("ex_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_s1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="RULE 1 • WHAT IS A FRIENDLY NUMBER?"
          title="Snap Ugly Decimals to Clean Table & Fraction Neighbors"
          meaning="A friendly number is any close whole number or fraction (0.2–0.3 away) that cuts cleanly inside division or %."
          accent={C.gold}
          points={[
            { badge: "SMALL NUMS", text: "24.98 ⟶ 25   |   15.1 ⟶ 15   |   39.8 ⟶ 40", visible: reached("num_1"), active: activeCue === "num_1", tone: "teal" },
            { badge: "LARGE NUMS", text: "799.7 ⟶ 800   |   639.8 ⟶ 640   (Tiny 0.2–0.3 gap)", visible: reached("num_2"), active: activeCue === "num_2", tone: "sky" },
            { badge: "% SWAPS (A)", text: "24.98% ⟶ 1/4   |   12.48% ⟶ 1/8", visible: reached("pct_1"), active: activeCue === "pct_1", tone: "gold" },
            { badge: "% SWAPS (B)", text: "33.4% ⟶ 1/3   |   16.6% ⟶ 1/6   |   14.3% ⟶ 1/7", visible: reached("pct_2"), active: activeCue === "pct_2", tone: "emerald" },
          ]}
        />
      )}

      {inExample && (
        <MathTraceBoard
          tag="LIVE EXAMPLE • FRIENDLY SWAPS IN ACTION"
          question="24.98% of 639.8 + 15.1² ≈ ?"
          tagColor={C.gold}
          greenGlow={reached("ex_ans")}
          steps={[
            { label: "STEP 1 • ROUND", expr: "(1/4 × 640) + 15²", visible: reached("ex_s1"), active: activeCue === "ex_s1", tone: "gold" },
            { label: "FINAL ANSWER", expr: "160 + 225 = 385  ✓   (Option C matched instantly!)", visible: reached("ex_ans"), active: activeCue === "ex_ans", isAnswer: true },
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
            promptText="Estimate:   12.48% of 801 + 33.4% of 598 ≈ ?"
          />

          <GlowCard active={reached("ans_s1")} emeraldGlow={reached("ans_fin")} accent={reached("ans_fin") ? C.emerald : C.gold} style={{ padding: "26px 32px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>12.48% of 801 + 33.4% of 598 ≈ ?</div>
            {reached("ans_s1") && (
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 800, color: C.sky, background: C.rowBg, padding: "12px 18px", borderRadius: 12, border: `1.5px solid ${C.sky}55` }}>
                Step 1: (1/8 × 800) + (1/3 × 600)
              </div>
            )}
            {reached("ans_fin") && (
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "14px 18px", borderRadius: 12, border: `1.5px solid ${C.emerald}70` }}>
                Final Answer: 100 + 200 = 300 ✓   (True calculator value: 299.7)
              </div>
            )}
          </GlowCard>
        </div>
      )}
    </div>
  );
};
