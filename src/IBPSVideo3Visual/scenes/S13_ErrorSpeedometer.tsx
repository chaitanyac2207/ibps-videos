import React from "react";
import { useCurrentFrame } from "remotion";
import { ErrorGaugeSeeSawDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S13_ErrorSpeedometer: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 12);

  const phase = reached("pause_es") ? "TRY" : reached("es_seesaw1") ? "VEDIC" : "WHY";
  const ring = pauseRing("pause_es", "ans_es", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="UP-DOWN BALANCE" />

      {!reached("pause_es") && (
        <ErrorGaugeSeeSawDiagram mode={reached("es_seesaw1") ? "seesaw" : "error_meter"} />
      )}

      {reached("pause_es") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — ERROR CONTROL" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_es")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>1) UP-DOWN COUNTERBALANCE</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>14.8 × 20.2 ≈ ?</div>
              {reached("ans_es") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>15 × 20 = 300 ✓ (Exact = 298.96!)</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_es")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>2) SAFE SQUARE ROUNDING</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>5.4² → 5² (25) or 5.5² (30.25)?</div>
              {reached("ans_es") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>5.5² = 30.25 ✓ (Exact = 29.16!)</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
