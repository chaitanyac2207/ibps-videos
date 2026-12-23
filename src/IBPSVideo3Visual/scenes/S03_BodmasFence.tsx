import React from "react";
import { useCurrentFrame } from "remotion";
import { BodmasOnionFenceDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S03_BodmasFence: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 2);

  const phase = reached("pause_bd")
    ? "TRY"
    : reached("bd_tr1")
    ? "VEDIC"
    : reached("bd_of")
    ? "WHY"
    : "WHAT";
  const ring = pauseRing("pause_bd", "ans_bd", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="ONION LAYERS & FENCE" />

      {!reached("bd_tr1") && <BodmasOnionFenceDiagram mode="layers" />}
      {reached("bd_tr1") && !reached("bd_tr3") && <BodmasOnionFenceDiagram mode="trace1" />}
      {reached("bd_tr3") && !reached("pause_bd") && <BodmasOnionFenceDiagram mode="trace2" />}

      {reached("pause_bd") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — BODMAS & 'OF' CLAMP" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_bd")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>1) LEFT-TO-RIGHT FLOW</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>72 ÷ 9 × 4 = ?</div>
              {reached("ans_bd") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  (72 ÷ 9) × 4 = 8 × 4 = 32 ✓ (NOT 2!)
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_bd")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>2) "OF" CLAMP + BRACKET</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>36 ÷ 3 of 4 + (12 − 4)</div>
              {reached("ans_bd") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  36 ÷ 12 + 8 = 3 + 8 = 11 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
