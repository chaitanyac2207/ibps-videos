import React from "react";
import { useCurrentFrame } from "remotion";
import { ErrorSpeedometerDiagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S21_ApproximationGauge: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 20);

  const phase = reached("pause_app") ? "TRY" : reached("app_rules") ? "EXAM" : "WHY";
  const ring = pauseRing("pause_app", "ans_app", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="BALANCED ROUNDING" />

      {/* Red vs Green Speedometer Error Gauges */}
      {!reached("app_rules") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {!reached("app_red") && (
            <GlowCard active glowColor={C.teal}>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: C.teal }}>APPROXIMATION SECRET • ROUNDING ERRORS MULTIPLY IN PRODUCTS!</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: C.ink, marginTop: 8 }}>
                In +/− errors stay tiny, but in × and ÷ careless rounding pushes you to the wrong option!
              </div>
            </GlowCard>
          )}

          {reached("app_red") && (
            <div style={{ display: "flex", gap: 22 }}>
              <ErrorSpeedometerDiagram
                tone="red"
                errorPct={18}
                label="DANGER • WILD ROUNDING"
                expr="4.6 × 4.6 → 5 × 5"
                approx="Gives 25 (+18% OFF!)"
                exact="Exact = 21.16"
              />
              {reached("app_green") && (
                <ErrorSpeedometerDiagram
                  tone="green"
                  errorPct={0.01}
                  label="SAFE • UP + DOWN BALANCE ✓"
                  expr="19.8 ↑ 20  ×  20.2 ↓ 20"
                  approx="Gives 400 (0.01% ERR!)"
                  exact="Exact = 399.96 ✓"
                />
              )}
            </div>
          )}
        </div>
      )}

      {/* 3-Rule Shield */}
      {reached("app_rules") && !reached("pause_app") && (
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { t: "RULE 1 • % TO FRACTION", d: "24.98% → 1/4, 33.4% → 1/3, 12.48% → 1/8", col: C.teal, soft: C.tealSoft },
            { t: "RULE 2 • SQUARE ANCHOR", d: "√2,410 → near 49² (2,401) ⇒ ≈ 49.1", col: C.purple, soft: C.purpleSoft },
            { t: "RULE 3 • OPTION GAPS", d: "If options sit 10+ apart, fast round! Close? Tight balance!", col: C.gold, soft: C.goldSoft },
          ].map((r) => (
            <GlowCard key={r.t} active glowColor={r.col} style={{ flex: 1, background: r.soft }}>
              <div style={{ fontSize: 13.5, fontWeight: 900, color: r.col }}>{r.t}</div>
              <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 10 }}>{r.d}</div>
            </GlowCard>
          ))}
        </div>
      )}

      {/* Pause & Try */}
      {reached("pause_app") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — BALANCED APPROXIMATION" />
          <GlowCard greenGlow={reached("ans_app")} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: C.teal }}>APPROXIMATE UNDER 15 SECONDS</div>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 10 }}>
              1,599.8 ÷ 15.9 + 24.9 × 3.1 ≈ ?
            </div>
            {reached("ans_app") && (
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 14 }}>
                (1,600 ÷ 16 = 100) + (25 × 3 = 75) ≈ 175 ✓  [Exact ≈ 177.8]
              </div>
            )}
          </GlowCard>
        </div>
      )}
    </div>
  );
};
