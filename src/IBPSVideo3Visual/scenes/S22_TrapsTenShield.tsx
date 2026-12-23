import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

const TRAP_PAIRS = [
  {
    wCue: "t3c_12_w",
    rCue: "t3c_12_r",
    pair: "TRAPS 1 & 2 OF 10",
    cards: [
      { expr: "12 − 3 × 4 + 2", wrong: "38 ✗ (Left 12−3=9)", right: "12 − 12 + 2 = 2 ✓ (× First!)" },
      { expr: "1/4 of 1/2 of 200", wrong: "150 ✗ (Adding tops)", right: "(1/8) × 200 = 25 ✓ (Each 'of' ×!)" },
    ],
  },
  {
    wCue: "t3c_34_w",
    rCue: "t3c_34_r",
    pair: "TRAPS 3 & 4 OF 10",
    cards: [
      { expr: "20% of 50% of 400", wrong: "70% = 280 ✗ (Adding %)", right: "20% of 200 = 40 ✓ (Step down!)" },
      { expr: "0.1 × 0.1 × 0.1", wrong: "0.1 ✗ (Lost decimals)", right: "0.001 ✓ (1+1+1 = 3 places!)" },
    ],
  },
  {
    wCue: "t3c_56_w",
    rCue: "t3c_56_r",
    pair: "TRAPS 5 & 6 OF 10",
    cards: [
      { expr: "√(16 + 9)", wrong: "4 + 3 = 7 ✗ (Split √)", right: "√25 = 5 ✓ (Add inside roof first!)" },
      { expr: "(3 + 4)²", wrong: "9 + 16 = 25 ✗ (No 2ab!)", right: "7² = 49 ✓ (2×3×4 = +24 missing!)" },
    ],
  },
  {
    wCue: "t3c_78_w",
    rCue: "t3c_78_r",
    pair: "TRAPS 7 & 8 OF 10",
    cards: [
      { expr: "100 ÷ 0.5", wrong: "50 ✗ (Halving error)", right: "1,000 ÷ 5 = 200 ✓ (Amplifies!)" },
      { expr: "10 + 20 ÷ 5 × 2 − 4", wrong: "8 ✗ (Doing 5×2 first)", right: "10 + (4×2) − 4 = 14 ✓ (Left→Right!)" },
    ],
  },
  {
    wCue: "t3c_90_w",
    rCue: "t3c_90_r",
    pair: "TRAPS 9 & 10 OF 10",
    cards: [
      { expr: "2⁻²", wrong: "−4 ✗ (Negative sign!)", right: "1 / 2² = 1/4 ✓ (Flip reciprocal!)" },
      { expr: "Crossing '=' Bridge", wrong: "Same Sign Kept ✗", right: "+ ⟷ −  and  × ⟷ ÷ Always Flip ✓" },
    ],
  },
];

export const S22_TrapsTenShield: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 21);

  const phase = reached("pause_t3c") ? "TRY" : "EXAM";
  const ring = pauseRing("pause_t3c", "ans_t3c", 12);

  const activePair = [...TRAP_PAIRS].reverse().find((p) => reached(p.wCue));
  const fixVisible = activePair ? reached(activePair.rCue) : false;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="10 EXAM TRAPS" />

      {!reached("pause_t3c") && !activePair && (
        <GlowCard active glowColor={C.coral} style={{ background: C.coralSoft, textAlign: "center" }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: C.coral }}>ZERO NEGATIVE MARKS SHIELD</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
            Inspecting All 10 Traps 2 at a Time: Mistake First → Visual Fix!
          </div>
        </GlowCard>
      )}

      {!reached("pause_t3c") && activePair && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ textAlign: "center" }}>
            <span style={{ background: fixVisible ? C.emerald : C.coral, color: "#FFFFFF", fontSize: 13.5, fontWeight: 900, padding: "6px 18px", borderRadius: 20 }}>
              {activePair.pair} {fixVisible ? "— EXACT FIX REVEALED ✓" : "— AVOID THIS MISTAKE!"}
            </span>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {activePair.cards.map((c) => (
              <GlowCard key={c.expr} greenGlow={fixVisible} style={{ flex: 1 }}>
                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, textAlign: "center" }}>{c.expr}</div>
                <div style={{ marginTop: 14, padding: "12px 16px", borderRadius: 14, background: C.coralSoft, border: `2px solid ${C.coral}`, textAlign: "center" }}>
                  <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>TEMPTING TRAP (−0.25)</div>
                  <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#9F1239", marginTop: 4 }}>{c.wrong}</div>
                </div>
                {fixVisible && (
                  <div style={{ marginTop: 12, padding: "12px 16px", borderRadius: 14, background: C.emeraldSoft, border: `2.5px solid ${C.emerald}`, textAlign: "center" }}>
                    <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>VISUAL FIX ✓</div>
                    <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{c.right}</div>
                  </div>
                )}
              </GlowCard>
            ))}
          </div>
        </div>
      )}

      {reached("pause_t3c") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s MINI SHIELD CHECK" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_t3c")} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.coral }}>TRAP CHECK 1</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>√(36 + 64) = ?</div>
              {reached("ans_t3c") && <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>√100 = 10 ✓ (NOT 6+8=14!)</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_t3c")} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>TRAP CHECK 2</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>60 ÷ 0.25 = ?</div>
              {reached("ans_t3c") && <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>60 × 4 = 240 ✓ (NOT 15!)</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
