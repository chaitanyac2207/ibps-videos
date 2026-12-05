import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S04_Identities: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 3);

  const inConcept1 = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_s1");
  const inEx2 = reached("ex2_s1") && !reached("concept_id2");
  const inConcept2 = reached("concept_id2") && !reached("ex3_q");
  const inEx34 = reached("ex3_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept1 && (
        <ConceptStage
          badge="IDENTITY 1 • DIFFERENCE OF SQUARES"
          title="Why a² − b² Never Needs Squaring"
          meaning="a² − b² = (a − b)(a + b). Cut a small b×b square out of a large a×a square — the leftover L-shape folds neatly into a (a−b) × (a+b) rectangle!"
          accent={C.teal}
          points={[
            { badge: "FORMULA", text: "Subtract once (a − b), Add once (a + b), then Multiply", visible: reached("concept_id1"), active: true, tone: "teal" },
            { badge: "NEIGHBORS", text: "When (a − b) = 1 (like 18² − 17²), answer is just a + b!", visible: reached("concept_id1"), tone: "gold" },
          ]}
          rightVisual={
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <svg width={210} height={210} viewBox="0 0 120 120">
                <rect x="8" y="8" width="104" height="104" rx="8" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
                <rect x="74" y="8" width="38" height="38" rx="4" fill={C.coralSoft} stroke={C.coral} strokeDasharray="4 3" strokeWidth="2" />
                <text x="42" y="74" textAnchor="middle" fill={C.ink} fontWeight="900" fontSize="14">a² − b²</text>
                <text x="93" y="31" textAnchor="middle" fill={C.coral} fontWeight="900" fontSize="13">b²</text>
              </svg>
              <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 900, color: C.teal }}>Area = (a − b)(a + b)</div>
            </div>
          }
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="EXAMPLE 1 • a² − b² STEP BY STEP"
          question="87² − 13² = ?"
          tagColor={C.teal}
          greenGlow={reached("ex1_ans")}
          note="Rule check: a = 87, b = 13. Zero squaring needed!"
          steps={[
            { label: "STEP 1 • (a−b)(a+b)", expr: "(87 − 13) × (87 + 13)  ⟶  74 × 100", visible: reached("ex1_s1"), active: activeCue === "ex1_s1", tone: "teal" },
            { label: "FINAL ANSWER", expr: "74 × 100 = 7,400  ✓", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx2 && (
        <MathTraceBoard
          tag="EXAMPLE 2 • FAST EXAM COMBOS"
          question="64² − 36²   |   35² − 25²   |   18² − 17²"
          tagColor={C.gold}
          greenGlow={reached("ex2_ans")}
          steps={[
            { label: "64² − 36²", expr: "(64 − 36)(64 + 36) = 28 × 100 = 2,800  ✓", visible: reached("ex2_s1"), active: activeCue === "ex2_s1", tone: "gold" },
            { label: "35² − 25²", expr: "10 × 60 = 600  ✓", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", tone: "teal" },
            { label: "18² − 17²", expr: "1 × (18 + 17) = 35  ✓  (Consecutive square rule!)", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", isAnswer: true },
          ]}
        />
      )}

      {inConcept2 && (
        <ConceptStage
          badge="IDENTITY 2 • SUM & DIFFERENCE SQUARES"
          title="(a ± b)² = a² ± 2ab + b²  (Never Forget 2ab!)"
          meaning="Look at the picture: a square of side (a + b) holds a² and b² PLUS two gold rectangles (ab + ab = 2ab)!"
          accent={C.gold}
          points={[
            { badge: "WHY 2ab?", text: "Saying (a+b)² = a² + b² throws away BOTH gold ab rectangles!", visible: reached("concept_id2"), active: true, tone: "coral" },
            { badge: "EXAM CLUE", text: "Spot a² + b² ± 2ab in reverse and collapse straight into (a ± b)²", visible: reached("concept_id2"), tone: "emerald" },
          ]}
          rightVisual={
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <svg width={210} height={210} viewBox="0 0 120 120">
                <rect x="8" y="8" width="70" height="70" rx="5" fill={C.tealSoft} stroke={C.teal} strokeWidth="2" />
                <rect x="80" y="8" width="32" height="70" rx="5" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
                <rect x="8" y="80" width="70" height="32" rx="5" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
                <rect x="80" y="80" width="32" height="32" rx="5" fill={C.skySoft} stroke={C.sky} strokeWidth="2" />
                <text x="43" y="48" textAnchor="middle" fill={C.ink} fontWeight="900" fontSize="15">a²</text>
                <text x="96" y="48" textAnchor="middle" fill={C.gold} fontWeight="900" fontSize="13">ab</text>
                <text x="43" y="100" textAnchor="middle" fill={C.gold} fontWeight="900" fontSize="13">ab</text>
                <text x="96" y="100" textAnchor="middle" fill={C.sky} fontWeight="900" fontSize="13">b²</text>
              </svg>
              <div style={{ fontFamily: MONO, fontSize: 15, fontWeight: 900, color: C.gold }}>Total = a² + 2ab + b²</div>
            </div>
          }
        />
      )}

      {inEx34 && (
        <MathTraceBoard
          tag="EXAMPLES 3 & 4 • COLLAPSE (a ± b)²"
          question="Ex3: 2.5² + 3.5² + 2(2.5)(3.5)   |   Ex4: 13² + 17² − 2(13)(17)"
          tagColor={C.sky}
          greenGlow={reached("ex4_ans")}
          steps={[
            { label: "EX 3 • SPOT", expr: "Matches a² + b² + 2ab with a = 2.5, b = 3.5", visible: reached("ex3_q"), active: activeCue === "ex3_q", tone: "sky" },
            { label: "EX 3 • ANS", expr: "(2.5 + 3.5)² = 6² = 36  ✓", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", tone: "emerald" },
            { label: "EX 4 • ANS", expr: "Matches (a − b)²  ⟶  (17 − 13)² = 4² = 16  ✓", visible: reached("ex4_ans"), active: activeCue === "ex4_ans", isAnswer: true },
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
            promptText="Q1: (78² − 22²) ÷ 28      |      Q2: (72 + 48)(72 − 48)"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 8 }}>(78² − 22²) ÷ 28 = ?</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  (56 × 100) ÷ 28 = 2 × 100 = 200 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 8 }}>(72 + 48)(72 − 48) = ?</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  120 × 24 = 2,880 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
