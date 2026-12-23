import React from "react";
import { useCurrentFrame } from "remotion";
import {
  CubeRootDecimalTrapDiagram,
  CubeRootMeaningAndCurtainDiagram,
  CubeRootStepSplitterDiagram,
  CubeRootUnitProofAndRulerDiagram,
} from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S17_VedicCubeRoot: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 16);

  const phase = reached("pause_cr")
    ? "TRY"
    : reached("cr_decimal")
    ? "EXAM"
    : reached("cr_ex1_a")
    ? "VEDIC"
    : reached("cr_why_3cut")
    ? "WHY"
    : "WHAT";
  const ring = pauseRing("pause_cr", "ans_cr", 14);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="3-DIGIT CURTAIN & SWAP MIRROR" />

      {/* 1. Zero-Level Meaning (cr_zero -> cr_why_3cut) */}
      {!reached("cr_mirror1") && (
        <CubeRootMeaningAndCurtainDiagram stage={reached("cr_why_3cut") ? 1 : 0} />
      )}

      {/* 2. End-Digit Proof (Why Only 2<->8 & 3<->7 Swap) */}
      {reached("cr_mirror1") && !reached("cr_ruler") && (
        <CubeRootUnitProofAndRulerDiagram mode="proof" stage={reached("cr_mirror2") ? 1 : 0} />
      )}

      {/* 3. Left-Bracket Anchor Ruler 1^3 .. 10^3 */}
      {reached("cr_ruler") && !reached("cr_ex1_a") && (
        <CubeRootUnitProofAndRulerDiagram mode="ruler" stage={1} />
      )}

      {/* 4A. Walkthrough 1: ∛6,859 (Same end 9->9) */}
      {reached("cr_ex1_a") && !reached("cr_ex2_a") && (
        <CubeRootStepSplitterDiagram example="6859" solved={reached("cr_ex1_b")} />
      )}

      {/* 4B. Walkthrough 2: ∛5,832 (Swap 2<->8) */}
      {reached("cr_ex2_a") && !reached("cr_ex3_5digit") && (
        <CubeRootStepSplitterDiagram example="5832" solved={reached("cr_ex2_b")} />
      )}

      {/* 4C. Walkthrough 3 (5-Digit): ∛50,653 (Swap 3<->7) */}
      {reached("cr_ex3_5digit") && !reached("cr_ex4_6digit") && (
        <CubeRootStepSplitterDiagram example="50653" solved={true} />
      )}

      {/* 4D. Walkthrough 4 (6-Digit): ∛175,616 */}
      {reached("cr_ex4_6digit") && !reached("cr_decimal") && (
        <CubeRootStepSplitterDiagram example="175616" solved={true} />
      )}

      {/* 5. Decimal Cube Roots & Trap Watch */}
      {reached("cr_decimal") && !reached("pause_cr") && (
        <CubeRootDecimalTrapDiagram stage={reached("cr_trap") ? 1 : 0} />
      )}

      {/* 6. Calm 14-Second Pause & Try + Step-by-Step Visual Answers */}
      {reached("pause_cr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining}
            done={ring.done}
            promptText="14s CALM PAUSE & TRY — SOLVE CUBE ROOTS STEP BY STEP"
          />
          <div style={{ display: "flex", gap: 16 }}>
            <GlowCard greenGlow={reached("ans_cr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.purple }}>1) SWAP 7 ⇄ 3 (5-DIGIT)</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>∛12,167</div>
              {reached("ans_cr") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    12 (2³..3³ → 2) | End 7 → 3
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    Answer = 23 ✓
                  </div>
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_cr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>2) SWAP 8 ⇄ 2 (5-DIGIT)</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>∛32,768</div>
              {reached("ans_cr") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    32 (3³..4³ → 3) | End 8 → 2
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    Answer = 32 ✓
                  </div>
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_cr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.sky }}>3) DECIMAL RULE (÷ 3 PLACES)</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>∛0.000064</div>
              {reached("ans_cr") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    6 places ÷ 3 = 2 places | ∛64 = 4
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    Answer = 0.04 ✓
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
