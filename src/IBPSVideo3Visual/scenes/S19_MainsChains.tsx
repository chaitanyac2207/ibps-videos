import React from "react";
import { useCurrentFrame } from "remotion";
import { MainsBrickFenceDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S19_MainsChains: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 18);

  const phase = reached("pause_mc") ? "TRY" : reached("mc_c5") ? "EXAM" : reached("mc_c1_q") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_mc", "ans_mc", 12);

  const mode = reached("mc_c6")
    ? "c6"
    : reached("mc_c5")
    ? "c5"
    : reached("mc_c4")
    ? "c4"
    : reached("mc_c3")
    ? "of_funnel"
    : reached("mc_c2")
    ? "c2"
    : reached("mc_c1_q")
    ? "c1"
    : "intro";

  const solved = mode !== "c1" || reached("mc_c1");

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="'+ / −' BRICK FENCES" />

      {!reached("pause_mc") && <MainsBrickFenceDiagram mode={mode} solved={solved} />}

      {reached("pause_mc") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — SOLVE USING BRICK FENCES" />
          <GlowCard greenGlow={reached("ans_mc")} style={{ maxWidth: 1120, margin: "0 auto", width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>SPLIT INTO TWO INDEPENDENT ROOMS</div>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 10 }}>
              15% of 600  +  720 ÷ 18 × 2.5 = ?
            </div>
            {reached("ans_mc") && (
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 14, padding: "12px 18px", background: "#FFFFFF", borderRadius: 14, border: `2px solid ${C.emerald}` }}>
                Room 1: 90   +   Room 2: (40 × 2.5 = 100)   ⇒   90 + 100 = 190 ✓
              </div>
            )}
          </GlowCard>
        </div>
      )}
    </div>
  );
};
