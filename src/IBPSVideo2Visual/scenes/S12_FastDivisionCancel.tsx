import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S12_FastDivisionCancel: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 11);

  const phase = reached("pause_divc") ? "TRY" : reached("canc_1") ? "EXAM" : "VEDIC";
  const ring = pauseRing("pause_divc", "ans_divc", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="FLIP LENS & SCISSORS" />

      {/* Division Reverse Scaling Lens */}
      {!reached("canc_1") && (
        <MathTraceBoard
          badge="REVERSE GEAR DIVISION • NEVER LONG DIVIDE 5, 25 OR 18"
          prompt="Flip Division Into Easy Multiplication"
          accent={C.teal}
          greenGlow={reached("div_split")}
          rows={[
            { id: "d1", tag: "÷5 = ×2 ÷10", expr: "640 ÷ 5 → (640 × 2) ÷ 10 = 1,280 ÷ 10 = 128 ✓", tone: "teal", revealed: reached("div_5") },
            { id: "d2", tag: "÷25 = ×4 ÷100", expr: "1,750 ÷ 25 → (1,750 × 4) ÷ 100 = 7,000 ÷ 100 = 70 ✓", note: "÷125 = ×8 ÷1,000", tone: "sky", revealed: reached("div_25") },
            { id: "d3", tag: "FACTOR SPLIT", expr: "2,430 ÷ 18 (18 = 9 × 2) → 2,430 ÷ 9 = 270 → ÷2 = 135 ✓", note: "Split big divisors!", tone: "green", revealed: reached("div_split"), active: reached("div_split") },
          ]}
        />
      )}

      {/* Cancellation Scissors */}
      {reached("canc_1") && !reached("pause_divc") && (
        <MathTraceBoard
          badge="CANCELLATION SCISSORS • SHRINK NUMBERS BEFORE MULTIPLYING"
          prompt="(84 × 45) ÷ (63 × 15) = ?"
          accent={C.gold}
          greenGlow={reached("canc_2")}
          rows={[
            { id: "c1", tag: "STOP SIGN ✋", expr: "Do NOT compute 84 × 45 first!", note: "Huge numbers trap", tone: "coral", revealed: reached("canc_1") },
            { id: "c2", tag: "CUT PAIRS ✂", expr: "(84 ÷ 63 = 4/3)  ×  (45 ÷ 15 = 3)  ⇒  (4/3) × 3 = 4 ✓", note: "Solved in 4 seconds!", tone: "green", revealed: reached("canc_2"), active: reached("canc_2") },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_divc") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — REVERSE DIVISION & SCISSORS" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_divc")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>REVERSE SCALE</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>1,350 ÷ 25</div>
              {reached("ans_divc") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>1,350 × 4 ÷ 100 = 54 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_divc")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>SCISSORS CUT</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>(72 × 35) ÷ (28 × 15)</div>
              {reached("ans_divc") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(7/3) × (72/28=18/7) = 18÷3 = 6 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
