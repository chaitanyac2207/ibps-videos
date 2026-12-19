import React from "react";
import { useCurrentFrame } from "remotion";
import { Base100ArcDiagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S10_Vedic3x3Base100: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 9);

  const phase = reached("pause_b100") ? "TRY" : reached("u3_b1") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_b100", "ans_b100", 12);

  const defStep: 0 | 1 | 2 | 3 = reached("b100_def2") ? 3 : reached("b100_def1") ? 2 : 1;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="3×3 & BASE-100 ARCS" />

      {/* 3-Digit Crosswise Pyramid | -> X -> * -> X -> | */}
      {!reached("b100_intro") && (
        <MathTraceBoard
          badge="VEDIC 3×3 SYMMETRY (| → ✕ → ✳ → ✕ → |)"
          prompt="123 × 214 = ?"
          accent={C.teal}
          greenGlow={reached("u3_b3")}
          rows={[
            { id: "r1", tag: "BEATS 1 & 2", expr: "Right | (3×4=12 → 2, c1)  •  Right ✕ (8+3+1=12 → 2, c1)", tone: "teal", revealed: reached("u3_b1"), active: reached("u3_b1") && !reached("u3_b2") },
            { id: "r2", tag: "BEAT 3 STAR ✳", expr: "(1×4) + (3×2) + (2×1) + c1 = 13 → 3, c1", note: "All 3 columns cross!", tone: "purple", revealed: reached("u3_b2"), active: reached("u3_b2") && !reached("u3_b3") },
            { id: "r3", tag: "BEATS 4 & 5", expr: "Left ✕ (1×1+2×2+c1 = 6)  •  Left | (1×2 = 2) ⇒ 26,322 ✓", tone: "green", revealed: reached("u3_b3"), active: reached("u3_b3") },
          ]}
        />
      )}

      {/* Nikhilam Base-100 Below (97 x 94) */}
      {reached("b100_intro") && !reached("b100_sur") && (
        <Base100ArcDiagram n1={97} n2={94} base={100} step={defStep} />
      )}

      {/* Above 100 & Mixed Base */}
      {reached("b100_sur") && !reached("b100_mix") && (
        <Base100ArcDiagram n1={104} n2={107} base={100} step={3} />
      )}

      {reached("b100_mix") && !reached("pause_b100") && (
        <MathTraceBoard
          badge="EXPERT BONUS • ONE BELOW & ONE ABOVE 100"
          prompt="98 × 103 = ?"
          accent={C.purple}
          greenGlow
          rows={[
            { id: "x1", tag: "SIGNED GAPS", expr: "98 (−2)  &  103 (+3) → Cross: 98 + 3 = 101", tone: "sky", revealed: true },
            { id: "x2", tag: "NEG TAIL FIX", expr: "Tail = (−2)(+3) = −6 ⇒ Borrow 1 (100) from 101 → 100 | (100−6 = 94) ⇒ 10,094 ✓", note: "Pure Base-100 elegance!", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_b100") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — BASE-100 ARCS" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_b100")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>BELOW 100</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>98 × 96</div>
              {reached("ans_b100") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(98−4) | 08 = 9,408 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_b100")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>ABOVE 100</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>107 × 109</div>
              {reached("ans_b100") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(107+9) | 63 = 11,663 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
