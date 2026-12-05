import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard } from "../ui";

export const S03_WhatIsIBPSPO: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue } = useSceneTiming(f, 2);

  const expand = spring({ frame: f - 8, fps, config: { damping: 14 } });

  const letters = [
    { ch: "I", word: "Institute" },
    { ch: "B", word: "Banking" },
    { ch: "P", word: "Personnel" },
    { ch: "S", word: "Selection" },
  ];

  const banks = [
    "Bank of Baroda",
    "Bank of India",
    "Canara Bank",
    "Punjab National Bank",
    "Union Bank of India",
    "Indian Bank",
    "UCO Bank",
    "& Participating PSU Banks",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: 18 }}>
      {/* Top Expanded IBPS Banner */}
      <GlowCard active={activeCue === "expand_ibps"} accent={C.gold} style={{ padding: "20px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            {letters.map((it, idx) => {
              const spr = spring({ frame: f - idx * 6, fps, config: { damping: 14 } });
              return (
                <div key={it.ch} style={{ display: "flex", alignItems: "center", gap: 10, opacity: spr }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: C.goldSoft,
                      border: `2px solid ${C.gold}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                      fontWeight: 900,
                      color: C.gold,
                    }}
                  >
                    {it.ch}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>
                    {idx === 0 ? "Institute of" : it.word}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: 14, fontWeight: 800, color: C.teal, background: C.tealSoft, padding: "8px 16px", borderRadius: 12 }}>
            One Common Exam ⟶ Multiple PSU Banks
          </div>
        </div>
      </GlowCard>

      {/* Middle Section */}
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 24, flex: 1, alignItems: "stretch" }}>
        {/* Left: One Exam -> Arrows -> Plain Bank Name Tags */}
        <GlowCard
          active={activeCue === "banks_arrows"}
          accent={C.teal}
          style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>PARTICIPATING PUBLIC SECTOR BANKS</span>
              <span style={{ fontSize: 12, fontWeight: 800, color: C.gold }}>Verify list in official notice</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              {/* Central One Exam Hub */}
              <div
                style={{
                  minWidth: 165,
                  padding: "36px 18px",
                  borderRadius: 18,
                  background: `linear-gradient(145deg, ${C.teal}, #0F766E)`,
                  border: `2px solid ${C.teal}`,
                  textAlign: "center",
                  boxShadow: `0 10px 24px ${C.tealGlow}`,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 800, color: "#CCFBF1" }}>SINGLE EXAM</div>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>IBPS PO</div>
                <div style={{ fontSize: 13, color: "#FDE68A", fontWeight: 800, marginTop: 6 }}>Merit + Preference</div>
              </div>

              {/* Animated SVG Fan Arrows */}
              <svg width="64" height="250" viewBox="0 0 64 250" style={{ flexShrink: 0 }}>
                {[30, 75, 125, 175, 220].map((y, idx) => {
                  const draw = interpolate(expand, [0, 1], [0, 1], CL);
                  return (
                    <g key={idx} opacity={draw}>
                      <path
                        d={`M 2 125 C 28 125, 32 ${y}, 58 ${y}`}
                        fill="none"
                        stroke={idx % 2 === 0 ? C.teal : C.gold}
                        strokeWidth="2.5"
                      />
                      <polygon points={`56,${y - 4} 64,${y} 56,${y + 4}`} fill={idx % 2 === 0 ? C.teal : C.gold} />
                    </g>
                  );
                })}
              </svg>

              {/* Plain Bank Name Tags */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, flex: 1 }}>
                {banks.map((b, i) => (
                  <div
                    key={b}
                    style={{
                      background: C.rowBg,
                      border: `1.5px solid ${i % 2 === 0 ? `${C.teal}55` : C.border}`,
                      borderRadius: 12,
                      padding: "14px 14px",
                      fontSize: 15,
                      fontWeight: 800,
                      color: C.ink,
                    }}
                  >
                    🏦 {b}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <GlowCard
            active={activeCue === "sbi_diff"}
            accent={C.gold}
            style={{
              padding: "14px 18px",
              marginTop: 12,
              background: activeCue === "sbi_diff" ? C.goldSoft : C.rowBg,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: C.gold }}>Important: IBPS PO ≠ SBI PO</div>
                <div style={{ fontSize: 14, color: C.sub, marginTop: 2 }}>
                  State Bank of India conducts SBI PO separately — but the syllabus & pattern match closely!
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.teal }}>Prepare Together ✓</div>
            </div>
          </GlowCard>
        </GlowCard>

        {/* Right Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between" }}>
          <GlowCard active={activeCue === "po_meaning"} accent={C.teal} style={{ padding: "22px 26px" }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>WHAT IS THE ROLE?</span>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              PO = Probationary Officer
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
              <div style={{ background: C.tealSoft, padding: "10px 14px", borderRadius: 10, fontSize: 16, fontWeight: 800, color: C.ink }}>
                • Entry-level Officer post (Management cadre)
              </div>
              <div style={{ fontSize: 15, color: C.sub, lineHeight: 1.5 }}>
                • <b>"Probationary"</b> simply means you start with a training period learning banking before confirmation as a full permanent officer.
              </div>
            </div>
          </GlowCard>

          <GlowCard active={activeCue === "eligibility"} accent={C.gold} style={{ padding: "22px 26px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>WHO CAN APPLY?</span>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 4, marginBottom: 14 }}>
              Eligibility: Graduate, Age 20 to 30
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 15.5, color: C.sub }}>
              <div style={{ background: C.rowBg, padding: "13px 16px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                🎓 <b style={{ color: C.ink }}>Education:</b> Any Bachelor's Degree (Graduate in any subject — no special degree required)
              </div>
              <div style={{ background: C.rowBg, padding: "13px 16px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                📅 <b style={{ color: C.gold }}>Age Limit:</b> <b>20 to 30 years</b> (with relaxation for reserved categories as per rules)
              </div>
              <div style={{ background: C.rowBg, padding: "13px 16px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                🇮🇳 <b style={{ color: C.ink }}>Nationality:</b> Indian citizens meeting official notification terms
              </div>
            </div>
          </GlowCard>
        </div>
      </div>
    </div>
  );
};
