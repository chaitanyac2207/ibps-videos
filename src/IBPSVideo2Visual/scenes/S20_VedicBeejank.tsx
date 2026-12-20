import React from "react";
import { useCurrentFrame } from "remotion";
import { BeejankWheelDiagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S20_VedicBeejank: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 19);

  const phase = reached("pause_bj") ? "TRY" : reached("bj_s1") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_bj", "ans_bj", 12);

  const wheelStage: 0 | 1 | 2 | 3 = reached("bj_s3") ? 3 : reached("bj_s2") ? 2 : reached("bj_s1") ? 1 : 0;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="BEEJANK MOD-9" />

      {!reached("bj_s1") && (
        <GlowCard active glowColor={C.purple} style={{ background: C.purpleSoft }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: C.purple }}>VEDIC BEEJANK • INSTANT 3-SECOND ANSWER VERIFIER</div>
          <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
            Cross out every 9 or pairs summing to 9 (e.g., 1+8, 2+7, 4+5 → 0)
          </div>
          {reached("bj_rule") && (
            <div style={{ fontSize: 20, fontWeight: 800, color: C.sub, marginTop: 8 }}>
              Reduce any giant number down to a single digit from 1 to 9!
            </div>
          )}
        </GlowCard>
      )}

      {/* Animated Modulo-9 Wheel */}
      {reached("bj_s1") && !reached("bj_unit") && (
        <BeejankWheelDiagram aStr="23" bStr="47" prodStr="1,081" dsA={5} dsB={2} dsProd={1} stage={wheelStage} />
      )}

      {/* Visual Unit-Digit Filter Diagram + Warning */}
      {reached("bj_unit") && !reached("pause_bj") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 20, background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 22, padding: "18px 26px", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ padding: "12px 18px", borderRadius: 14, background: C.goldSoft, border: `2px solid ${C.gold}`, fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>
                3<span style={{ color: C.emerald, textDecoration: "underline" }}>7</span>
              </div>
              <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.purple }}>×</span>
              <div style={{ padding: "12px 18px", borderRadius: 14, background: C.goldSoft, border: `2px solid ${C.gold}`, fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>
                4<span style={{ color: C.emerald, textDecoration: "underline" }}>3</span>
              </div>
              <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.emerald }}>⇒ Ends in ...1!</span>
            </div>

            <div style={{ flex: 1, display: "flex", justifyContent: "flex-end", gap: 10 }}>
              {[
                { v: "1,590", ok: false },
                { v: "1,591 ✓", ok: true },
                { v: "1,623", ok: false },
                { v: "1,565", ok: false },
              ].map((opt) => (
                <div
                  key={opt.v}
                  style={{
                    padding: "10px 16px",
                    borderRadius: 12,
                    background: opt.ok ? C.emerald : "#F1F5F9",
                    color: opt.ok ? "#FFFFFF" : C.muted,
                    fontFamily: MONO,
                    fontSize: 20,
                    fontWeight: 900,
                    textDecoration: opt.ok ? "none" : "line-through",
                  }}
                >
                  {opt.v}
                </div>
              ))}
            </div>
          </div>

          {reached("bj_warn") && (
            <GlowCard glowColor={C.coral} style={{ background: C.coralSoft }}>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: C.coral }}>CRITICAL WARNING • EXACT SIMPLIFICATION ONLY!</div>
              <div style={{ fontSize: 21, fontWeight: 800, color: "#9F1239", marginTop: 6 }}>
                Never apply Beejank to Approximation questions — rounding changes the exact digits!
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {/* Pause & Try */}
      {reached("pause_bj") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — CHECK WITH 9-WHEEL" />
          <GlowCard greenGlow={reached("ans_bj")} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: C.purple }}>VERIFY 34 × 56 IN 3 SECONDS</div>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 10 }}>
              Is 34 × 56 equal to 1,904 or 1,804?
            </div>
            {reached("ans_bj") && (
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 14 }}>
                DS(34)=7 × DS(56)=2 = 14 ⇒ 5!  1,904 (cut 9 → 1+4=5 ✓) vs 1,804 (cut 1+8 → 4 ✗) ⇒ 1,904 ✓
              </div>
            )}
          </GlowCard>
        </div>
      )}
    </div>
  );
};
