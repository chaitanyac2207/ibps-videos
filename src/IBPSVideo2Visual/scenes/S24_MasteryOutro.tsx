import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S24_MasteryOutro: React.FC<{ dur: number }> = ({ dur }) => {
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
            padding: "46px 68px",
            textAlign: "center",
            boxShadow: `0 22px 60px ${C.emeraldGlow}`,
            maxWidth: 1120,
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 900, color: C.emerald, letterSpacing: 2 }}>
            VIDEO 2 VISUAL MASTERCLASS COMPLETED • 62+ MINUTES
          </div>
          <div style={{ fontSize: 52, fontWeight: 900, color: C.ink, marginTop: 12 }}>
            Zero-Level Intuition + <span style={{ color: C.purple }}>Vedic Speed</span> Locked!
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, color: C.teal, marginTop: 16 }}>
            Up Next → Video 3: Real IBPS Prelims &amp; Mains Simplification
          </div>
          <div style={{ width: "100%", height: 2, background: C.border, margin: "24px 0" }} />
          <div style={{ fontSize: 19, fontWeight: 700, color: C.sub }}>
            Pass the 5 Mastery Gates (≥ 17/20 in 15 mins) — zero extra basics course needed!
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      {/* Top 2-Second Flashcard Conveyor + 5 Mastery Gates */}
      <div style={{ display: "flex", gap: 20 }}>
        {/* Flashcard Loop Visual */}
        <GlowCard active glowColor={C.teal} style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>2-SECOND SPACED FLASHCARD ENGINE</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 6 }}>10 Minutes Daily Lock</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
            <div style={{ padding: "12px 16px", borderRadius: 12, background: C.emeraldSoft, border: `2px solid ${C.emerald}`, fontWeight: 800, fontSize: 16.5, color: "#065F46" }}>
              ✓ Answered &lt; 2s → Move to DONE Box (Review Day 3 &amp; Day 7)
            </div>
            {reached("m_loop") && (
              <div style={{ padding: "12px 16px", borderRadius: 12, background: C.goldSoft, border: `2px solid ${C.gold}`, fontWeight: 800, fontSize: 16.5, color: C.ink }}>
                ↻ Took &gt; 2s → Keep in PRACTICE Box (Tomorrow drill)
              </div>
            )}
          </div>
        </GlowCard>

        {/* 5 Mastery Gates */}
        {reached("m_gates") && (
          <GlowCard greenGlow style={{ flex: 1.15 }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>YOUR 5 MASTERY GATES BEFORE VIDEO 3</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
              {[
                "1. Rapid Tables, 1²–30² & Cubes Recall ≥ 90%",
                "2. Vedic Crosswise, Base-100 & Friendly ≥ 85%",
                "3. Roots (Vilokanam) & Fractions Table ≥ 85%",
                "4. All 10 Mark-Killing Traps Shield ≥ 90%",
                "5. Final Timed Sprint: 17+/20 in 15 Mins ✓",
              ].map((g) => (
                <div key={g} style={{ fontFamily: MONO, fontSize: 17, fontWeight: 900, color: C.ink, padding: "6px 12px", background: "#FFFFFF", borderRadius: 10, border: `1px solid ${C.border}` }}>
                  {g}
                </div>
              ))}
            </div>
          </GlowCard>
        )}
      </div>

      {/* Bottom 4-Column Mistake Log + Next Video Callout */}
      {reached("m_log") && (
        <GlowCard active glowColor={C.gold} style={{ background: C.goldSoft }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>WEEKEND MISTAKE LOG (4 COLUMNS)</div>
              <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                1) Question  •  2) My Slip  •  3) Right Visual Path  •  4) Memory / Method / Careless?
              </div>
            </div>
            {reached("m_end") && (
              <div style={{ background: C.emerald, color: "#FFFFFF", padding: "10px 20px", borderRadius: 14, fontWeight: 900, fontSize: 17 }}>
                Ready for Video 3 →
              </div>
            )}
          </div>
        </GlowCard>
      )}
    </div>
  );
};
