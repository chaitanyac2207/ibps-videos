import React from "react";
import { C } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";
import { useCurrentFrame } from "remotion";

export const S04_JobsAndLadder: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue } = useSceneTiming(f, 3);

  const family = [
    { id: "IBPS PO", sub: "General Officer Entry", highlight: true },
    { id: "IBPS SO", sub: "IT, Law, Agri, HR, Mktg", highlight: false },
    { id: "IBPS Clerk", sub: "Customer Service Assoc.", highlight: false },
    { id: "IBPS RRB", sub: "Regional Rural Banks", highlight: false },
    { id: "SBI PO", sub: "State Bank Officer", highlight: false },
  ];

  const ladder = [
    { scale: "SCALE VII / VI", title: "General Manager & DGM", cue: "scale67", stepNum: 7 },
    { scale: "SCALE V", title: "Assistant General Manager (AGM)", cue: "scale5", stepNum: 6 },
    { scale: "SCALE IV", title: "Chief Manager", cue: "scale4", stepNum: 5 },
    { scale: "SCALE III", title: "Senior Manager", cue: "scale3", stepNum: 4 },
    { scale: "SCALE II", title: "Manager", cue: "scale2", stepNum: 3 },
    { scale: "SCALE I", title: "Assistant Manager (Confirmed)", cue: "scale1", stepNum: 2 },
    { scale: "JOINING", title: "Probationary Officer (~2 Yrs Probation)", cue: "probation", stepNum: 1 },
  ];

  const cueOrder: Record<string, number> = {
    family_map: 0,
    family_po: 0,
    probation: 1,
    scale1: 2,
    scale2: 3,
    scale3: 4,
    scale4: 5,
    scale5: 6,
    scale67: 7,
    timeline_note: 7,
    duties: 7,
  };
  const currentLevel = cueOrder[activeCue] ?? 0;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 24, height: "100%", alignItems: "stretch" }}>
      {/* Left Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between" }}>
        <GlowCard active={activeCue === "family_map" || activeCue === "family_po"} accent={C.teal} style={{ padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>BANK EXAM FAMILY</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: C.gold }}>5 Major Gateways</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {family.map((node) => {
              const isFocus = node.highlight && (activeCue === "family_po" || activeCue === "family_map");
              return (
                <div
                  key={node.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "11px 16px",
                    borderRadius: 12,
                    background: node.highlight ? C.tealSoft : C.rowBg,
                    border: `2px solid ${node.highlight ? C.teal : C.border}`,
                    boxShadow: isFocus ? `0 0 18px ${C.tealGlow}` : "none",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        background: node.highlight ? C.gold : C.muted,
                      }}
                    />
                    <span style={{ fontSize: 18, fontWeight: 900, color: node.highlight ? C.teal : C.ink }}>{node.id}</span>
                  </div>
                  <span style={{ fontSize: 14, color: node.highlight ? C.ink : C.sub, fontWeight: node.highlight ? 800 : 500 }}>
                    {node.sub}
                  </span>
                </div>
              );
            })}
          </div>
        </GlowCard>

        <GlowCard active={activeCue === "duties" || activeCue === "timeline_note"} accent={C.gold} style={{ padding: "22px 24px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>WHAT YOU DO EVERY DAY</span>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4, marginBottom: 12 }}>
              A Leadership Career in Banking
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 14, color: C.sub }}>
              <div style={{ background: C.rowBg, padding: "11px 12px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                🤝 <b style={{ color: C.ink }}>Customer Help & Branch Ops</b>
              </div>
              <div style={{ background: C.rowBg, padding: "11px 12px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                💳 <b style={{ color: C.ink }}>Loans & Credit Approvals</b>
              </div>
              <div style={{ background: C.rowBg, padding: "11px 12px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                📈 <b style={{ color: C.ink }}>Growing Deposits & Govt Schemes</b>
              </div>
              <div style={{ background: C.rowBg, padding: "11px 12px", borderRadius: 10, border: `1px solid ${C.border}` }}>
                🏛️ <b style={{ color: C.ink }}>Leading Teams & Branch Mgmt</b>
              </div>
            </div>
          </div>

          <div style={{ fontSize: 13, fontWeight: 700, color: C.gold, background: C.goldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 10 }}>
            ℹ️ Promotion speed varies by bank, vacancies & performance — no fixed timeline, but strong steady growth.
          </div>
        </GlowCard>
      </div>

      {/* Right Column: Upward Career Promotion Ladder */}
      <GlowCard accent={C.teal} style={{ padding: "24px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>CAREER PROGRESSION</span>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.ink }}>From Probationary Officer to General Manager</div>
          </div>
          <span style={{ fontSize: 28 }}>🪜</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, justifyContent: "center" }}>
          {ladder.map((step) => {
            const lit = currentLevel >= step.stepNum;
            const isActive = activeCue === step.cue;
            return (
              <div
                key={step.scale}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "13px 18px",
                  borderRadius: 14,
                  background: isActive ? C.goldSoft : lit ? C.tealSoft : C.rowBg,
                  border: `2px solid ${isActive ? C.gold : lit ? C.teal : C.border}`,
                  boxShadow: isActive ? `0 8px 20px ${C.goldGlow}` : "none",
                  transform: isActive ? "scale(1.02)" : "scale(1)",
                  transition: "all 0.25s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: isActive ? C.gold : lit ? C.teal : C.trackBg,
                      color: isActive || lit ? "#FFFFFF" : C.muted,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 900,
                      fontSize: 14,
                    }}
                  >
                    ↑{step.stepNum}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>{step.title}</div>
                </div>

                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 900,
                    color: isActive ? C.gold : lit ? C.teal : C.muted,
                    letterSpacing: 0.8,
                  }}
                >
                  {step.scale}
                </div>
              </div>
            );
          })}
        </div>
      </GlowCard>
    </div>
  );
};
