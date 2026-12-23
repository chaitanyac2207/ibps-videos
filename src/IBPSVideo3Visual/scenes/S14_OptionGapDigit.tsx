import React from "react";
import { useCurrentFrame } from "remotion";
import { ErrorGaugeSeeSawDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S14_OptionGapDigit: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 13);

  const phase = reached("pause_og") ? "TRY" : reached("og_ld_rule") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_og", "ans_og", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="OPTION RADAR & UNIT DIGIT" />

      {!reached("pause_og") && (
        <ErrorGaugeSeeSawDiagram mode={reached("og_ld_rule") ? "last_digit" : "option_radar"} />
      )}

      {reached("pause_og") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — UNIT-DIGIT FILTER" />
          <GlowCard greenGlow={reached("ans_og")} style={{ maxWidth: 1020, margin: "0 auto", width: "100%", textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>EXACT SIMPLIFICATION ONLY</div>
            <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 10 }}>68 × 49 = ?</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 14, marginTop: 14 }}>
              {["A) 3,330", "B) 3,334", "C) 3,332 ✓", "D) 3,338"].map((opt, idx) => {
                const win = reached("ans_og") && idx === 2;
                return (
                  <div key={opt} style={{ padding: "8px 22px", borderRadius: 12, background: win ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${win ? C.emerald : C.border}`, fontFamily: MONO, fontSize: 22, fontWeight: 900, color: win ? C.emerald : C.ink }}>
                    {win ? opt : opt.replace(" ✓", "")}
                  </div>
                );
              })}
            </div>
            {reached("ans_og") && (
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 12 }}>
                Last digits 8 × 9 = 7[2] ⇒ Ends in 2 ⇒ Option C 3,332 ✓
              </div>
            )}
          </GlowCard>
        </div>
      )}
    </div>
  );
};
