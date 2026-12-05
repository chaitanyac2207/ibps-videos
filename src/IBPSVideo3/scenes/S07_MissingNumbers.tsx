import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S07_MissingNumbers: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 6);

  const inConcept = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_s1");
  const inEx2 = reached("ex2_s1") && !reached("ex3_s1");
  const inEx3 = reached("ex3_s1") && !reached("ex4_s1");
  const inEx4 = reached("ex4_s1") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_s1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="WHAT IS '?' & '=' IN EQUATIONS?"
          title="'?' Is a Secret Empty Box & '=' Is a Balanced Scale"
          meaning="First simplify everything you already know on both sides. Then cross the '=' bridge by flipping the operation!"
          accent={C.teal}
          points={[
            { badge: "+  ⟷  −", text: "Plus on one side becomes Minus on the other (and vice versa)", visible: reached("concept_eq"), active: true, tone: "teal" },
            { badge: "×  ⟷  ÷", text: "Multiply becomes Divide (and Divide becomes Multiply)", visible: reached("concept_eq"), tone: "gold" },
            { badge: "√  ⟷  ( )²", text: "Square Root disappears by Squaring the other side!", visible: reached("concept_eq"), tone: "sky" },
          ]}
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="TRACE 1 • PERCENT + CROSS OVER"
          question="45% of 360 + ? = 25% of 880"
          tagColor={C.teal}
          greenGlow={reached("ex1_ans")}
          steps={[
            { label: "STEP 1 • SIMPLIFY", expr: "(9/20 × 360) + ? = (1/4 × 880)   ⟶   162 + ? = 220", visible: reached("ex1_s1"), active: activeCue === "ex1_s1", tone: "teal" },
            { label: "FINAL ANSWER", expr: "Move +162 ⟶ −162:   ? = 220 − 162 = 58  ✓", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx2 && (
        <MathTraceBoard
          tag="TRACE 2 • REVERSE DIVISION"
          question="? ÷ 12 = 48 + 24"
          tagColor={C.gold}
          greenGlow={reached("ex2_ans")}
          steps={[
            { label: "STEP 1 • SIMPLIFY", expr: "? ÷ 12 = 72", visible: reached("ex2_s1"), active: activeCue === "ex2_s1", tone: "gold" },
            { label: "FINAL ANSWER", expr: "Move ÷12 ⟶ ×12:   ? = 72 × 12 = 864  ✓", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx3 && (
        <MathTraceBoard
          tag="TRACE 3 • '?' INSIDE SQUARE ROOT"
          question="√? × 12 = 144"
          tagColor={C.sky}
          greenGlow={reached("ex3_ans")}
          steps={[
            { label: "STEP 1 • DIVIDE", expr: "√? = 144 ÷ 12 = 12", visible: reached("ex3_s1"), active: activeCue === "ex3_s1", tone: "sky" },
            { label: "FINAL ANSWER", expr: "Square both sides:   ? = 12² = 144  ✓", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx4 && (
        <MathTraceBoard
          tag="TRACE 4 • '?' IN THE EXPONENT"
          question="2^? × 4³ = 2¹¹"
          tagColor={C.gold}
          greenGlow={reached("ex4_ans")}
          steps={[
            { label: "STEP 1 • SAME BASE", expr: "Convert base 4 = 2²  ⟶  4³ = (2²)³ = 2⁶", visible: reached("ex4_s1"), active: activeCue === "ex4_s1", tone: "gold" },
            { label: "FINAL ANSWER", expr: "2^(? + 6) = 2¹¹   ⟶   ? + 6 = 11   ⟶   ? = 5  ✓", visible: reached("ex4_ans"), active: activeCue === "ex4_ans", isAnswer: true },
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
            promptText="Solve for ?:   ? × 15 = 25% of 1,200 − 30"
          />

          <GlowCard active={reached("ans_s1")} emeraldGlow={reached("ans_fin")} accent={reached("ans_fin") ? C.emerald : C.teal} style={{ padding: "26px 32px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>? × 15 = 25% of 1,200 − 30</div>
            {reached("ans_s1") && (
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.sky, background: C.rowBg, padding: "12px 18px", borderRadius: 12, border: `1.5px solid ${C.sky}55` }}>
                Step 1: 25% of 1,200 = 300  ⟶  300 − 30 = 270
              </div>
            )}
            {reached("ans_fin") && (
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "14px 18px", borderRadius: 12, border: `1.5px solid ${C.emerald}70` }}>
                Step 2: ? = 270 ÷ 15 = 18  ✓
              </div>
            )}
          </GlowCard>
        </div>
      )}
    </div>
  );
};
