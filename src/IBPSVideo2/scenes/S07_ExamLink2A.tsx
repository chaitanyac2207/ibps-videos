import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, MathTraceBoard } from "../ui";

export const S07_ExamLink2A: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 6);

  const inIntro = !reached("q1_q");
  const inQ1 = reached("q1_q") && !reached("q2_q");
  const inQ2 = reached("q2_q") && !reached("q3_q");
  const inQ3 = reached("q3_q") && !reached("q4_q");
  const inQ4 = reached("q4_q");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inIntro && (
        <ConceptStage
          badge="MODULE 2A • REAL EXAM LINK"
          title="4 Real IBPS Questions Where Memory Saves 20 Seconds Each"
          meaning="See how squares, cubes, roots, and fraction conversions eliminate slow rough work completely!"
          accent={C.teal}
          points={[
            { badge: "ONE BY ONE", text: "Each question fills the board calmly on its own — watch how fast recall works", visible: true, active: true, tone: "teal" },
          ]}
        />
      )}

      {inQ1 && (
        <MathTraceBoard
          tag="EXAM Q1 • SIMPLIFICATION (5 SECONDS!)"
          question="√784 + ∛1,728 + 15² = ?"
          tagColor={C.teal}
          greenGlow={reached("q1_ans")}
          note="Paper method takes ~25s; Memory Base takes 5s cleanly!"
          steps={[
            { label: "STEP 1 • RECALL", expr: "√784 = 28     |     ∛1,728 = 12     |     15² = 225", visible: reached("q1_ans"), active: true, tone: "teal" },
            { label: "FINAL ANSWER", expr: "28 + 12 + 225 = 40 + 225 = 265 ✓", visible: reached("q1_ans"), active: activeCue === "q1_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ2 && (
        <MathTraceBoard
          tag="EXAM Q2 • NUMBER SERIES (CUBES + 1)"
          question="2,   9,   28,   65,   126,   ?"
          tagColor={C.gold}
          greenGlow={reached("q2_ans")}
          steps={[
            { label: "PATTERN", expr: "1³+1,   2³+1,   3³+1,   4³+1,   5³+1", visible: reached("q2_ans"), active: true, tone: "gold" },
            { label: "NEXT TERM", expr: "6³ + 1 = 216 + 1 = 217 ✓", visible: reached("q2_ans"), active: activeCue === "q2_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ3 && (
        <MathTraceBoard
          tag="EXAM Q3 • NUMBER SERIES (SQUARES − 1)"
          question="3,   8,   15,   24,   35,   ?"
          tagColor={C.sky}
          greenGlow={reached("q3_ans")}
          steps={[
            { label: "PATTERN", expr: "2²−1,   3²−1,   4²−1,   5²−1,   6²−1", visible: reached("q3_ans"), active: true, tone: "sky" },
            { label: "NEXT TERM", expr: "7² − 1 = 49 − 1 = 48 ✓", visible: reached("q3_ans"), active: activeCue === "q3_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ4 && (
        <MathTraceBoard
          tag="EXAM Q4 • DATA INTERPRETATION % RATIO"
          question="360 is what % of 480?"
          tagColor={C.emerald}
          greenGlow={reached("q4_ans")}
          note="Skip (360 × 100 ÷ 480) completely — cancel to a simple fraction first!"
          steps={[
            { label: "RATIO", expr: "360 / 480  (÷120)  =  3 / 4", visible: reached("q4_ans"), active: true, tone: "teal" },
            { label: "INSTANT %", expr: "From Fraction Table: 3/4 = 75% ✓  (Zero division!)", visible: reached("q4_ans"), active: activeCue === "q4_ans", isAnswer: true },
          ]}
        />
      )}
    </div>
  );
};
