import React from "react";
import { useCurrentFrame } from "remotion";
import {
  PercentChangeBaseDiagram,
  PercentDotShiftDiagram,
  PercentLegoBuildDiagram,
  PercentMeaningGridDiagram,
  PercentSwapStepDiagram,
} from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S19_PercentRotation: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 18);

  const phase = reached("pause_pct")
    ? "TRY"
    : reached("pct_base_rule")
    ? "EXAM"
    : reached("pct_lego_add1")
    ? "VEDIC"
    : reached("pct_dot_why")
    ? "WHY"
    : "WHAT";
  const ring = pauseRing("pause_pct", "ans_pct", 14);

  const dotStage: 0 | 1 | 2 = reached("pct_dot1") ? 2 : reached("pct_dot10") ? 1 : 0;
  const subStage: 0 | 1 | 2 = reached("pct_lego_sub3") ? 2 : reached("pct_lego_sub2") ? 1 : 0;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="LEGO & 90° SWAP" />

      {/* 1. Zero-Level Meaning of "Per Cent" (10x10 Grid + % = ÷100 Formula) */}
      {!reached("pct_dot_why") && <PercentMeaningGridDiagram showFormula={reached("pct_formula")} />}

      {/* 2. Decimal Dot-Shift Bricks (100%, 50%, 10%, 5%, 1%) */}
      {reached("pct_dot_why") && !reached("pct_lego_add1") && <PercentDotShiftDiagram stage={dotStage} />}

      {/* 3A. LEGO Addition Example: 15% of 420 = 10% + 5% */}
      {reached("pct_lego_add1") && !reached("pct_lego_sub1") && (
        <PercentLegoBuildDiagram mode="add" stage={reached("pct_lego_add2") ? 1 : 0} />
      )}

      {/* 3B. LEGO Near-Anchor Example: 18% of 350 = 20% - 2% */}
      {reached("pct_lego_sub1") && !reached("pct_swap_why") && <PercentLegoBuildDiagram mode="sub" stage={subStage} />}

      {/* 4A. Why 90-Degree Swap Works (8% of 50 -> 50% of 8) */}
      {reached("pct_swap_why") && !reached("pct_swap_250a") && (
        <PercentSwapStepDiagram mode="proof8" stage={reached("pct_swap_ex1") ? 1 : 0} />
      )}

      {/* 4B. Swap Over 100% & 25% Tricks (36% of 250 + 64% of 25) */}
      {reached("pct_swap_250a") && !reached("pct_base_rule") && (
        <PercentSwapStepDiagram mode="swap250" stage={reached("pct_swap_250b") ? 1 : 0} />
      )}

      {/* 5. % Increase / Decrease & Golden Old-Base Rule */}
      {reached("pct_base_rule") && !reached("pause_pct") && (
        <PercentChangeBaseDiagram stage={reached("pct_base_chain") ? 1 : 0} />
      )}

      {/* 6. Calm 14-Second Pause & Try + Step-by-Step Visual Answers */}
      {reached("pause_pct") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining}
            done={ring.done}
            promptText="14s CALM PAUSE & TRY — SOLVE STEP BY STEP (NO RUSH!)"
          />
          <div style={{ display: "flex", gap: 16 }}>
            <GlowCard greenGlow={reached("ans_pct")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>1) FRACTION TABLE METHOD</div>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                12.5% of 480 + 62.5% of 320
              </div>
              {reached("ans_pct") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    1/8 × 480 = 60   |   5/8 × 320 = 200
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    60 + 200 = 260 ✓
                  </div>
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_pct")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>2) DOT-SHIFT LEGO (20% − 2%)</div>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                18% of 650
              </div>
              {reached("ans_pct") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    10%=65 → 20%=130  |  1%=6.5 → 2%=13
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    130 − 13 = 117 ✓
                  </div>
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_pct")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.purple }}>3) 90° ROTATION SWAP</div>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                48% of 25
              </div>
              {reached("ans_pct") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    Swap = 25% of 48 = 1/4 × 48
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    48 ÷ 4 = 12 ✓
                  </div>
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
