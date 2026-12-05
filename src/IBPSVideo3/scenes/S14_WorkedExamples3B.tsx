import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S14_WorkedExamples3B: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 13);

  const inIntro = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_q");
  const inEx2 = reached("ex2_q") && !reached("ex3_q");
  const inEx3 = reached("ex3_q") && !reached("ex4_q");
  const inEx4 = reached("ex4_q") && !reached("ex5_q");
  const inEx5 = reached("ex5_q") && !reached("ex6_q");
  const inEx6 = reached("ex6_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inIntro && (
        <ConceptStage
          badge="MODULE 3B • FULL EXAM TRACES"
          title="6 Approximation Exam Traces — Step by Step With Exact Proof"
          meaning="We solve one approximation problem at a time and verify every estimate against the true exact calculator result!"
          accent={C.gold}
          points={[
            { badge: "FOCUS", text: "Only one question fills the board at a time — calm 25-second pace", visible: true, active: true, tone: "gold" },
            { badge: "PROOF", text: "Compare our friendly estimate vs the exact calculator answer on every trace", visible: true, tone: "emerald" },
          ]}
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="TRACE 1 • DIVISION + PRODUCT"
          question="1,599.8 ÷ 15.9 + 24.9 × 3.1 ≈ ?"
          tagColor={C.teal}
          greenGlow={reached("ex1_ans")}
          steps={[
            { label: "STEP 1 • ROUND", expr: "1,600 ÷ 16 + 25 × 3   ⟶   100 + 75", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", tone: "teal" },
            { label: "ESTIMATE vs EXACT", expr: "Estimate = 175 ✓     |     Exact calculator = 177.8", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx2 && (
        <MathTraceBoard
          tag="TRACE 2 • ROOT BENCHMARK"
          question="√8,100.9 + 17.98 × 7.9 ≈ ?"
          tagColor={C.sky}
          greenGlow={reached("ex2_ans")}
          note="Recall 90² = 8,100 immediately — zero calculation needed on √8,100.9!"
          steps={[
            { label: "STEP 1 • ROUND", expr: "90 + (18 × 8)   ⟶   90 + 144", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", tone: "sky" },
            { label: "ESTIMATE vs EXACT", expr: "Estimate = 234 ✓     |     Exact calculator = 232.0", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx3 && (
        <MathTraceBoard
          tag="TRACE 3 • CLEAN PERCENT SWAP"
          question="35.02% of 799.7 − 14.9 × 4.1 ≈ ?"
          tagColor={C.gold}
          greenGlow={reached("ex3_ans")}
          steps={[
            { label: "STEP 1 • ROUND", expr: "(35% of 800) − (15 × 4)   ⟶   (35 × 8) − 60 = 280 − 60", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", tone: "gold" },
            { label: "ESTIMATE vs EXACT", expr: "Estimate = 220 ✓     |     Exact calculator = 219.0  (Only 1 apart!)", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx4 && (
        <MathTraceBoard
          tag="TRACE 4 • BALANCED +0.1 / −0.1 PAIR"
          question="48.9 × 11.1 − 399.7 ÷ 7.9 ≈ ?"
          tagColor={C.teal}
          greenGlow={reached("ex4_ans")}
          steps={[
            { label: "STEP 1 • ROUND", expr: "49 × 11 (= 490 + 49 = 539)  −  (400 ÷ 8 = 50)", visible: reached("ex4_ans"), active: activeCue === "ex4_ans", tone: "teal" },
            { label: "ESTIMATE vs EXACT", expr: "Estimate = 539 − 50 = 489 ✓     |     Exact calculator = 492.2", visible: reached("ex4_ans"), active: activeCue === "ex4_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx5 && (
        <MathTraceBoard
          tag="TRACE 5 • LEVEL 5 ERROR BALANCE"
          question="14.98% of 1,201 + 9.9 × 20.2 ≈ ?"
          tagColor={C.emerald}
          greenGlow={reached("ex5_ans")}
          steps={[
            { label: "STEP 1 • ROUND", expr: "15% of 1,200 (= 180)  +  10 × 20 (= 200)", visible: reached("ex5_ans"), active: activeCue === "ex5_ans", tone: "teal" },
            { label: "ESTIMATE vs EXACT", expr: "Estimate = 380 ✓     |     Exact = 379.9  (0.03% error!!)", visible: reached("ex5_ans"), active: activeCue === "ex5_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx6 && (
        <MathTraceBoard
          tag="TRACE 6 • ROUND TO DIVISIBLE MULTIPLE"
          question="3/7 of 497 + 5/9 of 1,079 ≈ ?"
          tagColor={C.gold}
          greenGlow={reached("ex6_ans")}
          note="Note: 497 is ALREADY exact multiple of 7 (7 × 71)! Round 1,079 ⟶ 1,080 (÷9 = 120)."
          steps={[
            { label: "STEP 1 • DIV 1ST", expr: "(497 ÷ 7)×3 = 71×3 = 213   |   (1,080 ÷ 9)×5 = 120×5 = 600", visible: reached("ex6_ans"), active: activeCue === "ex6_ans", tone: "gold" },
            { label: "ESTIMATE vs EXACT", expr: "Estimate = 813 ✓     |     Exact calculator = 812.4", visible: reached("ex6_ans"), active: activeCue === "ex6_ans", isAnswer: true },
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
            promptText="1) 9.98 × 30.1 + 199.7 ≈ ?      |      2) 4,999 ÷ 24.9 − 7.1 × 9.9 ≈ ?"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 8 }}>9.98 × 30.1 + 199.7 ≈ ?</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  10 × 30 + 200 = 500 ✓  (Exact: 500.1)
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 8 }}>4,999 ÷ 24.9 − 7.1 × 9.9 ≈ ?</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  5,000 ÷ 25 − 7 × 10 = 200 − 70 = 130 ✓  (Exact: 130.5)
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
