import React from "react";
import { useCurrentFrame } from "remotion";
import { SurdsConjugateMirrorDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S18_SurdsConjugates: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 17);

  const phase = reached("pause_sr") ? "TRY" : reached("sr_rat") ? "EXAM" : reached("sr_conj1") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_sr", "ans_sr", 12);

  const mode = reached("sr_rat")
    ? "rat"
    : reached("sr_conj1")
    ? "conj"
    : reached("sr_split")
    ? "split"
    : reached("sr_tools")
    ? "tools"
    : "intro";

  const solved = reached("sr_conj2") || mode === "tools" || mode === "split" || mode === "rat" || mode === "intro";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="CONJUGATE MIRROR" />

      {!reached("pause_sr") && <SurdsConjugateMirrorDiagram mode={mode} solved={solved} />}

      {reached("pause_sr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — SURDS & CONJUGATES" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_sr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>1) SINGLE ROOF MERGER ÷</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>√98 ÷ √2 = ?</div>
              {reached("ans_sr") && <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.emerald, marginTop: 10 }}>√(98 ÷ 2) = √49 = 7 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_sr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>2) CONJUGATE MIRROR PAIR</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>(√7 + √2)(√7 − √2) = ?</div>
              {reached("ans_sr") && <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.emerald, marginTop: 10 }}>7 − 2 = 5 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
