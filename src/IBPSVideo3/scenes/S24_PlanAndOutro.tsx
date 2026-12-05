import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard } from "../ui";

export const S24_PlanAndOutro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 23);

  const endCardStart = Math.max(0, dur - 300);
  const showEndCard = f >= endCardStart;
  const endCardOp = showEndCard ? interpolate(f, [endCardStart, endCardStart + 24], [0, 1], CL) : 0;
  const mainOp = showEndCard ? interpolate(f, [endCardStart, endCardStart + 24], [1, 0], CL) : 1;

  const days = [
    { d: "DAYS 1–3", focus: "Part 3A + Levels 1 & 2 (50 Qs)", desc: "4-Step Method, Fractions, Identities & Missing ?", show: reached("d1"), act: activeCue === "d1", c: C.teal },
    { d: "DAYS 4–6", focus: "Part 3B + Approx Set (Level 5)", desc: "Friendly rounding, root gaps & balanced error", show: reached("d2"), act: activeCue === "d2", c: C.sky },
    { d: "DAYS 7–8", focus: "Part 3C + Levels 3 & 4 (30 Qs)", desc: "Fractional powers, surds, long chains & 10 traps", show: reached("d2"), act: activeCue === "d2", c: C.gold },
    { d: "DAY 9", focus: "Mixed Revision + Mistake Log", desc: "Re-solve every logged error from Days 1–8", show: reached("d3"), act: activeCue === "d3", c: C.purple },
    { d: "DAY 10", focus: "15-Minute Timed Test (≥ 17/20)", desc: "Pass to unlock Video 4 with full confidence!", show: reached("d3"), act: activeCue === "d3", c: C.emerald },
  ];

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #F8FAFC 55%, #FEF3C7 100%)", fontFamily: FONT }}>
      <AbsoluteFill style={{ padding: "28px 56px 168px 56px", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: mainOp }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px solid ${C.line}`, paddingBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", padding: "7px 18px", borderRadius: 12, fontWeight: 900, fontSize: 16 }}>
              10-DAY MASTERY PLAN
            </span>
            <span style={{ fontSize: 24, fontWeight: 900, color: C.ink }}>Video 3 Study Routine &amp; Up Next</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 900, color: C.gold, background: C.goldSoft, padding: "6px 14px", borderRadius: 16 }}>
            COMPANION WORKSHEET: 100 VERIFIED Qs
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.95fr", gap: 22, flex: 1, marginTop: 16, alignItems: "center" }}>
          <GlowCard active={activeCue === "d1" || activeCue === "d2" || activeCue === "d3"} accent={C.teal} style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>10-DAY ROADMAP</span>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 2 }}>Step-by-Step Completion Plan</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {days.map((dy) =>
                dy.show ? (
                  <div key={dy.d} style={{ display: "flex", alignItems: "center", gap: 14, background: dy.act ? `${dy.c}12` : C.rowBg, border: `1.5px solid ${dy.act ? dy.c : `${dy.c}55`}`, borderRadius: 12, padding: "11px 14px" }}>
                    <span style={{ fontFamily: MONO, minWidth: 92, fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: dy.c, padding: "6px 10px", borderRadius: 8, textAlign: "center" }}>
                      {dy.d}
                    </span>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 900, color: C.ink }}>{dy.focus}</div>
                      <div style={{ fontSize: 13, color: C.sub }}>{dy.desc}</div>
                    </div>
                  </div>
                ) : null
              )}
            </div>
          </GlowCard>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, justifyContent: "center" }}>
            {reached("cards") && (
              <GlowCard active={activeCue === "cards"} accent={C.gold} style={{ padding: "20px 22px" }}>
                <span style={{ fontSize: 12, fontWeight: 900, color: C.gold, letterSpacing: 1.2 }}>DAILY 10-MIN HABIT + MISTAKE LOG</span>
                <div style={{ fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 4 }}>Refresh Video 2 Cards + Log Every Slip</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 12 }}>
                  {["1. Question", "2. Your Ans", "3. Right Ans", "4. Why? (Mem/Method/Slip)"].map((col) => (
                    <div key={col} style={{ background: C.goldSoft, border: `1.5px solid ${C.gold}60`, borderRadius: 10, padding: "9px 6px", textAlign: "center", fontSize: 12.5, fontWeight: 900, color: C.ink }}>
                      {col}
                    </div>
                  ))}
                </div>
              </GlowCard>
            )}

            {reached("next_v4") && (
              <GlowCard active={activeCue === "next_v4"} accent={C.teal} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 14, background: `linear-gradient(135deg, ${C.tealSoft}, #FFFFFF)` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>UP NEXT IN PLAYLIST</span>
                  <span style={{ fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.gold, padding: "4px 12px", borderRadius: 8 }}>VIDEO 4</span>
                </div>
                <div style={{ fontSize: 25, fontWeight: 900, color: C.ink }}>Number Series: Spot Every Pattern in Seconds</div>
                <div style={{ fontSize: 14.5, color: C.sub }}>
                  Put your Video 2 squares, cubes &amp; Video 3 calculation speed straight to work!
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 4 }}>
                  {["Diff & Ratio Chains", "Squares & Cubes ± N", "Alternating & Mixed", "Wrong-Number Series"].map((t) => (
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

      {showEndCard && (
        <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", opacity: endCardOp, padding: 80 }}>
          <GlowCard accent={C.gold} active style={{ padding: "48px 72px", textAlign: "center", maxWidth: 1140 }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: C.teal, letterSpacing: 3, marginBottom: 14 }}>
              VIDEO 3 COMPLETED • SIMPLIFICATION &amp; APPROXIMATION
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: C.ink }}>
              Speed + Precision <span style={{ color: C.gold }}>Unlocked</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.teal, marginTop: 16 }}>
              Up Next ⟶ Video 4: Number Series Pattern Mastery
            </div>
            <div style={{ fontSize: 19, color: C.sub, marginTop: 26, paddingTop: 20, borderTop: `1px solid ${C.border}` }}>
              Pass all 5 gates in the <b>100-Question Companion Worksheet</b> (Levels 1–5)!
            </div>
          </GlowCard>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
