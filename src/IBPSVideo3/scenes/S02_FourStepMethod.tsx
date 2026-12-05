import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S02_FourStepMethod: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 1);

  const inConcept = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_q");
  const inEx2 = reached("ex2_q") && !reached("ex3_s1");
  const inEx3 = reached("ex3_s1") && !reached("ex4_q");
  const inEx4 = reached("ex4_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="WHAT IS SIMPLIFICATION?"
          title="Never Multiply Blindly Left-to-Right — Follow 4 Clean Steps"
          meaning="Before touching your pen, spend 2 seconds spotting friendly partners (25, 100, 1000) and common factors."
          accent={C.gold}
          points={[
            { badge: "1. SCAN", text: "Spot 25, 100, 1,000, squares & divisible pairs first", visible: reached("step_1"), active: activeCue === "step_1", tone: "teal" },
            { badge: "2. GROUP", text: "Pair partners that make zeroes (e.g. 125 × 8 = 1,000)", visible: reached("step_2"), active: activeCue === "step_2", tone: "gold" },
            { badge: "3. CANCEL", text: "Divide common top/bottom factors before multiplying", visible: reached("step_3"), active: activeCue === "step_3", tone: "sky" },
            { badge: "4. CALCULATE", text: "Finish remaining tiny numbers in clean BODMAS order", visible: reached("step_4"), active: activeCue === "step_4", tone: "emerald" },
          ]}
          rightVisual={
            <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%" }}>
              <div style={{ background: C.coralSoft, border: `1.5px solid ${C.coral}55`, borderRadius: 14, padding: "14px 18px" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>SLOW HABIT ❌</div>
                <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.ink, marginTop: 4 }}>125 × 16 ⟶ 2,000 × 5</div>
              </div>
              <div style={{ background: C.emeraldSoft, border: `1.5px solid ${C.emerald}70`, borderRadius: 14, padding: "14px 18px" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>4-STEP HABIT ✓</div>
                <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.ink, marginTop: 4 }}>(125 × 8) × (2 × 5) = 10,000</div>
              </div>
            </div>
          }
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="EXAMPLE 1 • GROUP FOR ZEROES"
          question="125 × 16 × 5 = ?"
          tagColor={C.gold}
          greenGlow={reached("ex1_ans")}
          note="Notice multiplication order never changes the product (a × b = b × a)."
          steps={[
            { label: "STEP 1 • SCAN", expr: "125 needs partner 8! Split 16 into 8 × 2", visible: reached("ex1_s1"), active: activeCue === "ex1_s1", tone: "teal" },
            { label: "STEP 2 • GROUP", expr: "(125 × 8) × (2 × 5)  ⟶  1,000 × 10", visible: reached("ex1_s2"), active: activeCue === "ex1_s2", tone: "gold" },
            { label: "FINAL ANSWER", expr: "= 10,000  ✓  (Solved purely mentally!)", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx2 && (
        <MathTraceBoard
          tag="EXAMPLE 2 • CANCEL BEFORE MULTIPLY"
          question="(84 × 45) ÷ (63 × 15) = ?"
          tagColor={C.sky}
          greenGlow={reached("ex2_ans")}
          note="Never blow numbers up first (84 × 45 = 3,780 wastes time!). Shrink vertically first."
          steps={[
            { label: "STEP 1 • CANCEL", expr: "84/63 (÷21) = 4/3   |   45/15 = 3", visible: reached("ex2_s1"), active: activeCue === "ex2_s1", tone: "sky" },
            { label: "FINAL ANSWER", expr: "(4 / 3) × 3  ⟶  3 cancels  ⟶  4  ✓", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx3 && (
        <MathTraceBoard
          tag="EXAMPLE 3 • DIVIDE-FIRST SHORTCUT"
          question="36 × 25 ÷ 9 = ?"
          tagColor={C.teal}
          greenGlow={reached("ex3_ans")}
          note="When ÷ and × appear together cleanly, divide the matching factor first to keep numbers tiny."
          steps={[
            { label: "STEP 1 • DIVIDE", expr: "(36 ÷ 9) × 25  ⟶  4 × 25", visible: reached("ex3_s1"), active: activeCue === "ex3_s1", tone: "teal" },
            { label: "FINAL ANSWER", expr: "4 × 25 = 100  ✓", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx4 && (
        <MathTraceBoard
          tag="EXAMPLE 4 • LEVEL 2 PRELIMS CHAIN"
          question="(25 × 48) ÷ 30 + 19² = ?"
          tagColor={C.emerald}
          greenGlow={reached("ex4_ans")}
          note="Use Video 2 memory base: 19² = 361 instantly without multiplying."
          steps={[
            { label: "STEP 1 • BLOCKS", expr: "(25 × 48) ÷ 30 = 1,200 ÷ 30 = 40   |   19² = 361", visible: reached("ex4_s1"), active: activeCue === "ex4_s1", tone: "gold" },
            { label: "FINAL ANSWER", expr: "40 + 361 = 401  ✓", visible: reached("ex4_ans"), active: activeCue === "ex4_ans", isAnswer: true },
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
            promptText="Q1: 125 × 16 × 5      |      Q2: 36 × 25 ÷ 9"
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>125 × 16 × 5 = ?</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  (125 × 8) × (2 × 5) = 10,000 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>36 × 25 ÷ 9 = ?</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  (36 ÷ 9) × 25 = 4 × 25 = 100 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
