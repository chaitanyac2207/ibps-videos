import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S23_PaceAndGates: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 22);

  const phase = reached("pause_final") && !reached("pg_gates") ? "TRY" : "EXAM";
  const ring = pauseRing("pause_final", "ans_final", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="STRATEGY & 100-Q GATES" />

      {!reached("pause_final") && (
        <div style={{ display: "flex", gap: 18 }}>
          <GlowCard active glowColor={C.teal} style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>PRELIMS 20-MIN WAVE ORDER</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>35 Qs / 20 Mins = 34s Average</div>
            {reached("pg_pace2") && (
              <div style={{ marginTop: 12, padding: "12px 16px", borderRadius: 14, background: C.emeraldSoft, border: `2px solid ${C.emerald}`, fontWeight: 800, fontSize: 17, color: "#065F46" }}>
                Wave 1: Approximation (25–30s) &amp; Simplification (30–40s) FIRST!
                <br />Wave 2: Series &amp; Quadratics → DI &amp; Arithmetic last!
              </div>
            )}
          </GlowCard>
          {reached("pg_skip") && (
            <GlowCard active glowColor={C.coral} style={{ flex: 1, background: C.coralSoft }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.coral }}>45-SECOND EGO CUTOFF RULE</div>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: "#9F1239", marginTop: 10 }}>Past 45s? LEAVE IT IMMEDIATELY!</div>
              <div style={{ fontSize: 17.5, fontWeight: 800, color: C.sub, marginTop: 10 }}>
                1 wrong guess costs −0.25 mark; 1 wasted minute costs 3 easy marks!
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {reached("pause_final") && !reached("pg_gates") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s FINAL GRAND SPRINT — PRELIMS + MAINS MIX!" />
          <GlowCard greenGlow={reached("ans_final")} style={{ maxWidth: 1120, margin: "0 auto", width: "100%", textAlign: "center" }}>
            <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink }}>
              √1,225 × 12 + 27^(2/3) − 19.9% of 500 ≈ ?
            </div>
            {reached("ans_final") && (
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 14, padding: "12px 18px", background: "#FFFFFF", borderRadius: 14, border: `2px solid ${C.emerald}` }}>
                (35 × 12 = 420) + 9 − (20% of 500 = 100) = 429 − 100 = 329 ✓
              </div>
            )}
          </GlowCard>
        </div>
      )}

      {reached("pg_gates") && (
        <GlowCard greenGlow style={{ maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <div style={{ fontSize: 13.5, fontWeight: 900, color: C.emerald }}>5 MASTERY GATES ON YOUR 100-QUESTION WORKSHEET BEFORE VIDEO 4</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 }}>
            {[
              "Gate 1 • Level 1 Basics: ≥ 18 / 20",
              "Gate 2 • Level 2 Exam Speed: ≥ 26 / 30",
              "Gate 3 • Level 3 Tough & Missing ?: ≥ 16 / 20",
              "Gate 4 • Level 4 Trap Shield: ≥ 9 / 10",
              "Gate 5 • Timed Sprint: ≥ 17 / 20 in 15 Mins ✓",
              reached("pg_encourage") ? "Missed a Gate? Re-watch that visual clip + 2 extra days!" : "Solve step-by-step neatly without shortcuts first!",
            ].map((g) => (
              <div key={g} style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.ink, padding: "10px 14px", background: "#FFFFFF", borderRadius: 12, border: `1.5px solid ${C.emerald}` }}>
                {g}
              </div>
            ))}
          </div>
        </GlowCard>
      )}
    </div>
  );
};
