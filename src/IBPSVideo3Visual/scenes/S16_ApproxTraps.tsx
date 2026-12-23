import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

const TRAPS_3B = [
  { cue: "at_t1", tag: "APPROX TRAP 1 OF 4", title: "Mid-Chain Re-Rounding Drift", wrong: "Rounding inside step 2, 3, 4 again ✗", right: "Round original inputs ONCE at start ✓" },
  { cue: "at_t2", tag: "APPROX TRAP 2 OF 4", title: "Dropping BODMAS After Rounding", wrong: "Adding/subtracting left-to-right blindly ✗", right: "BODMAS never stops: ÷ and × before +/− ✓" },
  { cue: "at_t3", tag: "APPROX TRAP 3 OF 4", title: "One-Way Multiplier Push (14.6 × 19.6)", wrong: "15 × 20 = 300 (+5% overshoot!) ✗", right: "Balance factors: keep 14.5×20=290 (≈286) ✓" },
  { cue: "at_t4", tag: "APPROX TRAP 4 OF 4", title: "Forgetting '%' Means ÷ 100", wrong: "24.9% of 640 → 25 × 640 (Huge ✗!)", right: "25% = 1/4 ⇒ 640 ÷ 4 = 160 ✓" },
];

export const S16_ApproxTraps: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 15);

  const phase = reached("pause_at") ? "TRY" : "EXAM";
  const ring = pauseRing("pause_at", "at_bridge", 12);

  const active = [...TRAPS_3B].reverse().find((t) => reached(t.cue));

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="3B TRAP SHIELD" />

      {!reached("pause_at") && !active && (
        <GlowCard active glowColor={C.coral} style={{ background: C.coralSoft, textAlign: "center" }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: C.coral }}>PROTECT YOUR APPROXIMATION ACCURACY</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
            4 Traps That Cost Easy Marks Under Exam Pressure
          </div>
        </GlowCard>
      )}

      {!reached("pause_at") && active && (
        <GlowCard active glowColor={C.teal} style={{ padding: "26px 34px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ background: C.coral, color: "#FFFFFF", fontSize: 13.5, fontWeight: 900, padding: "6px 16px", borderRadius: 12 }}>{active.tag}</span>
            <span style={{ fontSize: 18, fontWeight: 900, color: C.sub }}>Target: 25–30s Per Question</span>
          </div>
          <div style={{ fontSize: 34, fontWeight: 900, color: C.ink, textAlign: "center", marginTop: 18, marginBottom: 20 }}>{active.title}</div>
          <div style={{ display: "flex", gap: 20 }}>
            <div style={{ flex: 1, background: C.coralSoft, border: `2.5px solid ${C.coral}`, borderRadius: 18, padding: "18px 22px", textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.coral }}>WRONG HABIT (−0.25)</div>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: "#9F1239", marginTop: 6 }}>{active.wrong}</div>
            </div>
            <div style={{ flex: 1, background: C.emeraldSoft, border: `2.5px solid ${C.emerald}`, borderRadius: 18, padding: "18px 22px", textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>CLEAN SAFE FIX ✓</div>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: "#065F46", marginTop: 6 }}>{active.right}</div>
            </div>
          </div>
        </GlowCard>
      )}

      {reached("pause_at") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s 3B TRAP CHECK — ENTERING MODULE 3C NEXT" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("at_bridge")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.coral }}>1) REMEMBER '%' = ÷100!</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>24.9% of 640 + 199.8 ≈ ?</div>
              {reached("at_bridge") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>1/4×640 (160) + 200 = 360 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("at_bridge")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>2) BALANCED MULTIPLY</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>19.7 × 10.3 ≈ ?</div>
              {reached("at_bridge") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>20 × 10 = 200 ✓ (Exact = 202.91)</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
