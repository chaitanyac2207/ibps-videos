import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S24_PlanOutro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { reached } = useSceneTiming(f, 23);

  const inEndCard = f > dur - 180;

  if (inEndCard) {
    return (
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            background: C.cardActive,
            border: `3px solid ${C.emerald}`,
            borderRadius: 28,
            padding: "44px 66px",
            textAlign: "center",
            boxShadow: `0 22px 60px ${C.emeraldGlow}`,
            maxWidth: 1120,
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 900, color: C.emerald, letterSpacing: 2 }}>
            VIDEO 3 VISUAL MASTERCLASS COMPLETED • 1 HOUR+ COMPLETE
          </div>
          <div style={{ fontSize: 50, fontWeight: 900, color: C.ink, marginTop: 12 }}>
            Simplification &amp; Approximation <span style={{ color: C.purple }}>100% Unlocked ✓</span>
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, color: C.teal, marginTop: 16 }}>
            Up Next → Video 4: Visual Number Series Pattern Mastery
          </div>
          <div style={{ width: "100%", height: 2, background: C.border, margin: "24px 0" }} />
          <div style={{ fontSize: 19, fontWeight: 700, color: C.sub }}>
            Complete your 100-Question Companion Worksheet &amp; pass all 5 Mastery Gates (≥17/20 in 15 mins)!
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
      {reached("out_cheat") && !reached("out_days1") && (
        <GlowCard active glowColor={C.purple} style={{ maxWidth: 1420, margin: "0 auto", width: "100%" }}>
          <div style={{ fontSize: 13.5, fontWeight: 900, color: C.purple }}>YOUR 5 VISUAL WEAPONS WALL CHEAT SHEET</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, marginTop: 12 }}>
            {[
              "1. Four-Step Machine: Scan → Group Zero Makers → Scissors Cancel → Calculate",
              "2. BODMAS Onion Layers + Brick Fences around '+' and '−' Signs",
              "3. Divide-First Fractions + 90° Swap + Dot-Shift LEGO Percentages",
              "4. Friendly Magnets + Linear Gap (N−g/2N) + UP-DOWN Error Balance",
              "5. Root-First Fractional Powers + Surd Conjugates + Russian-Doll Tail Unwrap ✓",
            ].map((item) => (
              <div key={item} style={{ fontFamily: MONO, fontSize: 19.5, fontWeight: 900, color: C.ink, padding: "10px 14px", background: "#F8FAFC", borderRadius: 12, border: `1.5px solid ${C.purple}` }}>
                {item}
              </div>
            ))}
          </div>
          {reached("out_habit") && (
            <div style={{ marginTop: 12, padding: "12px 16px", borderRadius: 14, background: C.emeraldSoft, border: `2px solid ${C.emerald}`, fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", textAlign: "center" }}>
              Daily 15-Min Sprint: 5 Simplification + 5 Approximation + 5 Mains Chains!
            </div>
          )}
        </GlowCard>
      )}

      {(!reached("out_cheat") || reached("out_days1")) && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 16 }}>
            <GlowCard active glowColor={C.teal} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>10-DAY MASTERY PLAN</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10, fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.ink }}>
                <div>• Days 1–3: Module 3A + Worksheet Levels 1–2</div>
                <div>• Days 4–6: Module 3B + Approx Set</div>
                <div>• Days 7–8: Module 3C + Levels 3–4</div>
                {reached("out_days2") && <div>• Day 9: Mixed Revision  |  Day 10: Timed 15-Min Test ✓</div>}
              </div>
            </GlowCard>

            {reached("out_notebook") && (
              <GlowCard active glowColor={C.gold} style={{ flex: 1, background: C.goldSoft }}>
                <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>4-COLUMN MISTAKE NOTEBOOK + FLASH CARDS</div>
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 12 }}>
                  1) Question  •  2) My Slip  •  3) Visual Fix  •  4) Root Cause?
                </div>
                <div style={{ fontSize: 17, fontWeight: 800, color: C.sub, marginTop: 10 }}>
                  Refresh Video 2 flash cards 10 mins daily!
                </div>
              </GlowCard>
            )}
          </div>

          {reached("out_end") && (
            <GlowCard greenGlow style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.emerald }}>
                Next Up → Video 4: Number Series Pattern Mastery! Start the 100-Q Worksheet Today ✓
              </div>
            </GlowCard>
          )}
        </div>
      )}
    </div>
  );
};
