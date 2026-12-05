import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S05_Decimals: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 4);

  const inConcept = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_q");
  const inEx23 = reached("ex2_q") && !reached("ex4_q");
  const inEx4 = reached("ex4_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="WHAT IS A DECIMAL?"
          title="Never Guess the Point — Decimals Are Zeroes in Disguise"
          meaning="Digits after the decimal point tell you whether you are dividing by 10, 100, or 1,000."
          accent={C.teal}
          points={[
            { badge: "1 PLACE", text: "0.3 = 3 ÷ 10 (Tenths)   |   2 PLACES: 0.03 = 3 ÷ 100 (Hundredths)", visible: reached("concept_dec"), active: activeCue === "concept_dec", tone: "teal" },
            { badge: "÷ BY < 1", text: "Dividing by a number smaller than 1 ALWAYS gives a BIGGER answer! Example: 10 ÷ 0.5 = 20 halves", visible: reached("concept_dec2"), active: activeCue === "concept_dec2", tone: "gold" },
          ]}
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="RULE 1 & EXAMPLE 1 • MULTIPLY"
          question="1.2 × 0.03 = ?"
          tagColor={C.teal}
          greenGlow={reached("ex1_ans")}
          note="Rule 1: Ignore decimal points while multiplying, then count TOTAL right digits at the end."
          steps={[
            { label: "STEP 1 • STRIP", expr: "12 × 3 = 36", visible: reached("ex1_s1"), active: activeCue === "ex1_s1", tone: "teal" },
            { label: "STEP 2 • COUNT", expr: "1.2 (1 place) + 0.03 (2 places) = 3 total places ⟶ 0.036  ✓", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx23 && (
        <MathTraceBoard
          tag="RULE 2 & EXAMPLES 2–3 • SHIFT DECIMALS IN DIVISION"
          question="Ex2: 7.5 ÷ 0.25   |   Ex3: 1.44 ÷ 0.012"
          tagColor={C.gold}
          greenGlow={reached("ex3_ans")}
          note="Rule 2: Clear the bottom decimal by shifting BOTH top and bottom the same places right!"
          steps={[
            { label: "SHIFT RULE", expr: "Multiply top & bottom by ×10, ×100, or ×1,000 equally", visible: reached("ex2_q"), active: activeCue === "ex2_q", tone: "teal" },
            { label: "EX 2 • SHIFT ×100", expr: "7.5 ÷ 0.25  ⟶  750 ÷ 25 = 30  ✓", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", tone: "gold" },
            { label: "EX 3 • SHIFT ×1000", expr: "1.44 ÷ 0.012  ⟶  1,440 ÷ 12 = 120  ✓", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx4 && (
        <MathTraceBoard
          tag="EXAMPLE 4 • LEVEL 3 EXAM TRACE"
          question="(3.6 × 4.5 × 0.2) ÷ (0.09 × 6) = ?"
          tagColor={C.sky}
          greenGlow={reached("ex4_ans")}
          steps={[
            { label: "BALANCE DIGITS", expr: "Top: 3 places  |  Bottom: 2 places  ⟶  3.24 ÷ 0.54 = 324 ÷ 54", visible: reached("ex4_s1"), active: activeCue === "ex4_s1", tone: "sky" },
            { label: "FINAL ANSWER", expr: "324 ÷ 54 = 6  ✓", visible: reached("ex4_ans"), active: activeCue === "ex4_ans", isAnswer: true },
          ]}
        />
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="1) 0.45×240 + 0.35×360   |   2) 6.4 ÷ 0.8   |   3) 2.5 × 4.8"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 8 }}>0.45×240 + 0.35×360</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  108 + 126 = 234 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.sky} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 8 }}>6.4 ÷ 0.8</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  64 ÷ 8 = 8 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>QUESTION 3</span>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 8 }}>2.5 × 4.8</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  (10 ÷ 4) × 4.8 = 12 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
