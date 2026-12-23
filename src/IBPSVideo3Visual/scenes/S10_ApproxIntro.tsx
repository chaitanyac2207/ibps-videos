import React from "react";
import { useCurrentFrame } from "remotion";
import { SimpVsApproxBullseyeDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S10_ApproxIntro: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 9);

  const phase = reached("pause_ap") ? "TRY" : reached("ap_sample") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_ap", "ans_ap", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="BULLSEYE ZONE ≈" />

      {!reached("ap_sample") && <SimpVsApproxBullseyeDiagram showApprox />}

      {reached("ap_sample") && !reached("pause_ap") && (
        <GlowCard active glowColor={reached("ap_warn") ? C.coral : C.teal} greenGlow={reached("ap_solve") && !reached("ap_warn")}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 13, fontWeight: 900, padding: "6px 14px", borderRadius: 10 }}>
              SAMPLE IBPS QUESTION • WIDE 10-GAP OPTIONS
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.muted }}>Approx Mode ("≈")</span>
          </div>
          <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink, textAlign: "center", marginTop: 18 }}>
            24.98% of 639.8 + 15.1² ≈ ?
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 18 }}>
            {["A) 365", "B) 375", "C) 385 ✓", "D) 395"].map((opt, idx) => {
              const win = reached("ap_solve") && idx === 2;
              return (
                <div key={opt} style={{ padding: "10px 26px", borderRadius: 14, background: win ? C.emeraldSoft : "#F8FAFC", border: `2.5px solid ${win ? C.emerald : C.border}`, fontFamily: MONO, fontSize: 24, fontWeight: 900, color: win ? C.emerald : C.ink }}>
                  {win ? opt : opt.replace(" ✓", "")}
                </div>
              );
            })}
          </div>
          {reached("ap_solve") && (
            <div style={{ marginTop: 16, padding: "12px 18px", borderRadius: 14, background: "#FFFFFF", border: `2px solid ${C.emerald}`, fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", textAlign: "center" }}>
              Friendly Snap: (1/4 × 640) + 15² = 160 + 225 = 385 (Option C ✓ in 5s!)
            </div>
          )}
          {reached("ap_warn") && (
            <div style={{ marginTop: 12, padding: "10px 18px", borderRadius: 12, background: C.coralSoft, border: `2px solid ${C.coral}`, fontSize: 18, fontWeight: 900, color: "#9F1239", textAlign: "center" }}>
              Alert: If options are 387, 388, 389 (only 1 apart), NEVER rough round — use Rule 3 Balance!
            </div>
          )}
        </GlowCard>
      )}

      {reached("pause_ap") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s DECISION CHECK — ROUNDING ALLOWED OR EXACT '='?" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_ap")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>1) ≈ APPROXIMATE VALUE</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>49.98 + 25.02 ≈ ?</div>
              {reached("ans_ap") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>ROUND ALLOWED ✓ → 50 + 25 = 75 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_ap")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.coral }}>2) EXACT "=" EQUALS</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>24.5 × 12 = ?</div>
              {reached("ans_ap") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>NEVER ROUND ✗ → (49/2)×12 = 49×6 = 294 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
