import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S23_RealExamLab: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 22);

  const phase = reached("pause_exl") ? "TRY" : "EXAM";
  const ring = pauseRing("pause_exl", "ans_exl", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="LIVE IBPS LAB" />

      {!reached("exl_q1") && (
        <GlowCard active glowColor={C.emerald} greenGlow style={{ textAlign: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: C.emerald }}>ALL 5 QUESTION TYPES CRUSHED UNDER 25 SECONDS EACH!</div>
          <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 10 }}>
            Simplification  •  Missing ?  •  Number Series  •  Mains DI  •  Long Surd Chain
          </div>
        </GlowCard>
      )}

      {reached("exl_q1") && !reached("exl_q2") && (
        <MathTraceBoard
          badge="EXAM 1 • PRELIMS SIMPLIFICATION (15 SECONDS)"
          prompt="25 × 36 ÷ 15 + 14² = ?"
          greenGlow
          rows={[
            { id: "e1", tag: "FRIENDLY ×25", expr: "25 × 36 = 900 → ÷ 15 = 60", tone: "teal", revealed: true },
            { id: "e2", tag: "+ 14² RECALL", expr: "60 + 196 = 256 ✓", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {reached("exl_q2") && !reached("exl_q3") && (
        <MathTraceBoard
          badge="EXAM 2 • MISSING '?' REVERSAL FLOW"
          prompt="12.5% of ? = 3/8 of 640 + 18 × 5"
          greenGlow
          rows={[
            { id: "e3", tag: "RIGHT SIDE", expr: "(3/8 × 640 = 240) + (18 × 5 = 90) = 330", tone: "sky", revealed: true },
            { id: "e4", tag: "1/8 REVERSE", expr: "(1/8) × ? = 330 ⇒ ? = 330 × 8 = 2,640 ✓", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {reached("exl_q3") && !reached("exl_q4") && (
        <MathTraceBoard
          badge="EXAM 3 • NUMBER SERIES CUBE LADDER (6 SECONDS)"
          prompt="2,  9,  28,  65,  126,  ?"
          greenGlow
          rows={[
            { id: "e5", tag: "CUBE PATTERN", expr: "1³+1,  2³+1,  3³+1,  4³+1,  5³+1", tone: "purple", revealed: true },
            { id: "e6", tag: "NEXT TERM", expr: "6³ + 1 = 216 + 1 = 217 ✓", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {reached("exl_q4") && !reached("exl_q5") && (
        <MathTraceBoard
          badge="EXAM 4 • MAINS DATA INTERPRETATION % RISE"
          prompt="Revenue Jumps From ₹480 Cr → ₹600 Cr (% Increase?)"
          greenGlow
          rows={[
            { id: "e7", tag: "GAP OVER BASE", expr: "(600 − 480) / 480 = 120 / 480", tone: "sky", revealed: true },
            { id: "e8", tag: "FRACTION TABLE", expr: "1/4 = 25% ✓  [Zero long division!]", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {reached("exl_q5") && !reached("pause_exl") && (
        <MathTraceBoard
          badge="EXAM 5 • MAINS CHAIN (VILOKANAM + CUBES + SQUARES)"
          prompt="√4,225 + ∛5,832 + 12² = ?"
          greenGlow
          rows={[
            { id: "e9", tag: "3 INSTANT HITS", expr: "65 (6×7|25)  +  18 (5,832: 2⇄8)  +  144 (12²)", tone: "purple", revealed: true },
            { id: "e10", tag: "12s SOLVED", expr: "65 + 18 + 144 = 227 ✓", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {/* Final Exam Pressure Sprint Pause & Try */}
      {reached("pause_exl") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="FINAL 12s EXAM SPRINT — BEAT THE CLOCK!" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_exl")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>FINAL SPRINT 1</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>125% of 640 − 87.5% of 480</div>
              {reached("ans_exl") && <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(5/4)640 − (7/8)480 = 800 − 420 = 380 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_exl")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>FINAL SPRINT 2</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>46 × 54</div>
              {reached("ans_exl") && <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>50² − 4² = 2,500 − 16 = 2,484 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
