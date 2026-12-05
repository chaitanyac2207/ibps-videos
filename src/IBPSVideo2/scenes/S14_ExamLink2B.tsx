import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, MathTraceBoard } from "../ui";

export const S14_ExamLink2B: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 13);

  const inIntro = !reached("q1_q");
  const inQ1 = reached("q1_q") && !reached("q2_q");
  const inQ2 = reached("q2_q") && !reached("q3_q");
  const inQ3 = reached("q3_q") && !reached("q4_q");
  const inQ4 = reached("q4_q") && !reached("q5_q");
  const inQ5 = reached("q5_q");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inIntro && (
        <ConceptStage
          badge="MODULE 2B • REAL EXAM TRACES"
          title="2A Memory + 2B Fast Methods Solving 5 Real Questions — 1 by 1"
          meaning="Notice how friendly base swaps, % swaps, and fraction table cuts turn multi-step problems into pure mental math!"
          accent={C.gold}
          points={[
            { badge: "PACE", text: "One question at a time on center stage — zero distractions", visible: true, active: true, tone: "gold" },
          ]}
        />
      )}

      {inQ1 && (
        <MathTraceBoard
          tag="EXAM Q1 • FRIENDLY BASE + SQUARE (~18s)"
          question="25 × 36 ÷ 15 + 14² = ?"
          tagColor={C.teal}
          greenGlow={reached("q1_ans")}
          steps={[
            { label: "SWAP ×25", expr: "25 × 36 = 3,600 ÷ 4 = 900   ⟶   900 ÷ 15 = 60", visible: reached("q1_ans"), active: true, tone: "teal" },
            { label: "FINAL ANSWER", expr: "60 + 14² (196) = 256 ✓", visible: reached("q1_ans"), active: activeCue === "q1_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ2 && (
        <MathTraceBoard
          tag="EXAM Q2 • FRACTION EIGHTHS"
          question="12.5% of 480 + 62.5% of 320 = ?"
          tagColor={C.sky}
          greenGlow={reached("q2_ans")}
          steps={[
            { label: "SWAP FRAC", expr: "(1/8 × 480 = 60)   +   (5/8 × 320 = 5 × 40 = 200)", visible: reached("q2_ans"), active: true, tone: "sky" },
            { label: "FINAL ANSWER", expr: "60 + 200 = 260 ✓", visible: reached("q2_ans"), active: activeCue === "q2_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ3 && (
        <MathTraceBoard
          tag="EXAM Q3 • % SWAP HACK"
          question="4/5 of 350 + 36% of 250 = ?"
          tagColor={C.gold}
          greenGlow={reached("q3_ans")}
          steps={[
            { label: "APPLY SWAP", expr: "4 × (350 ÷ 5) = 280   |   36% of 250 = 250% of 36 = 2.5 × 36 = 90", visible: reached("q3_ans"), active: true, tone: "gold" },
            { label: "FINAL ANSWER", expr: "280 + 90 = 370 ✓", visible: reached("q3_ans"), active: activeCue === "q3_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ4 && (
        <MathTraceBoard
          tag="EXAM Q4 • DATA INTERPRETATION GROWTH %"
          question="Revenue grew from ₹480 Cr ⟶ ₹600 Cr. Find % Rise!"
          tagColor={C.emerald}
          greenGlow={reached("q4_ans")}
          steps={[
            { label: "RATIO", expr: "Rise = 600 − 480 = 120   ⟹   120 / 480 = 1 / 4", visible: reached("q4_ans"), active: true, tone: "teal" },
            { label: "INSTANT %", expr: "1 / 4 = 25% ✓  (No long division needed!)", visible: reached("q4_ans"), active: activeCue === "q4_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ5 && (
        <MathTraceBoard
          tag="BONUS Q5 • MAINS MENTAL BREAKDOWN"
          question="17.5% of 640 + 3/8 of 480 − 12² = ?"
          tagColor={C.coral}
          greenGlow={reached("q5_ans")}
          steps={[
            { label: "SPLIT 17.5%", expr: "17.5% = 7 × 2.5% (7/40) ⟶ 7 × 16 = 112   |   3/8 × 480 = 180   |   12² = 144", visible: reached("q5_ans"), active: true, tone: "gold" },
            { label: "FINAL ANSWER", expr: "112 + 180 − 144 = 292 − 144 = 148 ✓  (Purely mental!)", visible: reached("q5_ans"), active: activeCue === "q5_ans", isAnswer: true },
          ]}
        />
      )}
    </div>
  );
};
