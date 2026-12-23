import React from "react";
import { useCurrentFrame } from "remotion";
import {
  FractionFifthsSeventhsDiagram,
  FractionHalvingVisualDiagram,
  FractionMeaningVisualDiagram,
  FractionOfNumberAndCompareDiagram,
  FractionThirdsMirrorDiagram,
} from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S18_FractionPercentSlicer: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 17);

  const phase = reached("pause_fp")
    ? "TRY"
    : reached("fp_cmp_why")
    ? "EXAM"
    : reached("fp_of1_q")
    ? "VEDIC"
    : reached("fp_why_pct")
    ? "WHY"
    : "WHAT";
  const ring = pauseRing("pause_fp", "ans_fp", 14);

  const halvesStage: 0 | 1 | 2 = reached("fp_fam1m") ? 2 : reached("fp_fam1b") ? 1 : 0;
  const thirdsStage: 0 | 1 | 2 = reached("fp_fam2_mirror") ? 2 : reached("fp_fam2b") ? 1 : 0;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="CAKE SLICER & BOX SPLIT" />

      {/* 1. Zero-Level Meaning of Fractions + Link to 100% */}
      {!reached("fp_fam1a") && <FractionMeaningVisualDiagram showPctLink={reached("fp_why_pct")} />}

      {/* 2. Family 1: Halving Slicer (1/2 -> 1/4 -> 1/8 -> 1/16 & 3/8, 5/8, 7/8) */}
      {reached("fp_fam1a") && !reached("fp_fam2a") && <FractionHalvingVisualDiagram stage={halvesStage} />}

      {/* 3. Family 2: Thirds Tree & 9 <-> 11 Mirror */}
      {reached("fp_fam2a") && !reached("fp_fam3a") && <FractionThirdsMirrorDiagram stage={thirdsStage} />}

      {/* 4A. Family 3A: Friendly Fifths & Over-100% (5/4 = 125%) */}
      {reached("fp_fam3a") && !reached("fp_primes1") && (
        <FractionFifthsSeventhsDiagram mode="fifths" stage={reached("fp_improper") ? 1 : 0} />
      )}

      {/* 4B. Family 3B: Deriving 1/13 to 1/19 via Half Cuts (Zero Blind Memorizing) */}
      {reached("fp_primes1") && !reached("fp_fam4a") && (
        <FractionFifthsSeventhsDiagram mode="primes" stage={reached("fp_primes2") ? 1 : 0} />
      )}

      {/* 5. Family 4: Magic Sevenths (14-Table + Leftover Bump) */}
      {reached("fp_fam4a") && !reached("fp_of1_q") && (
        <FractionFifthsSeventhsDiagram mode="sevenths" stage={reached("fp_fam4b") ? 1 : 0} />
      )}

      {/* 6A. Visual "Fraction OF a Number": Box Splitter 3/8 of 640 */}
      {reached("fp_of1_q") && !reached("fp_of2") && (
        <FractionOfNumberAndCompareDiagram mode="of_38" solved={reached("fp_of1_a")} />
      )}

      {/* 6B. Box Splitter 5/12 of 960 */}
      {reached("fp_of2") && !reached("fp_cmp_why") && <FractionOfNumberAndCompareDiagram mode="of_512" solved={true} />}

      {/* 7A. Fraction Compare: Why Cross-Multiply Works (Common 63-Slice Cake) */}
      {reached("fp_cmp_why") && !reached("fp_cmp_short") && (
        <FractionOfNumberAndCompareDiagram mode="cmp_same_base" solved={true} />
      )}

      {/* 7B. Bonus "1-Slice Missing" Compare Shortcut (7/8 vs 5/6) */}
      {reached("fp_cmp_short") && !reached("pause_fp") && (
        <FractionOfNumberAndCompareDiagram mode="cmp_short" solved={true} />
      )}

      {/* 8. Calm 14-Second Pause & Try + Step-by-Step Visual Answers */}
      {reached("pause_fp") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining}
            done={ring.done}
            promptText="14s CALM PAUSE & TRY — SOLVE FRACTIONS STEP BY STEP"
          />
          <div style={{ display: "flex", gap: 16 }}>
            <GlowCard greenGlow={reached("ans_fp")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>1) COUNT 1/16 SLICES AS %</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                7/16 = ? %
              </div>
              {reached("ans_fp") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    1 slice = 1/16 = 6.25%
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    7 × 6.25% = 43.75% ✓
                  </div>
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_fp")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.purple }}>2) DIVIDE BY BOTTOM BOXES FIRST</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                5/12 of 960 = ?
              </div>
              {reached("ans_fp") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    1 box = 960 ÷ 12 = 80
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    5 boxes = 5 × 80 = 400 ✓
                  </div>
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_fp")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>3) BOTTOM → UP CROSS COMPARE</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                Bigger: 5/9 or 4/7 ?
              </div>
              {reached("ans_fp") && (
                <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: "#FFFFFF", border: `1.5px solid ${C.emerald}` }}>
                  <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 800, color: C.sub }}>
                    Left 5×7=35  |  Right 4×9=36
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                    36 &gt; 35 ⇒ 4/7 Is Bigger ✓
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
