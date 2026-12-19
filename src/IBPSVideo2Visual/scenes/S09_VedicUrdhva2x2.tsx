import React from "react";
import { useCurrentFrame } from "remotion";
import { VedicUrdhva2x2Diagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S09_VedicUrdhva2x2: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 8);

  const phase = reached("pause_u2") ? "TRY" : reached("u_b1") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_u2", "ans_u2", 12);

  const ex1Stage: 0 | 1 | 2 | 3 = reached("u_b3") ? 3 : reached("u_b2") ? 2 : reached("u_b1") ? 1 : 0;
  const ex2Stage: 0 | 1 | 2 | 3 = reached("u_ex2_b3") ? 3 : reached("u_ex2_b2") ? 2 : reached("u_ex2_b1") ? 1 : 0;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="URDHVA-TIRYAGBHYAM" />

      {/* Example 1: 23 × 47 with interactive Arrow Visualizer & Proof Box */}
      {!reached("u_ex2_b1") && !reached("pause_u2") && (
        <VedicUrdhva2x2Diagram a={2} b={3} c={4} d={7} stage={ex1Stage} showProofBoxes={reached("u_proof")} />
      )}

      {/* Example 2: 34 × 56 Second Slow Beat Trace */}
      {reached("u_ex2_b1") && !reached("pause_u2") && (
        <VedicUrdhva2x2Diagram a={3} b={4} c={5} d={6} stage={ex2Stage} showProofBoxes />
      )}

      {/* Pause & Try */}
      {reached("pause_u2") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — VERTICAL & CRISS-CROSS (|  ✕  |)" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_u2")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>1) CRISS-CROSS CHALLENGE</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>72 × 46</div>
              {reached("ans_u2") && (
                <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  12(c1) → 42+8+1=51(c5) → 28+5=33 ⇒ 3,312 ✓
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_u2")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>2) CRISS-CROSS CHALLENGE</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>38 × 64</div>
              {reached("ans_u2") && (
                <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  32(c3) → 12+48+3=63(c6) → 18+6=24 ⇒ 2,432 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
