import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard } from "../ui";

export const S08_ExamLink3A: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 7);

  const inIntro = !reached("q1_q");
  const inQ1 = reached("q1_q") && !reached("q2_q");
  const inQ2 = reached("q2_q") && !reached("q3_q");
  const inQ3 = reached("q3_q") && !reached("q4_q");
  const inQ4 = reached("q4_q") && !reached("q5_q");
  const inQ5 = reached("q5_q") && !reached("wrap_3a");
  const inWrap = reached("wrap_3a");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inIntro && (
        <ConceptStage
          badge="MODULE 3A • REAL EXAM LINK"
          title="5 Exam Questions Solved Calmly — One Question At a Time"
          meaning="Every tool we learned in Part 3A (Squares, Fractions, Divide-First & Root Shortcuts) now works together!"
          accent={C.gold}
          points={[
            { badge: "Q1 – Q5", text: "Each question fills the center board alone with zero distractions", visible: true, active: true, tone: "gold" },
            { badge: "WORKSHEET", text: "Levels 1 & 2 (50 verified questions) match this exact difficulty", visible: true, tone: "teal" },
          ]}
        />
      )}

      {inQ1 && (
        <MathTraceBoard
          tag="EXAM Q1 • MEMORY SQUARE + SPLIT ×15"
          question="(1,296 ÷ 36) × 15 + 17² − 140 = ?"
          tagColor={C.teal}
          greenGlow={reached("q1_ans")}
          steps={[
            { label: "STEP 1 • RECALL", expr: "36² = 1,296 ⟶ 36  |  36×15 = 360+180 = 540  |  17² = 289", visible: reached("q1_s1"), active: activeCue === "q1_s1", tone: "teal" },
            { label: "FINAL ANSWER", expr: "540 + 289 − 140 = 829 − 140 = 689  ✓", visible: reached("q1_ans"), active: activeCue === "q1_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ2 && (
        <MathTraceBoard
          tag="EXAM Q2 • FRIENDLY FRACTIONS"
          question="125% of 640 − 87.5% of 480 = ?"
          tagColor={C.gold}
          greenGlow={reached("q2_ans")}
          steps={[
            { label: "STEP 1 • SWAP", expr: "125% = 5/4  |  87.5% = 7/8", visible: reached("q2_q"), active: activeCue === "q2_q", tone: "gold" },
            { label: "FINAL ANSWER", expr: "(5/4 × 640) − (7/8 × 480) = 800 − 420 = 380  ✓", visible: reached("q2_ans"), active: activeCue === "q2_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ3 && (
        <MathTraceBoard
          tag="EXAM Q3 • DIVIDE-FIRST CHAIN"
          question="5/12 of 960 + 7/15 of 450 − 2/3 of 540 = ?"
          tagColor={C.sky}
          greenGlow={reached("q3_ans")}
          steps={[
            { label: "STEP 1 • DIV 1ST", expr: "(960÷12)×5 = 400  |  (450÷15)×7 = 210  |  (540÷3)×2 = 360", visible: reached("q3_s1"), active: activeCue === "q3_s1", tone: "sky" },
            { label: "FINAL ANSWER", expr: "400 + 210 − 360 = 610 − 360 = 250  ✓", visible: reached("q3_ans"), active: activeCue === "q3_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ4 && (
        <MathTraceBoard
          tag="EXAM Q4 • VIDEO 2 ROOT SHORTCUTS"
          question="√4,225 + ∛5,832 + 12² = ?"
          tagColor={C.teal}
          greenGlow={reached("q4_ans")}
          steps={[
            { label: "STEP 1 • √4,225", expr: "Ends 25 (⟶ 5) & 42 = 6 × 7  ⟶  √4,225 = 65", visible: reached("q4_s1"), active: activeCue === "q4_s1", tone: "teal" },
            { label: "STEP 2 • ∛5,832", expr: "Ends 2 (unit = 8), cover 3 digits: 1³ < 5 < 2³ (tens = 1)  ⟶  18", visible: reached("q4_s2"), active: activeCue === "q4_s2", tone: "gold" },
            { label: "FINAL ANSWER", expr: "65 + 18 + 144 = 227  ✓", visible: reached("q4_ans"), active: activeCue === "q4_ans", isAnswer: true },
          ]}
        />
      )}

      {inQ5 && (
        <MathTraceBoard
          tag="BONUS Q5 • LEFT-TO-RIGHT DISCIPLINE"
          question="3,600 ÷ 15 ÷ 8 × 5 = ?"
          tagColor={C.coral}
          greenGlow={reached("q5_ans")}
          note="When ÷ and × appear in a row without brackets, always go strictly LEFT to RIGHT."
          steps={[
            { label: "FINAL ANSWER", expr: "(3,600 ÷ 15) ÷ 8 × 5 = 240 ÷ 8 × 5 = 30 × 5 = 150  ✓", visible: reached("q5_ans"), active: activeCue === "q5_ans", isAnswer: true },
          ]}
        />
      )}

      {inWrap && (
        <GlowCard emeraldGlow active accent={C.emerald} style={{ padding: "36px 42px", textAlign: "center", display: "flex", flexDirection: "column", gap: 16 }}>
          <span style={{ alignSelf: "center", fontSize: 13.5, fontWeight: 900, color: "#FFFFFF", background: C.emerald, padding: "6px 16px", borderRadius: 10 }}>
            PART 3A COMPLETE!
          </span>
          <div style={{ fontSize: 34, fontWeight: 900, color: C.ink }}>
            Practice Companion Worksheet Levels 1 &amp; 2 (50 Qs)
          </div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.teal }}>
            Up Next ⟶ Module 3B: Approximation &amp; Error Control
          </div>
        </GlowCard>
      )}
    </div>
  );
};
