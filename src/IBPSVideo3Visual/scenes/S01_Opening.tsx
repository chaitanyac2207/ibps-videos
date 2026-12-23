import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SimpVsApproxBullseyeDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard, PhaseRibbon } from "../ui";

export const S01_Opening: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { reached } = useSceneTiming(f, 0);

  const pop = spring({ frame: f, fps, config: { damping: 14, stiffness: 105 } });
  const titleScale = interpolate(pop, [0, 1], [0.95, 1], CL);

  const showRecall = reached("recall_q") && !reached("vs_intro");
  const showVs = reached("vs_intro") && !reached("roadmap");
  const showRoadmap = reached("roadmap");

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "30px 60px 160px 60px" }}>
      {!showRecall && !showVs && !showRoadmap && (
        <div style={{ transform: `scale(${titleScale})`, textAlign: "center", maxWidth: 1360 }}>
          <div style={{ display: "inline-block", background: C.tealSoft, border: `2px solid ${C.teal}`, color: C.teal, padding: "8px 22px", borderRadius: 30, fontSize: 16, fontWeight: 900, letterSpacing: 1.8 }}>
            CRACK IBPS PO • VIDEO 3 VISUAL MASTERCLASS (&gt; 1 HOUR)
          </div>
          <div style={{ fontSize: 72, fontWeight: 900, color: C.ink, marginTop: 22, lineHeight: 1.12 }}>
            Simplification &amp; Approximation <span style={{ color: C.teal }}>Visually + Vedic</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.sub, marginTop: 18 }}>
            Zero-Level Foundations → Diagrams → Vedic Speed → Mains Chains &amp; 10 Traps
          </div>
          <div style={{ marginTop: 32 }}>
            <PhaseRibbon activePhase="WHAT" vedicName="VISUAL SYSTEM" />
          </div>
        </div>
      )}

      {showRecall && (
        <div style={{ width: "100%", maxWidth: 1480, display: "flex", flexDirection: "column", gap: 20 }}>
          <PhaseRibbon activePhase="WHAT" vedicName="VIDEO 2 WARMUP" />
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { q: "1) 17² = ?", a: "289 ✓", sub: "Video 2 Instant Recall", col: C.teal, soft: C.tealSoft },
              { q: "2) 3/8 as % = ?", a: "37.5% ✓", sub: "3 × (1/8 = 12.5%)", col: C.gold, soft: C.goldSoft },
              { q: "3) ×25 Shortcut = ?", a: "× 100 ÷ 4 ✓", sub: "25 = 100 / 4 Trick", col: C.purple, soft: C.purpleSoft },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("recall_a")} active style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontSize: 13, fontWeight: 900, color: item.col }}>{item.sub}</div>
                <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 10 }}>{item.q}</div>
                {reached("recall_a") && (
                  <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.emerald, marginTop: 12, padding: "8px 14px", background: "#FFFFFF", borderRadius: 12, border: `2px solid ${C.emerald}` }}>
                    {item.a}
                  </div>
                )}
              </GlowCard>
            ))}
          </div>
        </div>
      )}

      {showVs && (
        <div style={{ width: "100%", maxWidth: 1580, display: "flex", flexDirection: "column", gap: 16 }}>
          <PhaseRibbon activePhase="WHY" vedicName="SIMP VS APPROX" />
          <SimpVsApproxBullseyeDiagram showApprox={reached("vs_approx")} />
          {reached("exam_note") && (
            <GlowCard active glowColor={C.gold} style={{ background: C.goldSoft, padding: "14px 24px", textAlign: "center" }}>
              <span style={{ fontSize: 19, fontWeight: 900, color: C.ink }}>
                Recent 2026 Shifts Alert: Approximation + Series + DI + Arithmetic are core scoring blocks — check 2–3 recent shift papers!
              </span>
            </GlowCard>
          )}
        </div>
      )}

      {showRoadmap && (
        <div style={{ width: "100%", maxWidth: 1520, display: "flex", flexDirection: "column", gap: 18 }}>
          <PhaseRibbon activePhase="VEDIC" vedicName="3-MODULE JOURNEY" />
          <div style={{ display: "flex", gap: 20 }}>
            {[
              { mod: "MODULE 3A", title: "Exact Simplification", desc: "4-Step Workflow, BODMAS Onion Layers, Percentages/Fractions, Square Cutaways, Decimals, Powers & Balance '?' + Vedic Beejank", col: C.teal, soft: C.tealSoft },
              { mod: "MODULE 3B", title: "Smart Approximation", desc: "Anchor Magnets, Nearest Roots & Linear Gap (N−g/2N), Error Speedometer, UP-DOWN Balance, 6 Traces & 4 Traps", col: C.gold, soft: C.goldSoft },
              { mod: "MODULE 3C", title: "Mains Level Mastery", desc: "Root-First Fractional Powers, Surds & Conjugates, '+/−' Brick Fences, Nested Roots, Mixed Split, 10 Traps & 100-Q Gates", col: C.purple, soft: C.purpleSoft },
            ].map((m) => (
              <GlowCard key={m.mod} active glowColor={m.col} style={{ flex: 1, background: m.soft }}>
                <div style={{ fontSize: 13, fontWeight: 900, color: m.col, letterSpacing: 1.2 }}>{m.mod}</div>
                <div style={{ fontSize: 27, fontWeight: 900, color: C.ink, marginTop: 8 }}>{m.title}</div>
                <div style={{ fontSize: 17.5, fontWeight: 700, color: C.sub, marginTop: 10, lineHeight: 1.45 }}>{m.desc}</div>
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
