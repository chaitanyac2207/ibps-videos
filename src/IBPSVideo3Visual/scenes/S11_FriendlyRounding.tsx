import React from "react";
import { useCurrentFrame } from "remotion";
import { ApproxMagnetDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S11_FriendlyRounding: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 10);

  const phase = reached("pause_fr") ? "TRY" : reached("fr_tr_q") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_fr", "ans_fr", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="ANCHOR MAGNETS" />

      {!reached("pause_fr") && <ApproxMagnetDiagram mode="magnets" solved={reached("fr_tr_ans")} />}

      {reached("pause_fr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — SNAP FRIENDLY MAGNETS" />
          <GlowCard greenGlow={reached("ans_fr")} style={{ maxWidth: 1120, margin: "0 auto", width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>PERCENTAGE MAGNET SNAP</div>
            <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 10 }}>
              12.48% of 801 + 33.4% of 598 ≈ ?
            </div>
            {reached("ans_fr") && (
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 14, padding: "12px 18px", background: "#FFFFFF", borderRadius: 14, border: `2px solid ${C.emerald}` }}>
                (1/8 × 800) + (1/3 × 600) = 100 + 200 = 300 ✓ (Exact = 299.7!)
              </div>
            )}
          </GlowCard>
        </div>
      )}
    </div>
  );
};
