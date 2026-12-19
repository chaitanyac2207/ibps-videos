import React from "react";
import { useCurrentFrame } from "remotion";
import { PercentSwapRectDiagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S19_PercentRotation: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 18);

  const phase = reached("pause_pct") ? "TRY" : reached("pr_lego1") ? "VEDIC" : "WHY";
  const ring = pauseRing("pause_pct", "ans_pct", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="90° SWAP & LEGO %" />

      {/* 90-Degree Percentage Rotation Diagram */}
      {!reached("pr_lego1") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <PercentSwapRectDiagram swapped={reached("pr_swap1")} />
          {reached("pr_swap2") && (
            <GlowCard greenGlow>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, textAlign: "center" }}>
                36% of 250 = 250% of 36 (2.5 × 36) = 90 ✓   |   64% of 25 = 25% of 64 = 16 ✓
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {/* 10% / 1% LEGO Brick Stacker */}
      {reached("pr_lego1") && !reached("pause_pct") && (
        <MathTraceBoard
          badge="10% & 1% LEGO BRICK BUILDER • NO PEN NEEDED"
          prompt="18% of 350 = ?"
          accent={C.gold}
          greenGlow={reached("pr_lego2")}
          rows={[
            { id: "l1", tag: "DOT SHIFT", expr: "10% = move decimal 1 left (35)  |  1% = move decimal 2 left (3.5)", tone: "sky", revealed: reached("pr_lego1") },
            { id: "l2", tag: "LEGO BUILD", expr: "20% (70) − 2% (2 × 3.5 = 7) = 63 ✓", note: "Or 10%(35) + 8%(28) = 63!", tone: "green", revealed: reached("pr_lego2"), active: reached("pr_lego2") },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_pct") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — ROTATE & STACK" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_pct")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>FRACTION TABLE COMBO</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>12.5% of 480 + 62.5% of 320</div>
              {reached("ans_pct") && <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>60 + 200 = 260 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_pct")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>20% − 2% LEGO</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>18% of 650</div>
              {reached("ans_pct") && <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>130 − 13 = 117 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
