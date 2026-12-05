import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard } from "../ui";

export const S12_ErrorControl: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 11);

  const inConcept = !reached("card_bad");
  const inMeters = reached("card_bad");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="RULE 3 • WHAT IS ROUNDING ERROR DRIFT?"
          title="Addition Keeps Errors Tiny — Multiplication Multiplies Errors!"
          meaning="Rounding by 0.3 in addition stays just 0.3. Rounding by 0.4 in multiplication or squares explodes exponentially!"
          accent={C.gold}
          points={[
            { badge: "+ / − SAFE", text: "100.3 ⟶ 100 in Addition/Subtraction adds only 0.3 total drift", visible: true, tone: "teal" },
            { badge: "× / ² DANGER", text: "4.6² rounded UP to 5² turns a small +0.4 tweak into a massive +18.1% jump!", visible: true, active: true, tone: "coral" },
          ]}
        />
      )}

      {inMeters && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18 }}>
          {reached("card_bad") && (
            <GlowCard active={activeCue === "card_bad"} accent={C.coral} style={{ padding: "26px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.coral, padding: "4px 10px", borderRadius: 8 }}>
                  DANGER ZONE • +18.1% ERROR
                </span>
                <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 14 }}>4.6 × 4.6 = 21.16</div>
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 800, color: C.coral, marginTop: 8 }}>Rough Round: 5 × 5 = 25 ❌</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.sub, marginTop: 8 }}>Drift: +3.84 above true product</div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: C.coral, marginBottom: 6 }}>ERROR METER: +18.1% TOO HIGH</div>
                <div style={{ height: 14, background: C.trackBg, borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ width: "90%", height: "100%", background: C.coral, borderRadius: 8 }} />
                </div>
              </div>
            </GlowCard>
          )}

          {reached("card_good") ? (
            <GlowCard active={activeCue === "card_good"} accent={C.gold} style={{ padding: "26px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.gold, padding: "4px 10px", borderRadius: 8 }}>
                  SAFE HALF-STEP • −4.3% ERROR
                </span>
                <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 14 }}>4.6 × 4.6 = 21.16</div>
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 800, color: C.emerald, marginTop: 8 }}>Close Round: 4.5² = 20.25 ✓</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.sub, marginTop: 8 }}>18.6² (346) ⟶ Use 18.5² = 342.25!</div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: C.emerald, marginBottom: 6 }}>ERROR METER: ONLY −4.3%</div>
                <div style={{ height: 14, background: C.trackBg, borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ width: "24%", height: "100%", background: C.emerald, borderRadius: 8 }} />
                </div>
              </div>
            </GlowCard>
          ) : (
            <div />
          )}

          {reached("card_cancel") ? (
            <GlowCard active={activeCue === "card_cancel"} emeraldGlow={activeCue === "card_cancel"} accent={C.emerald} style={{ padding: "26px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.emerald, padding: "4px 10px", borderRadius: 8 }}>
                  PRO BALANCE • 0.01% ERROR
                </span>
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 14 }}>19.8 × 20.2 = 399.96</div>
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 800, color: C.emerald, marginTop: 8 }}>+0.2 &amp; −0.2 Cancel: 20×20 = 400 ✓</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.sub, marginTop: 8 }}>Golden Rule: Round 1 UP, 1 DOWN!</div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: C.emerald, marginBottom: 6 }}>ERROR METER: VIRTUALLY ZERO (0.01%)</div>
                <div style={{ height: 14, background: C.trackBg, borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ width: "3%", height: "100%", background: C.emerald, borderRadius: 8 }} />
                </div>
              </div>
            </GlowCard>
          ) : (
            <div />
          )}
        </div>
      )}
    </div>
  );
};
