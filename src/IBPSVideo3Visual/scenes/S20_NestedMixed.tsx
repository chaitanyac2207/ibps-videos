import React from "react";
import { useCurrentFrame } from "remotion";
import { MixedFractionCakeVisualDiagram, NestedRootsMixedSplitDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S20_NestedMixed: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 19);

  const phase = reached("pause_nm")
    ? "TRY"
    : reached("nm_borrow1")
    ? "EXAM"
    : reached("nm_frac_why")
    ? "VEDIC"
    : "WHAT";
  const ring = pauseRing("pause_nm", "ans_nm", 14);

  const mixedMode = reached("nm_borrow1")
    ? "borrow"
    : reached("nm_frac_lcm")
    ? "split_diff"
    : reached("nm_frac1")
    ? "split_same"
    : "meaning";

  const mixedStage: 0 | 1 =
    mixedMode === "split_same"
      ? reached("nm_frac2")
        ? 1
        : 0
      : mixedMode === "borrow"
      ? reached("nm_borrow2")
        ? 1
        : 0
      : 1;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="NESTED ROOTS & CAKE MIXED SPLIT" />

      {/* Part 1: Russian-Doll Nested Roots */}
      {!reached("nm_frac_why") && <NestedRootsMixedSplitDiagram mode="nested" solved={reached("nm_root2")} />}

      {/* Part 2: Zero-Level Mixed Fractions (Meaning -> Same Bottom -> LCM Bottom -> Borrow Cake) */}
      {reached("nm_frac_why") && !reached("pause_nm") && (
        <MixedFractionCakeVisualDiagram mode={mixedMode} stage={mixedStage} />
      )}

      {/* Calm Pause & Try */}
      {reached("pause_nm") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining}
            done={ring.done}
            promptText="14s CALM PAUSE & TRY — MIXED CAKE & NESTED ROOTS"
          />
          <div style={{ display: "flex", gap: 16 }}>
            <GlowCard greenGlow={reached("ans_nm")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.purple }}>1) UNWRAP TAIL TO FRONT</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>√(31 + √(21 + √16)) = ?</div>
              {reached("ans_nm") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  √16=4 → √25=5 → √36 = 6 ✓
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_nm")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>2) VEDIC MIXED SPLIT</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>14¾ + 6¼ − 5 = ?</div>
              {reached("ans_nm") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  (14+6−5=15) + (3/4+1/4=1) = 16 ✓
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_nm")} style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.coral }}>3) BORROW 1 WHOLE BAR</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>10⅕ − 4⅗ = ?</div>
              {reached("ans_nm") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  9 + 6/5 − 4⅗ = 5 + 3/5 = 5⅗ ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
