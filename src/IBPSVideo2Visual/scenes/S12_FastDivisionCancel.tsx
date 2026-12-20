import React from "react";
import { useCurrentFrame } from "remotion";
import { VedicDivisionCancelDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S12_FastDivisionCancel: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 11);

  const phase = reached("pause_divc") ? "TRY" : reached("canc_1") ? "EXAM" : "VEDIC";
  const ring = pauseRing("pause_divc", "ans_divc", 12);

  const divMode: "div5" | "div25" | "split18" | "scissors_warn" | "scissors_cut" = reached("canc_2")
    ? "scissors_cut"
    : reached("canc_1")
    ? "scissors_warn"
    : reached("div_split")
    ? "split18"
    : reached("div_25")
    ? "div25"
    : "div5";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="FLIP LENS & SCISSORS" />

      {/* Visual Box-and-Arrow Division & Scissors Diagrams */}
      {!reached("pause_divc") && <VedicDivisionCancelDiagram mode={divMode} />}

      {/* Pause & Try */}
      {reached("pause_divc") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — REVERSE DIVISION & SCISSORS" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_divc")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>REVERSE SCALE</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>1,350 ÷ 25</div>
              {reached("ans_divc") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>1,350 × 4 ÷ 100 = 54 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_divc")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>SCISSORS CUT</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>(72 × 35) ÷ (28 × 15)</div>
              {reached("ans_divc") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(7/3) × (72/28=18/7) = 18÷3 = 6 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
