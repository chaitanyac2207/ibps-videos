import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S18_Surds: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 17);

  const inConcept = !reached("rule_1");
  const inRules = reached("rule_1") && !reached("conj_q");
  const inConj = reached("conj_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  const rules = [
    { cue: "rule_1", n: "RULE 1 • SQUARE CANCEL", formula: "(√a)² = a", ex: "(√7)² = 7 ✓  (Root & Square cancel)", c: C.teal },
    { cue: "rule_2", n: "RULE 2 • COMBINE MULTIPLY", formula: "√a × √b = √(ab)", ex: "√12 × √3 = √36 = 6 ✓", c: C.gold },
    { cue: "rule_3", n: "RULE 3 • COMBINE DIVIDE", formula: "√a ÷ √b = √(a ÷ b)", ex: "√72 ÷ √2 = √36 = 6 ✓", c: C.sky },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="WHAT IS A SURD?"
          title="An Unfinished Root That Never Simplifies to a Whole Number"
          meaning="√9 = 3 or √25 = 5 are clean whole numbers (NOT surds). Roots like √2, √3, √5, √12 are Surds!"
          accent={C.gold}
          points={[
            { badge: "NOT SURD", text: "√9 = 3,  √25 = 5  (Clean whole numbers)", visible: true, tone: "emerald" },
            { badge: "SURDS", text: "√2, √3, √5, √12  (Don't compute decimals — use the 4 clean surd rules!)", visible: true, active: true, tone: "gold" },
          ]}
        />
      )}

      {inRules && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          {rules.map((r) =>
            reached(r.cue) ? (
              <GlowCard key={r.n} active={activeCue === r.cue} accent={r.c} style={{ padding: "26px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}>
                <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: r.c, padding: "4px 12px", borderRadius: 8 }}>{r.n}</span>
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, background: C.rowBg, padding: "14px 12px", borderRadius: 12, border: `1px solid ${C.border}`, textAlign: "center" }}>
                  {r.formula}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, textAlign: "center" }}>
                  {r.ex}
                </div>
              </GlowCard>
            ) : (
              <div key={r.n} />
            )
          )}
        </div>
      )}

      {inConj && (
        <MathTraceBoard
          tag="RULE 4 • CONJUGATE PAIR COLLAPSE"
          question="(√5 + √3)(√5 − √3) = ?"
          tagColor={C.gold}
          greenGlow={reached("conj_ans")}
          note="Same two terms with opposite + and − signs = Conjugate Pair! Uses a² − b²."
          steps={[
            { label: "STEP 1 • SPOT", expr: "(a + b)(a − b) = a² − b²  with a = √5, b = √3", visible: reached("conj_q"), active: activeCue === "conj_q", tone: "gold" },
            { label: "STEP 2 • SQUARE", expr: "(√5)² − (√3)²   (Both square roots vanish cleanly!)", visible: reached("conj_s1"), active: activeCue === "conj_s1", tone: "teal" },
            { label: "FINAL ANSWER", expr: "5 − 3 = 2  ✓", visible: reached("conj_ans"), active: activeCue === "conj_ans", isAnswer: true },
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
            promptText="1) √98 ÷ √2 = ?      |      2) (√5 + √3)(√5 − √3) = ?"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>√98 ÷ √2 = ?</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  √(98 ÷ 2) = √49 = 7 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 8 }}>(√5 + √3)(√5 − √3) = ?</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  (√5)² − (√3)² = 5 − 3 = 2 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
