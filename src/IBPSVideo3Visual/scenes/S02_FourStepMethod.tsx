import React from "react";
import { useCurrentFrame } from "remotion";
import { FourStepZeroHunterDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S02_FourStepMethod: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 1);

  const phase = reached("pause_fs")
    ? "TRY"
    : reached("fs_ex4_s1")
    ? "EXAM"
    : reached("fs_ex1_q")
    ? "VEDIC"
    : reached("fs_pipe")
    ? "WHY"
    : "WHAT";
  const ring = pauseRing("pause_fs", "ans_fs", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="SCAN • GROUP • CANCEL" />

      {!reached("fs_ex1_q") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <GlowCard active glowColor={C.gold} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 900, color: C.coral }}>GOLDEN RULE • NEVER MULTIPLY BLINDLY LEFT TO RIGHT!</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>
              Shrink Numbers First Using These 4 Visual Steps
            </div>
          </GlowCard>
          {reached("fs_pipe") && (
            <div style={{ display: "flex", gap: 14 }}>
              {[
                { n: "1. SCAN", d: "Spot 25, 100, 125 & friendly divisors", col: C.teal, soft: C.tealSoft },
                { n: "2. GROUP", d: "Pair zero makers (125×8, 25×4, 2×5)", col: C.purple, soft: C.purpleSoft },
                { n: "3. CANCEL", d: "Cut top & bottom like scissors BEFORE ×", col: C.gold, soft: C.goldSoft },
                { n: "4. CALCULATE", d: "Finish tiny leftover numbers cleanly", col: C.emerald, soft: C.emeraldSoft },
              ].map((s) => (
                <GlowCard key={s.n} active glowColor={s.col} style={{ flex: 1, background: s.soft, textAlign: "center" }}>
                  <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: s.col }}>{s.n}</div>
                  <div style={{ fontSize: 16.5, fontWeight: 800, color: C.ink, marginTop: 8 }}>{s.d}</div>
                </GlowCard>
              ))}
            </div>
          )}
        </div>
      )}

      {reached("fs_ex1_q") && !reached("fs_ex2_q") && (
        <FourStepZeroHunterDiagram mode="group125" solved={reached("fs_ex1_ans")} />
      )}

      {reached("fs_ex2_q") && !reached("fs_ex3") && (
        <FourStepZeroHunterDiagram mode="scissors84" solved={reached("fs_ex2_ans")} />
      )}

      {reached("fs_ex3") && !reached("pause_fs") && (
        <FourStepZeroHunterDiagram mode="divide36" solved={reached("fs_ex4_ans")} />
      )}

      {reached("pause_fs") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — GROUP & DIVIDE FIRST" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_fs")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>1) ZERO-HUNTER GROUP</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>25 × 24 × 5 = ?</div>
              {reached("ans_fs") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  (25 × 4) × (6 × 5) = 100 × 30 = 3,000 ✓
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_fs")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>2) DIVIDE FIRST RULE</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>56 × 15 ÷ 14 = ?</div>
              {reached("ans_fs") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  (56 ÷ 14) × 15 = 4 × 15 = 60 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
