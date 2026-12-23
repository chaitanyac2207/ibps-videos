import React from "react";
import { useCurrentFrame } from "remotion";
import { FractionZeroFoundationDiagram, PercentPipeFlowDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S04_PercentFractions: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 3);

  const phase = reached("pause_pf")
    ? "TRY"
    : reached("pf_swap")
    ? "VEDIC"
    : reached("pf_ex1_q")
    ? "WHY"
    : "WHAT";
  const ring = pauseRing("pause_pf", "ans_pf", 14);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="CAKE CUT & DIVIDE-FIRST" />

      {/* Step 0: Zero-Level Fraction Foundation (N/D meaning + 3/8 of 640 Box Splitter) */}
      {!reached("pf_frac_add") && (
        <FractionZeroFoundationDiagram mode="box_zero" solved={reached("pf_frac_ex")} />
      )}

      {/* Step 1: Same-Slice Rule for Different Bottoms (1/2 + 1/3 = 5/6) */}
      {reached("pf_frac_add") && !reached("pf_frac_imp") && (
        <FractionZeroFoundationDiagram mode="same_slice" solved={true} />
      )}

      {/* Step 2: Improper Fractions Visual Meaning (5/4 = 1 Whole + 1/4 = 125%) */}
      {reached("pf_frac_imp") && !reached("pf_ex1_q") && (
        <FractionZeroFoundationDiagram mode="improper_125" solved={true} />
      )}

      {/* Step 3: Divide-First Machine 1 (45% of 360 + 25% of 880) */}
      {reached("pf_ex1_q") && !reached("pf_ex2_q") && (
        <PercentPipeFlowDiagram mode="divfirst1" solved={reached("pf_ex1_ans")} />
      )}

      {/* Step 4: Machine 2 (125% of 640 - 87.5% of 480) */}
      {reached("pf_ex2_q") && !reached("pf_swap") && (
        <PercentPipeFlowDiagram mode="over100" solved={reached("pf_ex2_ans")} />
      )}

      {/* Step 5: Machine 3 (90-Deg Swap + Dot-Shift LEGO Bricks) */}
      {reached("pf_swap") && !reached("pause_pf") && (
        <PercentPipeFlowDiagram mode="swap_lego" solved={reached("pf_lego")} />
      )}

      {/* Step 6: Calm 14s Pause & Try */}
      {reached("pause_pf") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining}
            done={ring.done}
            promptText="14s CALM PAUSE & TRY — FRACTION & % PIPELINE"
          />
          <div style={{ display: "flex", gap: 16 }}>
            <GlowCard greenGlow={reached("ans_pf")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>1) DIVIDE BY BOTTOM BOXES FIRST</div>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                3/5 of 450 − 2/9 of 360
              </div>
              {reached("ans_pf") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  (90×3=270) − (40×2=80) = 190 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_pf")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.coral }}>2) MATCH DIFFERENT BOTTOMS</div>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                1/3 + 1/4 = ?
              </div>
              {reached("ans_pf") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  4/12 + 3/12 = 7/12 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_pf")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.purple }}>3) FRIENDLY MIXED %</div>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                16⅔% of 1,200 + 33⅓% of 450
              </div>
              {reached("ans_pf") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  200 + 150 = 350 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
