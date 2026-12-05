import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S09_InterviewMerit: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue } = useSceneTiming(f, 8);

  const skills = [
    "Communication",
    "Banking Awareness",
    "Confidence",
    "Decision-making",
    "Current Affairs",
    "Leadership",
    "Ethics & Honesty",
    "Situational Judgement",
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 24, height: "100%", alignItems: "stretch" }}>
      {/* Left: Calm Office Panel Illustration + 8 Skill Tags */}
      <GlowCard active={activeCue === "panel_init" || activeCue === "panel_skills"} accent={C.teal} style={{ display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 18, padding: "24px 26px" }}>
        <div>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>PERSONALITY TEST • GATE 3</span>
          <div style={{ fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            Calm Senior Interview Panel
          </div>

          <div style={{ margin: "18px 0 6px 0", background: C.rowBg, borderRadius: 16, padding: 18, border: `1.5px solid ${C.border}` }}>
            <svg viewBox="0 0 600 180" style={{ width: "100%", height: 220 }}>
              <rect x="40" y="10" width="520" height="80" rx="8" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="2" />
              {[170, 300, 430].map((px, i) => (
                <g key={i}>
                  <circle cx={px} cy="56" r="18" fill={i === 1 ? C.goldFill : C.teal} opacity="0.95" />
                  <path d={`M ${px - 28} 102 C ${px - 28} 78, ${px + 28} 78, ${px + 28} 102 Z`} fill={i === 1 ? C.goldFill : C.teal} opacity="0.75" />
                </g>
              ))}
              <rect x="90" y="100" width="420" height="20" rx="6" fill="#CBD5E1" stroke={C.teal} strokeWidth="2" />
              <circle cx="300" cy="148" r="14" fill={C.ink} />
              <text x="300" y="174" textAnchor="middle" fill={C.sub} fontSize="12" fontWeight="800">CANDIDATE</text>
            </svg>
          </div>
        </div>

        <div>
          <div style={{ fontSize: 13, fontWeight: 800, color: C.gold, marginBottom: 10 }}>WHAT THE PANEL EVALUATES:</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {skills.map((sk, idx) => {
              const spr = spring({ frame: f - idx * 6, fps, config: { damping: 14 } });
              return (
                <div
                  key={sk}
                  style={{
                    background: idx % 2 === 0 ? C.tealSoft : C.goldSoft,
                    border: `1.5px solid ${idx % 2 === 0 ? `${C.teal}60` : `${C.gold}60`}`,
                    borderRadius: 10,
                    padding: "10px 8px",
                    textAlign: "center",
                    fontSize: 13,
                    fontWeight: 800,
                    color: C.ink,
                    transform: `scale(${spr})`,
                    opacity: spr,
                  }}
                >
                  {sk}
                </div>
              );
            })}
          </div>
        </div>
      </GlowCard>

      {/* Right Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between" }}>
        <GlowCard active={activeCue === "qualifying_table"} accent={C.gold} style={{ padding: "24px 26px" }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>QUALIFYING REQUIREMENTS</span>
          <div style={{ fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 4, marginBottom: 16 }}>
            Interview Total: 100 Marks
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderRadius: 12, background: C.rowBg, border: `1.5px solid ${C.border}` }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>General Category Minimum</span>
              <span style={{ fontSize: 24, fontWeight: 900, color: C.gold, fontFamily: MONO }}>40% (40/100)</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderRadius: 12, background: C.rowBg, border: `1.5px solid ${C.border}` }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>Reserved Categories Minimum</span>
              <span style={{ fontSize: 24, fontWeight: 900, color: C.teal, fontFamily: MONO }}>35% (35/100)</span>
            </div>
          </div>

          <div style={{ background: C.coralSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14, fontSize: 14, color: C.ink, fontWeight: 600 }}>
            ⚠️ Must clear <b>BOTH Mains cut-off AND Interview cut-off</b> independently!
          </div>
        </GlowCard>

        <GlowCard active={activeCue === "merit_eq"} accent={C.teal} style={{ padding: "24px 26px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>FINAL MERIT EQUATION</span>
          <div style={{ fontSize: 26, fontWeight: 900, color: C.ink, fontFamily: MONO }}>
            Final Rank = <span style={{ color: C.teal }}>Mains (80%)</span> + <span style={{ color: C.gold }}>Interview (20%)</span>
          </div>
          <div style={{ width: "100%", height: 28, borderRadius: 10, overflow: "hidden", display: "flex", border: `1px solid ${C.border}` }}>
            <div style={{ width: "80%", background: C.teal, color: "#FFFFFF", fontSize: 13, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
              MAINS • 80%
            </div>
            <div style={{ width: "20%", background: C.goldFill, color: C.ink, fontSize: 13, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
              INT • 20%
            </div>
          </div>
          <div style={{ fontSize: 15, color: C.sub, lineHeight: 1.5 }}>
            Prelims marks are NOT counted. Strong Mains marks do not cover failing the Interview cut-off — full Interview guide coming near the end of this playlist!
          </div>
        </GlowCard>
      </div>
    </div>
  );
};
