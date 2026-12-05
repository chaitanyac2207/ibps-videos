import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard } from "../ui";

export const S11_IsMathsFirst: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue } = useSceneTiming(f, 10);

  const beamTilt = interpolate(f, [15, 70], [0, -5], CL);

  const reasons = [
    "1. Calculation speed powers DI, Simplification & Puzzles",
    "2. Cannot cram overnight — speed takes steady months",
    "3. Clear Right/Wrong answers build fast confidence",
    "4. Natural ladder + DI is 60 Marks in Mains",
  ];

  const warnings = [
    "⚠️ Reasoning is 40M Prelims & 60M Mains — start after 3–4 weeks",
    "⚠️ English grows slowly — read 20–30 mins + 5 words daily",
    "⚠️ Already strong in Maths? Start with Reasoning / Weak area",
  ];

  const steps10 = [
    "1. Calculation Speed (Tables, Squares, %)",
    "2. Simplification & Approximation",
    "3. Number Series",
    "4. Percentage, Ratio & Average",
    "5. Profit & Loss, SI & CI",
    "6. Time & Distance, Time & Work",
    "7. Mixtures, Mensuration, Number System",
    "8. Permutation, Combination & Probability",
    "9. Complete Data Interpretation (DI)",
    "10. Mains Quadratics & Quantity Comp.",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: 16 }}>
      {/* Top Row: Animated Balance Scale + 2 Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 0.48fr 1fr", gap: 18, alignItems: "stretch" }}>
        {/* Left Pan */}
        <GlowCard active={activeCue === "reason12" || activeCue === "reason34" || activeCue === "scale_init"} accent={C.teal} style={{ padding: "18px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.1 }}>REASONS TO START WITH MATHS</span>
            <span style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>YES (FOR BEGINNERS)</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14.5, color: C.ink, fontWeight: 600 }}>
            {reasons.map((r) => (
              <div key={r} style={{ background: C.tealSoft, padding: "8px 12px", borderRadius: 10, border: `1px solid ${C.teal}40` }}>
                {r}
              </div>
            ))}
          </div>
        </GlowCard>

        {/* Center Balance Scale Graphic */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 220 200" style={{ width: 200, height: 180 }}>
            <rect x="70" y="176" width="80" height="12" rx="4" fill={C.gold} />
            <rect x="104" y="42" width="12" height="136" rx="4" fill="#94A3B8" />
            <g transform={`rotate(${beamTilt}, 110, 46)`}>
              <rect x="20" y="42" width="180" height="8" rx="4" fill={C.gold} />
              <line x1="30" y1="50" x2="18" y2="108" stroke={C.teal} strokeWidth="2.5" />
              <line x1="30" y1="50" x2="42" y2="108" stroke={C.teal} strokeWidth="2.5" />
              <path d="M 10 108 L 50 108 L 44 120 L 16 120 Z" fill={C.teal} />
              <line x1="190" y1="50" x2="178" y2="108" stroke={C.coral} strokeWidth="2.5" />
              <line x1="190" y1="50" x2="202" y2="108" stroke={C.coral} strokeWidth="2.5" />
              <path d="M 170 108 L 210 108 L 204 120 L 176 120 Z" fill={C.coral} />
            </g>
            <circle cx="110" cy="46" r="9" fill={C.ink} />
          </svg>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold, textAlign: "center" }}>
            MATHS WEIGHT WINS
          </div>
        </div>

        {/* Right Pan */}
        <GlowCard active={activeCue === "warnings" || activeCue === "strong_note"} accent={C.coral} style={{ padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.coral, letterSpacing: 1.1 }}>WATCH OUT FOR (WARNINGS)</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 9, fontSize: 14.5, color: C.ink, fontWeight: 600, marginTop: 10 }}>
              {warnings.map((w) => (
                <div key={w} style={{ background: C.coralSoft, padding: "9px 12px", borderRadius: 10, border: `1px solid ${C.coral}40` }}>
                  {w}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 10, background: C.rowBg, padding: "10px 14px", borderRadius: 12, border: `1.5px solid ${activeCue === "timetable" ? C.gold : C.border}` }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.gold, marginBottom: 6 }}>DAILY TIMETABLE BLOCK (MONTH 1)</div>
            <div style={{ height: 22, borderRadius: 8, overflow: "hidden", display: "flex" }}>
              <div style={{ width: "70%", background: C.teal, color: "#FFFFFF", fontWeight: 900, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                MATHS 70%
              </div>
              <div style={{ width: "30%", background: C.goldFill, color: C.ink, fontWeight: 900, fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                ENGLISH 30%
              </div>
            </div>
          </div>
        </GlowCard>
      </div>

      {/* Bottom Row: 10-Step Maths Order */}
      <GlowCard active={activeCue === "ladder_10"} accent={C.gold} style={{ padding: "18px 24px", flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 14, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>OUR 10-STEP MATHS PLAYLIST ORDER</span>
          <span style={{ fontSize: 13, fontWeight: 900, color: "#FFFFFF", background: C.emerald, padding: "4px 12px", borderRadius: 8, fontFamily: MONO }}>
            MASTERY RULE: ≥ 8/10 CORRECT UNDER TIMER
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gridTemplateRows: "1fr 1fr", gap: 14, flex: 1 }}>
          {steps10.map((s, idx) => (
            <div
              key={s}
              style={{
                background: idx < 4 ? C.tealSoft : C.rowBg,
                padding: "14px 16px",
                borderRadius: 14,
                border: `1.5px solid ${idx < 4 ? `${C.teal}65` : C.border}`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 900, color: idx < 4 ? C.teal : C.gold }}>STEP {String(idx + 1).padStart(2, "0")}</span>
              <div style={{ fontSize: 15.5, fontWeight: 800, color: C.ink, lineHeight: 1.35 }}>
                {s.replace(/^\d+\.\s*/, "")}
              </div>
            </div>
          ))}
        </div>
      </GlowCard>
    </div>
  );
};
