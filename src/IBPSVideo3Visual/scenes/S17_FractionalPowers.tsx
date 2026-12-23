import React from "react";
import { useCurrentFrame } from "remotion";
import { FractionalPowerPipelineDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S17_FractionalPowers: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 16);

  const phase = reached("pause_fp3") ? "TRY" : reached("fp3_mains") ? "EXAM" : reached("fp3_ex1") ? "VEDIC" : "WHY";
  const ring = pauseRing("pause_fp3", "ans_fp3", 12);

  const mode = reached("fp3_mains")
    ? "mains"
    : reached("fp3_flip")
    ? "flip"
    : reached("fp3_neg")
    ? "neg"
    : reached("fp3_ex1")
    ? "ex1"
    : "why";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="ROOT-FIRST PIPELINE" />

      {!reached("pause_fp3") && <FractionalPowerPipelineDiagram mode={mode} />}

      {reached("pause_fp3") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — FRACTIONAL & NEGATIVE POWERS" />
          <div style={{ display: "flex", gap: 16 }}>
            {[
              { q: "1) 64^(2/3)", a: "∛64 = 4 ⇒ 4² = 16 ✓" },
              { q: "2) 81^(3/4)", a: "⁴√81 = 3 ⇒ 3³ = 27 ✓" },
              { q: "3) 27^(−1/3)", a: "∛27 = 3 ⇒ Flip 1/3 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_fp3")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_fp3") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
