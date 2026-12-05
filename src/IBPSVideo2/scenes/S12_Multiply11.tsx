import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S12_Multiply11: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 11);

  const inConcept = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_q");
  const inEx2 = reached("ex2_q") && !reached("ex3_q");
  const inEx3 = reached("ex3_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="2-SECOND MULTIPLY BY 11"
          title="Write Outer Digits, Sum Neighbor Pairs Inside!"
          meaning="Why does this work? Because 11 × N = 10N + N! Shifting N left by one place and adding creates neighbor sums down the middle."
          accent={C.gold}
          points={[
            { badge: "THE RULE", text: "First Digit  |  Sum Adjacent Pairs  |  Last Digit", visible: reached("what_11"), active: activeCue === "what_11", tone: "gold" },
            { badge: "ALGEBRA PROOF", text: "45 × 11 = 450 + 45  ⟶  Middle tens digit sees 4 + 5 = 9!", visible: reached("why_11"), active: activeCue === "why_11", tone: "teal" },
          ]}
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="EXAMPLE 1 • NO CARRY (SIMPLEST CASE)"
          question="45 × 11 = ?"
          tagColor={C.teal}
          greenGlow={reached("ex1_ans")}
          steps={[
            { label: "NEIGHBOR SUM", expr: "4   |   (4 + 5 = 9)   |   5", visible: reached("ex1_ans"), active: true, tone: "teal" },
            { label: "ANSWER", expr: "= 495 ✓", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx2 && (
        <MathTraceBoard
          tag="EXAMPLE 2 • HANDLE A CARRY CLEANLY"
          question="86 × 11 = ?"
          tagColor={C.gold}
          greenGlow={reached("ex2_ans")}
          note="When a neighbor sum hits ≥ 10, write the units digit and carry 1 left!"
          steps={[
            { label: "SUM PAIR", expr: "8   |   (8 + 6 = 14)   |   6   ⟶   carry 1 to left 8", visible: reached("ex2_ans"), active: true, tone: "gold" },
            { label: "ANSWER", expr: "(8 + 1) | 4 | 6   =   946 ✓", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx3 && (
        <MathTraceBoard
          tag="EXAMPLE 3 • 3-DIGIT CHAIN RULE"
          question="352 × 11   &   243 × 11"
          tagColor={C.sky}
          greenGlow={reached("ex3_ans")}
          steps={[
            { label: "352 × 11", expr: "3  |  (3+5=8)  |  (5+2=7)  |  2   =   3,872 ✓", visible: reached("ex3_ans"), active: true, tone: "sky" },
            { label: "243 × 11", expr: "2  |  (2+4=6)  |  (4+3=7)  |  3   =   2,673 ✓", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", isAnswer: true },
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
            promptText="1) 86 × 11 = ?      |      2) 352 × 11 = ?"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>86 × 11 = ?</div>
              {reached("ans_1") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>946 ✓</div>}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>352 × 11 = ?</div>
              {reached("ans_2") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>3,872 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
