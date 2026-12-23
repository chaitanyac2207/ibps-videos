import React from "react";
import { useCurrentFrame } from "remotion";
import { AlgebraCutawayDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S05_AlgebraIdentities: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 4);

  const phase = reached("pause_id") ? "TRY" : reached("id_quotient") ? "EXAM" : reached("id_sq_proof") ? "VEDIC" : "WHY";
  const ring = pauseRing("pause_id", "ans_id", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="SQUARE CUTAWAY" />

      {!reached("id_sq_proof") && <AlgebraCutawayDiagram mode="diff_sq" solved={reached("id_diff_ex1")} />}
      {reached("id_sq_proof") && !reached("id_quotient") && <AlgebraCutawayDiagram mode="sum_sq" solved={reached("id_sq_minus")} />}
      {reached("id_quotient") && !reached("pause_id") && <AlgebraCutawayDiagram mode="quotient" solved={reached("id_quotient_ex")} />}

      {reached("pause_id") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — SQUARE CUTAWAYS & QUOTIENT" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_id")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>1) DIFFERENCE OF SQUARES</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>(78² − 22²) ÷ 28</div>
              {reached("ans_id") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  (56 × 100) ÷ 28 = 2 × 100 = 200 ✓
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_id")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>2) 1-SECOND QUOTIENT PATTERN</div>
              <div style={{ fontFamily: MONO, fontSize: 27, fontWeight: 900, color: C.ink, marginTop: 8 }}>[(63+27)² − (63−27)²] ÷ (63×27)</div>
              {reached("ans_id") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  4ab ÷ ab = 4 ✓ (Zero Arithmetic!)
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
