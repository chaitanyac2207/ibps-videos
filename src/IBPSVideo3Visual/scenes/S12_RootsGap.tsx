import React from "react";
import { useCurrentFrame } from "remotion";
import { ApproxMagnetDiagram, CubeRootVisualBridgeDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S12_RootsGap: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 11);

  const phase = reached("pause_rg") ? "TRY" : reached("rg_gap_why") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_rg", "ans_rg", 14);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="CUBE BRACKETS & LINEAR GAP" />

      {/* 1. Intro Square Root Bracket */}
      {!reached("rg_cu") && (
        <div style={{ display: "flex", gap: 20 }}>
          <GlowCard active glowColor={C.teal} style={{ flex: 1, textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>SQUARE ROOT BRACKET</div>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 10 }}>√2,410 ≈ 49 ✓</div>
            <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 800, color: C.sub, marginTop: 8 }}>49² = 2,401 (Sits right next to 2,410!)</div>
          </GlowCard>
          <GlowCard active glowColor={C.purple} style={{ flex: 1, textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>CUBE ROOT BRACKET</div>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 10 }}>∛3,370 ≈ 15 ✓</div>
            <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 800, color: C.sub, marginTop: 8 }}>15³ = 3,375 (Let&apos;s see EVERY Cube Root rule clearly!)</div>
          </GlowCard>
        </div>
      )}

      {/* 2. Exact Cube Root Recap (3-Digit Curtain + Swap Pairs) */}
      {reached("rg_cu") && !reached("rg_cu_dec") && <CubeRootVisualBridgeDiagram mode="exact_curtain" />}

      {/* 3. Simplification Decimal Cube Root Rule (÷ 3 Places) */}
      {reached("rg_cu_dec") && !reached("rg_cu_approx") && <CubeRootVisualBridgeDiagram mode="decimal_div3" />}

      {/* 4. Approximation 11^3..15^3 Cube Anchor Ruler */}
      {reached("rg_cu_approx") && !reached("rg_gap_why") && <CubeRootVisualBridgeDiagram mode="approx_ruler" />}

      {/* 5. Square Root Non-Perfect Linear Gap Zoom */}
      {reached("rg_gap_why") && !reached("pause_rg") && (
        <ApproxMagnetDiagram mode="gap_trace" solved={reached("rg_gap_ans")} />
      )}

      {/* 6. Pause & Try */}
      {reached("pause_rg") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining}
            done={ring.done}
            promptText="14s CALM PAUSE & TRY — SQUARE & CUBE ROOTS"
          />
          <div style={{ display: "flex", gap: 18 }}>
            <GlowCard greenGlow={reached("ans_rg")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>1) ESTIMATE SQUARE BRACKET</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>√2,410 + 15.1² ≈ ?</div>
              {reached("ans_rg") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  49 + 225 = 274 ✓ (Exact 277.1)
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_rg")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>2) CUBE ANCHOR + DECIMAL ÷3</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>∛3,370 + ∛0.008 ≈ ?</div>
              {reached("ans_rg") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  15 + 0.2 = 15.2 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
