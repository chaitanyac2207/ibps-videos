import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

const ApproxTraceCard: React.FC<{
  badge: string;
  raw: string;
  snap: string;
  calc: string;
  exact: string;
  solved: boolean;
}> = ({ badge, raw, snap, calc, exact, solved }) => (
  <div style={{ background: "#FFFFFF", border: `2.5px solid ${solved ? C.emerald : C.gold}`, borderRadius: 24, padding: "24px 30px", boxShadow: solved ? `0 16px 40px ${C.emeraldGlow}` : `0 14px 34px ${C.goldGlow}` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
      <span style={{ background: solved ? C.emerald : C.gold, color: "#FFFFFF", fontSize: 13, fontWeight: 900, padding: "6px 14px", borderRadius: 10 }}>{badge}</span>
      <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.muted }}>{exact}</span>
    </div>
    <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, textAlign: "center", marginBottom: 18 }}>
      {raw}
    </div>
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <div style={{ flex: 1, background: C.goldSoft, border: `2px solid ${C.gold}`, borderRadius: 16, padding: "14px 18px", textAlign: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>STEP 1 • FRIENDLY MAGNET SNAP</div>
        <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 6 }}>{snap}</div>
      </div>
      <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.emerald }}>⇒</span>
      <div style={{ flex: 1.1, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2.5px solid ${solved ? C.emerald : C.border}`, borderRadius: 16, padding: "14px 18px", textAlign: "center", opacity: solved ? 1 : 0.4 }}>
        <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • FAST RESULT</div>
        <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: "#065F46", marginTop: 6 }}>{calc}</div>
      </div>
    </div>
  </div>
);

export const S15_WorkedExamples3B: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 14);

  const phase = reached("pause_w3b") ? "TRY" : "EXAM";
  const ring = pauseRing("pause_w3b", "ans_w3b", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="6 APPROX TRACES" />

      {!reached("w3b_e1_q") && (
        <GlowCard active glowColor={C.emerald} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: C.emerald }}>PROOF THAT SMART ROUNDING MATCHES REAL CALCULATOR WITHIN ~1%</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
            6 Real Approximation Exam Questions • Snap → Solve → Compare Exact Value!
          </div>
        </GlowCard>
      )}

      {reached("w3b_e1_q") && !reached("w3b_e2") && (
        <ApproxTraceCard
          badge="TRACE 1 • DIVISION + PRODUCT"
          raw="1,599.8 ÷ 15.9 + 24.9 × 3.1 ≈ ?"
          snap="1,600 ÷ 16  +  25 × 3"
          calc="100 + 75 = 175 ✓"
          exact="Exact = 177.8 (< 1.6% error!)"
          solved={reached("w3b_e1")}
        />
      )}

      {reached("w3b_e2") && !reached("w3b_e3") && (
        <ApproxTraceCard
          badge="TRACE 2 • ROOT + PRODUCT"
          raw="√8,100.9 + 17.98 × 7.9 ≈ ?"
          snap="√8,100 (90)  +  18 × 8"
          calc="90 + 144 = 234 ✓"
          exact="Exact = 232.0 (< 0.9% error!)"
          solved
        />
      )}

      {reached("w3b_e3") && !reached("w3b_e4_q") && (
        <ApproxTraceCard
          badge="TRACE 3 • PERCENTAGE + PRODUCT"
          raw="35.02% of 799.7 − 14.9 × 4.1 ≈ ?"
          snap="35% of 800  −  15 × 4"
          calc="280 − 60 = 220 ✓"
          exact="Exact = 219.0 (< 0.5% error!)"
          solved
        />
      )}

      {reached("w3b_e4_q") && !reached("w3b_e5") && (
        <ApproxTraceCard
          badge="TRACE 4 • BALANCED UP/DOWN MULTIPLY"
          raw="48.9 × 11.1 − 399.7 ÷ 7.9 ≈ ?"
          snap="49(+0.1) × 11(−0.1)  −  400 ÷ 8"
          calc="539 − 50 = 489 ✓"
          exact="Exact = 492.2 (< 0.7% error!)"
          solved={reached("w3b_e4")}
        />
      )}

      {reached("w3b_e5") && !reached("w3b_e6_q") && (
        <ApproxTraceCard
          badge="TRACE 5 • NEARLY ZERO ERROR!"
          raw="14.98% of 1,201 + 9.9 × 20.2 ≈ ?"
          snap="15% of 1,200  +  10(+0.1) × 20(−0.2)"
          calc="180 + 200 = 380 ✓"
          exact="Exact = 379.9 (Only 0.03% error!)"
          solved
        />
      )}

      {reached("w3b_e6_q") && !reached("pause_w3b") && (
        <ApproxTraceCard
          badge="TRACE 6 • SMART DIVISIBLE ANCHOR"
          raw="3/7 of 497 + 5/9 of 1,079 ≈ ?"
          snap="Keep 497 (=7×71)!  Snap 1,079 → 1,080"
          calc="71×3 (213) + 120×5 (600) = 813 ✓"
          exact="Exact = 812.4 (Only 0.6 gap!)"
          solved={reached("w3b_e6")}
        />
      )}

      {reached("pause_w3b") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — FAST APPROXIMATION" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_w3b")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>1) BALANCE PRODUCT + ADD</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>9.98 × 30.1 + 199.7 ≈ ?</div>
              {reached("ans_w3b") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>10 × 30 + 200 = 500 ✓ (Exact 500.1!)</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_w3b")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>2) CLEAN DIVIDE − PRODUCT</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>4,999 ÷ 24.9 − 7.1 × 9.9 ≈ ?</div>
              {reached("ans_w3b") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>5,000 ÷ 25 − 7 × 10 = 200 − 70 = 130 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
