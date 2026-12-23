import React from "react";
import { useCurrentFrame } from "remotion";
import { MissingBalanceScaleDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S08_MissingBalance: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 7);

  const phase = reached("pause_mb") ? "TRY" : reached("mb_tr3") ? "EXAM" : reached("mb_tr1a") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_mb", "ans_mb", 12);

  const mode = reached("mb_tr3")
    ? "tr3"
    : reached("mb_tr2")
    ? "tr2"
    : reached("mb_tr1b")
    ? "tr1b"
    : reached("mb_tr1a")
    ? "tr1a"
    : "intro";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="BALANCE SCALE '=' BRIDGE" />

      {!reached("pause_mb") && <MissingBalanceScaleDiagram mode={mode} />}

      {reached("pause_mb") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — SOLVE FOR '?'" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_mb")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>1) SIMPLIFY RIGHT FIRST</div>
              <div style={{ fontFamily: MONO, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 8 }}>? × 15 = 25% of 1,200 − 30</div>
              {reached("ans_mb") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  ? × 15 = 300 − 30 = 270 ⇒ ? = 18 ✓
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_mb")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>2) CROSS ROOT BRIDGE</div>
              <div style={{ fontFamily: MONO, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 8 }}>√? + 14 = 25</div>
              {reached("ans_mb") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  √? = 25 − 14 = 11 ⇒ ? = 11² = 121 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
