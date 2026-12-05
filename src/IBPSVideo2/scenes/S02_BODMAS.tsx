import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S02_BODMAS: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 1);

  const inConcept = !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("trap_q");
  const inTrap = reached("trap_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_q1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="WHAT IS BODMAS?"
          title="Why Everyone in Maths Must Solve in the Same Order"
          meaning="Without one strict order, the same sum gives two different answers! BODMAS sets the priority ladder."
          accent={C.gold}
          points={[
            { badge: "B ⟶ O", text: "B = Brackets first, then O = Orders (Powers, Roots & 'of')", visible: reached("ladder"), active: activeCue === "ladder", tone: "teal" },
            { badge: "D = M", text: "Divide & Multiply are EQUAL partners — go strictly Left ⟶ Right! (Repeated addition = stronger than +)", visible: reached("equal_rule"), active: activeCue === "equal_rule", tone: "gold" },
            { badge: "A = S", text: "Add & Subtract are EQUAL partners — go strictly Left ⟶ Right last", visible: reached("equal_rule"), tone: "sky" },
          ]}
        />
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="EXAMPLE 1 • STEP-BY-STEP TRACE"
          question="12 + 8 × 3 − 6 ÷ 2 = ?"
          tagColor={C.teal}
          greenGlow={reached("ex1_ans")}
          steps={[
            { label: "STEP 1 • ÷ & ×", expr: "8 × 3 = 24  &  6 ÷ 2 = 3   ⟹   12 + 24 − 3", visible: reached("ex1_s1"), active: activeCue === "ex1_s1", tone: "teal" },
            { label: "FINAL ANSWER", expr: "12 + 24 = 36   ⟹   36 − 3 = 33  ✓", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inTrap && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <GlowCard active={activeCue === "trap_q"} accent={C.gold} style={{ padding: "22px 28px", textAlign: "center" }}>
            <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold, letterSpacing: 1.2 }}>FAMOUS BODMAS EXAM TRAP</span>
            <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.ink, marginTop: 8 }}>72 ÷ 9 × 4 = ?</div>
          </GlowCard>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
            {reached("trap_wrong") && (
              <GlowCard active={activeCue === "trap_wrong"} accent={C.coral} style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ alignSelf: "flex-start", fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: C.coral, padding: "5px 12px", borderRadius: 8 }}>
                  COMMON TRAP ❌
                </span>
                <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.coral }}>72 ÷ (9 × 4) = 72 ÷ 36 = 2 ❌</div>
                <div style={{ fontSize: 16.5, fontWeight: 700, color: C.sub }}>Never multiply right side before dividing left-to-right!</div>
              </GlowCard>
            )}

            {reached("trap_right") ? (
              <GlowCard active emeraldGlow accent={C.emerald} style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ alignSelf: "flex-start", fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: C.emerald, padding: "5px 12px", borderRadius: 8 }}>
                  EXACT LEFT ⟶ RIGHT FIX ✓
                </span>
                <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald }}>(72 ÷ 9) × 4 = 8 × 4 = 32 ✓</div>
                <div style={{ fontSize: 16.5, fontWeight: 700, color: C.ink }}>÷ and × are equal — left comes first!</div>
              </GlowCard>
            ) : (
              <div />
            )}
          </div>
        </div>
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="Q1: 40 − (12 + 8) ÷ 4      |      Q2: 5² + 4³ − 3²"
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_q1"} emeraldGlow={reached("ans_q1")} accent={reached("ans_q1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 8 }}>40 − (12 + 8) ÷ 4 = ?</div>
              {reached("ans_q1") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  40 − (20 ÷ 4) = 40 − 5 = 35 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_q2"} emeraldGlow={reached("ans_q2")} accent={reached("ans_q2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 8 }}>5² + 4³ − 3² = ?</div>
              {reached("ans_q2") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  25 + 64 − 9 = 89 − 9 = 80 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
