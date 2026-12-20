import React from "react";
import { useCurrentFrame } from "remotion";
import { VedicCubeRootSplitterDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S17_VedicCubeRoot: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 16);

  const phase = reached("pause_cr") ? "TRY" : reached("cr_ex1_a") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_cr", "ans_cr", 12);

  const crMode: "6859_left" | "6859_done" | "5832_done" = reached("cr_ex2")
    ? "5832_done"
    : reached("cr_ex1_b")
    ? "6859_done"
    : "6859_left";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="SWAP-PAIR MIRROR" />

      {/* Bidirectional Swap Mirror Visual */}
      {!reached("cr_ex1_a") && (
        <div style={{ display: "flex", gap: 20 }}>
          <GlowCard active glowColor={C.purple} style={{ flex: 1, background: C.purpleSoft, textAlign: "center" }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: C.purple }}>UNIQUE LAST DIGITS • ZERO AMBIGUITY!</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.ink, marginTop: 10 }}>Only 2 Pairs Swap With Each Other:</div>
            {reached("cr_mirror") && (
              <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 16 }}>
                <div style={{ background: "#FFFFFF", border: `3px solid ${C.purple}`, borderRadius: 16, padding: "16px 28px", fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.purple }}>
                  2 ⇄ 8
                </div>
                <div style={{ background: "#FFFFFF", border: `3px solid ${C.gold}`, borderRadius: 16, padding: "16px 28px", fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.gold }}>
                  3 ⇄ 7
                </div>
              </div>
            )}
          </GlowCard>

          {reached("cr_mirror") && (
            <GlowCard active glowColor={C.teal} style={{ flex: 0.9, textAlign: "center" }}>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: C.teal }}>ALL OTHER DIGITS STAY IDENTICAL</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 18 }}>
                1→1 • 4→4 • 5→5
              </div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                6→6 • 9→9 • 0→0
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {/* Visual 3-Digit Curtain Shield & Swap Portal Splitter */}
      {reached("cr_ex1_a") && !reached("pause_cr") && <VedicCubeRootSplitterDiagram mode={crMode} />}

      {/* Pause & Try */}
      {reached("pause_cr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — INSTANT CUBE ROOTS" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_cr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>QUESTION 1</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>∛12,167</div>
              {reached("ans_cr") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>12 (2³..3³ → 2) | 7 ⇄ 3 ⇒ 23 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_cr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>QUESTION 2</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>∛32,768</div>
              {reached("ans_cr") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>32 (3³..4³ → 3) | 8 ⇄ 2 ⇒ 32 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
