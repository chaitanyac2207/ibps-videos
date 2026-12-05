import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S17_FractionalPowers: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 16);

  const inConcept = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_q");
  const inEx23 = reached("ex2_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="MODULE 3C • WHAT IS a^(m / n)?"
          title="Top Number (m) Raises Power — Bottom Number (n) Takes n-th Root"
          meaning="Always take the n-th Root FIRST (shrink the number), then raise the small result to power m!"
          accent={C.teal}
          points={[
            { badge: "TOP = m", text: "Numerator raises the power (makes numbers bigger)", visible: reached("concept_parts"), active: activeCue === "concept_parts", tone: "gold" },
            { badge: "BOTTOM = n", text: "Denominator takes the n-th root (makes numbers smaller & cleaner!)", visible: reached("concept_parts"), tone: "teal" },
            { badge: "WHY ROOT 1ST", text: "27^(2/3):  ∛27 = 3 ⟶ 3² = 9 ✓  (Doing 27² = 729 then ∛729 wastes 20s!)", visible: reached("concept_why"), active: activeCue === "concept_why", tone: "emerald" },
          ]}
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="EXAMPLE 1 • FRACTIONAL POWERS SUM"
          question="27^(2/3) + 16^(3/4) = ?"
          tagColor={C.teal}
          greenGlow={reached("ex1_ans")}
          steps={[
            { label: "TERM 1 • 27^(2/3)", expr: "Bottom 3 ⟶ ∛27 = 3   |   Top 2 ⟶ 3² = 9 ✓", visible: reached("ex1_s1"), active: activeCue === "ex1_s1", tone: "teal" },
            { label: "TERM 2 & SUM", expr: "⁴√16 = 2  ⟶  2³ = 8 ✓     ⟹     9 + 8 = 17 ✓", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx23 && (
        <MathTraceBoard
          tag="EXAMPLES 2 & 3 • NEGATIVE FRACTIONAL POWERS & FLIPS"
          question="Ex2: 32^(−2/5)     |     Ex3: (1/2)⁻³  &  5⁻² × 5⁴"
          tagColor={C.gold}
          greenGlow={reached("ex3_ans")}
          steps={[
            { label: "RULE • NEGATIVE", expr: "Ignore minus while doing root & power — simply Flip 1/(result) at the end!", visible: reached("ex2_q"), active: activeCue === "ex2_q", tone: "sky" },
            { label: "EX 2 • 32^(−2/5)", expr: "⁵√32 = 2  ⟶  2² = 4  ⟶  Negative power flips  ⟶  1/4 ✓", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", tone: "gold" },
            { label: "EX 3 • FLIP & ADD", expr: "(1/2)⁻³ = 2³ = 8 ✓     |     5⁻² × 5⁴ = 5^(−2+4) = 5² = 25 ✓", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", isAnswer: true },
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
            promptText="1) 64^(2/3) = ?      |      2) 81^(3/4) = ?"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>64^(2/3) = ?</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  ∛64 = 4  ⟶  4² = 16 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>81^(3/4) = ?</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  ⁴√81 = 3  ⟶  3³ = 27 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
