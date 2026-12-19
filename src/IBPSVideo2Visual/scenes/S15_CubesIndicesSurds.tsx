import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

const CUBES_1_10 = [1, 8, 27, 64, 125, 216, 343, 512, 729, 1000];
const CUBES_11_15 = [1331, 1728, 2197, 2744, 3375];

export const S15_CubesIndicesSurds: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 14);

  const phase = reached("pause_ind") ? "TRY" : reached("ind_frac") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_ind", "ans_ind", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="CUBES, INDICES & SURDS" />

      {/* Cubes 1-15 */}
      {!reached("ind_laws") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: "#FFFFFF", border: `2px solid ${C.teal}`, borderRadius: 20, padding: "14px 20px" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.teal, marginBottom: 8 }}>3D VOLUMES • CUBES 1³ TO 10³</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 8 }}>
              {CUBES_1_10.map((v, i) => (
                <div key={v} style={{ background: C.tealSoft, borderRadius: 10, padding: "8px 4px", textAlign: "center" }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: C.teal }}>{i + 1}³</div>
                  <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {reached("cb_15") && (
            <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 20, padding: "14px 20px" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold, marginBottom: 8 }}>EXAM GOLD CUBES • 11³ TO 15³ (DIRECT SIMPLIFICATION TRIGGERS)</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
                {CUBES_11_15.map((v, i) => (
                  <div key={v} style={{ background: C.goldSoft, border: `2px solid ${C.goldFill}`, borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 900, color: C.gold }}>{11 + i}³</div>
                    <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>{v.toLocaleString("en-IN")}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Indices & Surds Visual Rules */}
      {reached("ind_laws") && !reached("pause_ind") && (
        <MathTraceBoard
          badge="INDICES, FRACTIONAL POWERS & SURDS"
          prompt="Powers Stack & Cancel Cleanly"
          accent={C.purple}
          greenGlow={reached("surd_rules")}
          rows={[
            { id: "i1", tag: "4 INDEX LAWS", expr: "2³ × 2⁴ = 2⁷ (128)  |  2⁵ ÷ 2² = 2³ (8)  |  a⁰ = 1  |  2⁻³ = 1/8", tone: "teal", revealed: reached("ind_laws") },
            { id: "i2", tag: "FRAC POWER", expr: "27^(2/3) → (∛27)² = 3² = 9 ✓", note: "Bottom = Root, Top = Power", tone: "purple", revealed: reached("ind_frac") },
            { id: "i3", tag: "SURDS LAWS", expr: "√12 × √3 = √36 = 6 ✓  |  (√5 + √3)(√5 − √3) = 5 − 3 = 2 ✓", tone: "green", revealed: reached("surd_rules"), active: reached("surd_rules") },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_ind") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — FRACTIONAL POWERS & SURDS" />
          <div style={{ display: "flex", gap: 18 }}>
            {[
              { q: "1) 16^(3/4)", a: "(⁴√16)³ = 2³ = 8 ✓" },
              { q: "2) 32^(-2/5)", a: "(⁵√32)⁻² = 2⁻² = 1/4 ✓" },
              { q: "3) √98 ÷ √2", a: "√(98 ÷ 2) = √49 = 7 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_ind")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_ind") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
