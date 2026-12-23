import React from "react";
import { useCurrentFrame } from "remotion";
import { MissingBalanceScaleDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S21_MissingTwoStep: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 20);

  const phase = reached("pause_m2") ? "TRY" : reached("m2_t3") ? "EXAM" : reached("m2_t1a") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_m2", "ans_m2", 12);

  const mode = reached("m2_t3")
    ? "combos"
    : reached("m2_t2")
    ? "pct_flip"
    : "pct1";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="1% FUNNEL & FLIP" />

      {!reached("pause_m2") && <MissingBalanceScaleDiagram mode={mode} />}

      {reached("pause_m2") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — MAINS TWO-STEP '?'" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_m2")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>1) PERCENT FRACTION FLIP</div>
              <div style={{ fontFamily: MONO, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 8 }}>20% of ? = 3/5 of 250</div>
              {reached("ans_m2") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(1/5)×? = 150 ⇒ ? = 150 × 5 = 750 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_m2")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>2) SIMPLIFY RIGHT → ×15</div>
              <div style={{ fontFamily: MONO, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 8 }}>? ÷ 15 = 25% of 360 − 30</div>
              {reached("ans_m2") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>90 − 30 = 60 ⇒ ? = 60 × 15 = 900 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
