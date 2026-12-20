import React from "react";
import { useCurrentFrame } from "remotion";
import { Base100ArcDiagram } from "../diagrams";
import { MixedBase100Diagram, VedicUrdhva3x3Diagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S10_Vedic3x3Base100: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 9);

  const phase = reached("pause_b100") ? "TRY" : reached("u3_b1") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_b100", "ans_b100", 12);

  const u3Step: 0 | 1 | 2 | 3 = reached("u3_b3") ? 3 : reached("u3_b2") ? 2 : reached("u3_b1") ? 1 : 0;
  const defStep: 0 | 1 | 2 | 3 = reached("b100_def2") ? 3 : reached("b100_def1") ? 2 : 1;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="3×3 & BASE-100 ARCS" />

      {/* Visual 3-Digit Crosswise Pyramid (| -> X -> * -> X -> |) */}
      {!reached("b100_intro") && <VedicUrdhva3x3Diagram step={u3Step} />}

      {/* Nikhilam Base-100 Below (97 x 94) */}
      {reached("b100_intro") && !reached("b100_sur") && (
        <Base100ArcDiagram n1={97} n2={94} base={100} step={defStep} />
      )}

      {/* Above 100 */}
      {reached("b100_sur") && !reached("b100_mix") && (
        <Base100ArcDiagram n1={104} n2={107} base={100} step={3} />
      )}

      {/* Mixed Base Visual Diagram (98 x 103) */}
      {reached("b100_mix") && !reached("pause_b100") && <MixedBase100Diagram />}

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
