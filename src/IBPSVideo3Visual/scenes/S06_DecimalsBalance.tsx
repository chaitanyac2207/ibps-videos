import React from "react";
import { useCurrentFrame } from "remotion";
import { DecimalSeeSawDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S06_DecimalsBalance: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 5);

  const phase = reached("pause_dc") ? "TRY" : reached("dc_seesaw") ? "EXAM" : reached("dc_mul") ? "VEDIC" : "WHY";
  const ring = pauseRing("pause_dc", "ans_dc", 12);

  const mode = reached("dc_seesaw")
    ? "seesaw"
    : reached("dc_div2")
    ? "div2"
    : reached("dc_div1")
    ? "div1"
    : reached("dc_mul")
    ? "mul"
    : reached("dc_align")
    ? "align"
    : reached("dc_amp")
    ? "amplify"
    : "intro";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="DOT COUNTER & SEE-SAW" />

      {!reached("pause_dc") && <DecimalSeeSawDiagram mode={mode} />}

      {reached("pause_dc") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — DECIMAL PRECISION" />
          <div style={{ display: "flex", gap: 16 }}>
            {[
              { q: "1) 0.45×240 + 0.35×360", a: "108 + 126 = 234 ✓", col: C.teal },
              { q: "2) 6.4 ÷ 0.8", a: "64 ÷ 8 = 8 ✓", col: C.purple },
              { q: "3) 2.5 × 4.8", a: "(10/4) × 4.8 = 12 ✓", col: C.gold },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_dc")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_dc") && <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
