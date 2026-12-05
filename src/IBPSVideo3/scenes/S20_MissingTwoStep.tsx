import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S20_MissingTwoStep: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 19);

  const inConcept = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_q");
  const inEx2 = reached("ex2_q") && !reached("ex3_ans");
  const inBonus = reached("ex3_ans") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="MAINS • WHAT DOES '35% OF ? = 70' MEAN?"
          title="Unlock '?' Inside Percentages With Either of 2 Clean Methods"
          meaning="First solve the known side to a clean number. Then scale back to 100% — either by Unitary 1% OR Fraction Flip!"
          accent={C.gold}
          points={[
            { badge: "METHOD 1 • 1% RULE", text: "35% = 70  ⟶  1% = 70 ÷ 35 = 2  ⟶  100% = 2 × 100 = 200 ✓", visible: reached("concept_m2"), active: true, tone: "teal" },
            { badge: "METHOD 2 • DIVIDE", text: "0.35 × ? = 70  ⟶  ? = 70 ÷ 0.35 = 7,000 ÷ 35 = 200 ✓", visible: reached("concept_m2"), tone: "gold" },
          ]}
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="TRACE 1 • TWO-STEP % UNLOCK"
          question="35% of ? = 1,260 ÷ 18"
          tagColor={C.gold}
          greenGlow={reached("ex1_ans")}
          steps={[
            { label: "STEP 1 • RIGHT SIDE", expr: "1,260 ÷ 18 = 70   ⟹   35% of ? = 70", visible: reached("ex1_s1"), active: activeCue === "ex1_s1", tone: "teal" },
            { label: "STEP 2 • UNLOCK ?", expr: "1% = 2 ⟶ 100% = 200  (or 70 ÷ 0.35 = 200)  ✓", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx2 && (
        <MathTraceBoard
          tag="TRACE 2 • FRACTION FLIP REVERSE"
          question="12.5% of ? = 3/8 of 640"
          tagColor={C.teal}
          greenGlow={reached("ex2_ans")}
          steps={[
            { label: "STEP 1 • BOTH SIDES", expr: "Right: (640 ÷ 8)×3 = 240   |   Left: 12.5% = 1/8   ⟶   (1/8)×? = 240", visible: reached("ex2_s1"), active: activeCue === "ex2_s1", tone: "teal" },
            { label: "STEP 2 • FLIP ×8", expr: "? = 240 × 8 = 1,920  ✓", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", isAnswer: true },
          ]}
        />
      )}

      {inBonus && (
        <MathTraceBoard
          tag="TRACES 3, 4 & 5 • SPEED MASTERY DRILL"
          question="T3: 40% of 750 + ? = 3/5 of 900   |   T4: (72÷0.4)×? = 900   |   T5: 2^? × 8² = 2¹³"
          tagColor={C.sky}
          greenGlow={reached("ex4_ans")}
          steps={[
            { label: "TRACE 3 • ANSWER", expr: "300 + ? = 540   ⟶   ? = 240  ✓", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", tone: "teal" },
            { label: "TRACE 4 • DECIMAL", expr: "(72÷0.4 = 180) × ? = 900   ⟶   ? = 5  ✓", visible: reached("ex4_ans"), active: activeCue === "ex4_ans", tone: "gold" },
            { label: "TRACE 5 • EXPONENT", expr: "8² = (2³)² = 2⁶   ⟶   ? + 6 = 13   ⟶   ? = 7  ✓", visible: reached("ex4_ans"), active: activeCue === "ex4_ans", isAnswer: true },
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
            promptText="1) 20% of ? = 3/5 of 250      |      2) ? ÷ 15 = 25% of 360 − 30"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 8 }}>20% of ? = 3/5 of 250</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  (1/5) × ? = 150 ⟶ ? = 750 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 8 }}>? ÷ 15 = 25% of 360 − 30</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  ? ÷ 15 = 90 − 30 = 60 ⟶ ? = 900 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
