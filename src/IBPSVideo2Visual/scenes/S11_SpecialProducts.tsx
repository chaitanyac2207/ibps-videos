import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S11_SpecialProducts: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 10);

  const phase = reached("pause_sp") ? "TRY" : reached("ant_rule") ? "VEDIC" : "WHY";
  const ring = pauseRing("pause_sp", "ans_sp", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="SYMMETRY & ANTYAYOR" />

      {/* Mirror Geometry: (50-4)(50+4) = 50² - 4² */}
      {!reached("ant_rule") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <GlowCard active glowColor={C.purple}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: C.purple }}>MIRROR ANCHOR SYMMETRY • 46 × 54 CENTERED AT 50</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28, marginTop: 16 }}>
              <div style={{ padding: "14px 26px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}`, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink }}>46</div>
                <div style={{ fontSize: 15, fontWeight: 900, color: C.sky }}>50 − 4</div>
              </div>
              <div style={{ padding: "16px 32px", borderRadius: 18, background: C.goldSoft, border: `3px solid ${C.gold}`, textAlign: "center" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>ANCHOR PILLAR</div>
                <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.ink }}>50</div>
              </div>
              <div style={{ padding: "14px 26px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}`, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink }}>54</div>
                <div style={{ fontSize: 15, fontWeight: 900, color: C.sky }}>50 + 4</div>
              </div>
            </div>
          </GlowCard>

          {reached("diff_ex") && (
            <GlowCard greenGlow>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.emerald, textAlign: "center" }}>
                (50 − 4)(50 + 4) = 50² − 4² = 2,500 − 16 = 2,484 ✓
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {/* Vedic Antyayor Dashakepi: Same Tens + Units Sum = 10 */}
      {reached("ant_rule") && !reached("pause_sp") && (
        <MathTraceBoard
          badge="VEDIC ANTYAYOR DASHAKEPI • TENS MATCH & UNITS ADD TO 10"
          prompt="Formula: [T × (T + 1)]  |  [U₁ × U₂]"
          accent={C.purple}
          greenGlow={reached("ant_ex")}
          rows={[
            { id: "a1", tag: "CONDITION", expr: "43 × 47 → Tens = 4 (same!), Units = 3 + 7 = 10 ✓", note: "Instant pattern check", tone: "purple", revealed: reached("ant_rule") },
            { id: "a2", tag: "ONE-LINE SOLVE", expr: "(4 × 5 = 20) | (3 × 7 = 21) = 2,021 ✓", note: "Also 62×68 = 4,216 ✓", tone: "green", revealed: reached("ant_ex"), active: reached("ant_ex") },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_sp") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — MIRROR SHORTCUTS" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_sp")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>ANCHOR AT 40</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>38 × 42</div>
              {reached("ans_sp") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>40² − 2² = 1,600 − 4 = 1,596 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_sp")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>ANTYAYOR (7=7, 4+6=10)</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>74 × 76</div>
              {reached("ans_sp") && <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(7×8) | (4×6) = 5,624 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
