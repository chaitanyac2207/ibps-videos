import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard } from "../ui";

export const S22_RoadmapAndOutro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 21);

  const endCardStart = Math.max(0, dur - 300);
  const showEndCard = f >= endCardStart;
  const endCardOp = showEndCard ? interpolate(f, [endCardStart, endCardStart + 24], [0, 1], CL) : 0;
  const mainOp = showEndCard ? interpolate(f, [endCardStart, endCardStart + 24], [1, 0], CL) : 1;

  const days = [
    { d: "DAYS 1–3", focus: "Module 2A + Level 1 (20 Qs)", desc: "Lock 1–30 squares, cubes, roots & fraction table", show: reached("d1"), act: activeCue === "d1", c: C.teal },
    { d: "DAYS 4–6", focus: "Module 2B + Level 2 (30 Qs)", desc: "Left-to-right add, 5/25/125, ×11 & % hacks", show: reached("d2"), act: activeCue === "d2", c: C.sky },
    { d: "DAYS 7–9", focus: "Module 2C + Levels 3 & 4 (30 Qs)", desc: "Cross multiply, quick squares & trap shield", show: reached("d3"), act: activeCue === "d3", c: C.gold },
    { d: "DAY 10", focus: "Level 5 Timed Test (20 Qs / 15m)", desc: "Score ≥ 17/20 to enter Video 3 with full speed!", show: reached("d4"), act: activeCue === "d4", c: C.emerald },
  ];

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #F8FAFC 55%, #FEF3C7 100%)", fontFamily: FONT }}>
      {/* Main 10-Day Action Plan Screen */}
      <AbsoluteFill style={{ padding: "28px 56px 168px 56px", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: mainOp }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px solid ${C.line}`, paddingBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", padding: "7px 18px", borderRadius: 12, fontWeight: 900, fontSize: 16 }}>
              10-DAY MASTERY PLAN
            </span>
            <span style={{ fontSize: 24, fontWeight: 900, color: C.ink }}>Your Practice System &amp; Up Next</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 900, color: C.gold, background: C.goldSoft, padding: "6px 14px", borderRadius: 16 }}>
            COMPANION WORKSHEET: 100 VERIFIED Qs
          </span>
        </div>

        {/* Middle Grid: alignItems center prevents blank whitespace stretch inside left card */}
        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.95fr", gap: 22, flex: 1, marginTop: 16, alignItems: "center" }}>
          <GlowCard active={activeCue === "d1" || activeCue === "d2" || activeCue === "d3" || activeCue === "d4"} accent={C.teal} style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>STEP-BY-STEP STUDY TIMETABLE</span>
              <div style={{ fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 3 }}>10-Day Schedule to Double Your Speed</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {days.map((dy) =>
                dy.show ? (
                  <div key={dy.d} style={{ display: "flex", alignItems: "center", gap: 14, background: dy.act ? `${dy.c}12` : C.rowBg, border: `1.5px solid ${dy.act ? dy.c : `${dy.c}55`}`, borderRadius: 14, padding: "14px 16px" }}>
                    <span style={{ fontFamily: MONO, minWidth: 96, fontSize: 13, fontWeight: 900, color: "#FFFFFF", background: dy.c, padding: "7px 10px", borderRadius: 9, textAlign: "center" }}>
                      {dy.d}
                    </span>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 900, color: C.ink }}>{dy.focus}</div>
                      <div style={{ fontSize: 13.5, color: C.sub }}>{dy.desc}</div>
                    </div>
                  </div>
                ) : null
              )}
            </div>
          </GlowCard>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, justifyContent: "center" }}>
            {reached("notebook") && (
              <GlowCard active={activeCue === "notebook"} accent={C.gold} style={{ padding: "20px 22px" }}>
                <span style={{ fontSize: 12, fontWeight: 900, color: C.gold, letterSpacing: 1.2 }}>4-COLUMN MISTAKE NOTEBOOK</span>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Log &amp; Review Every Weekend</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 12 }}>
                  {["1. Question", "2. Wrong Ans", "3. Right Ans", "4. Why? (Mem/Method/Slip)"].map((col) => (
                    <div key={col} style={{ background: C.goldSoft, border: `1.5px solid ${C.gold}60`, borderRadius: 10, padding: "10px 6px", textAlign: "center", fontSize: 12.5, fontWeight: 900, color: C.ink }}>
                      {col}
                    </div>
                  ))}
                </div>
              </GlowCard>
            )}

            {reached("next_v3") && (
              <GlowCard active={activeCue === "next_v3"} accent={C.teal} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, background: `linear-gradient(135deg, ${C.tealSoft}, #FFFFFF)` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>UP NEXT IN PLAYLIST</span>
                  <span style={{ fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.gold, padding: "4px 12px", borderRadius: 8 }}>VIDEO 3</span>
                </div>
                <div style={{ fontSize: 25, fontWeight: 900, color: C.ink }}>Simplification &amp; Approximation: Real Exam Patterns</div>
                <div style={{ fontSize: 14.5, color: C.sub }}>
                  Apply every shortcut from Video 2 to Prelims &amp; Mains live past-year papers!
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 4 }}>
                  {["4-Step Simplification", "% & Fraction Combos", "Approximation Rules", "Mains Long Chains"].map((t) => (
                    <div key={t} style={{ background: "#FFFFFF", border: `1px solid ${C.teal}45`, borderRadius: 10, padding: "8px 12px", fontSize: 13.5, fontWeight: 800, color: C.ink }}>
                      ✓ {t}
                    </div>
                  ))}
                </div>
              </GlowCard>
            )}
          </div>
        </div>
      </AbsoluteFill>

      {/* Clean Final 10-Second End Card (Light Theme) */}
      {showEndCard && (
        <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", opacity: endCardOp, padding: 80 }}>
          <GlowCard accent={C.gold} active style={{ padding: "48px 72px", textAlign: "center", maxWidth: 1140 }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: C.teal, letterSpacing: 3, marginBottom: 14 }}>
              VIDEO 2 COMPLETED • MEMORY + METHOD + PRACTICE
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: C.ink }}>
              Calculation Speed <span style={{ color: C.gold }}>Mastered</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.teal, marginTop: 16 }}>
              Up Next ⟶ Video 3: Real Exam Simplification &amp; Approximation
            </div>
            <div style={{ fontSize: 19, color: C.sub, marginTop: 26, paddingTop: 20, borderTop: `1px solid ${C.border}` }}>
              Practice the <b>100-Question Companion Worksheet</b> (Level 1–5) before starting Video 3!
            </div>
          </GlowCard>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
