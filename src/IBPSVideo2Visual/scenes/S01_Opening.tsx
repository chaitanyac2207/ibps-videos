import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, FPS, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard, WordFade } from "../ui";

const SvgStopwatch34: React.FC<{ highlight: boolean }> = ({ highlight }) => {
  const f = useCurrentFrame();
  const sec = (f / FPS) % 34;
  const angle = (sec / 34) * 360;
  const pulse = highlight ? 1 + 0.03 * Math.sin(f * 0.2) : 1;

  return (
    <svg viewBox="0 0 260 280" width={230} height={248} style={{ transform: `scale(${pulse})` }}>
      <rect x="114" y="10" width="32" height="18" rx="6" fill={C.ink} />
      <rect x="124" y="26" width="12" height="12" fill={C.ink} />
      <circle cx="130" cy="152" r="106" fill="#FFFFFF" stroke={highlight ? C.gold : C.teal} strokeWidth="7" />
      <circle cx="130" cy="152" r="94" fill={highlight ? C.goldSoft : C.tealSoft} opacity="0.45" />
      {Array.from({ length: 12 }).map((_, idx) => {
        const a = (idx * 30 * Math.PI) / 180;
        const x1 = 130 + 84 * Math.sin(a);
        const y1 = 152 - 84 * Math.cos(a);
        const x2 = 130 + 96 * Math.sin(a);
        const y2 = 152 - 96 * Math.cos(a);
        return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth={idx % 3 === 0 ? 4 : 2} strokeLinecap="round" />;
      })}
      <line
        x1="130"
        y1="152"
        x2={130 + 74 * Math.sin((angle * Math.PI) / 180)}
        y2={152 - 74 * Math.cos((angle * Math.PI) / 180)}
        stroke={C.coral}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="130" cy="152" r="8" fill={C.ink} />
      <text x="130" y="198" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900" fontFamily={MONO}>
        34 SEC / Q
      </text>
    </svg>
  );
};

export const S01_Opening: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { reached } = useSceneTiming(f, 0);

  const fadeOut = interpolate(f, [Math.max(12, dur - 14), dur], [1, 0], CL);
  const pop = spring({ frame: f, fps, config: { damping: 16, stiffness: 110 } });

  const rails = [
    { step: "1. SEE CONCEPT", desc: "Animated Diagram First", col: C.teal, soft: C.tealSoft },
    { step: "2. WHY IT WORKS", desc: "Geometric Proof Picture", col: C.sky, soft: C.skySoft },
    { step: "3. VEDIC TRICK", desc: "Single-Line Arrow Speed", col: C.purple, soft: C.purpleSoft },
    { step: "4. PAUSE & TRY", desc: "Timed Notebook Drill", col: C.gold, soft: C.goldSoft },
    { step: "5. EXAM LINK", desc: "Prelims & Mains Solver", col: C.emerald, soft: C.emeraldSoft },
  ];

  return (
    <div
      style={{
        flex: 1,
        width: "100%",
        height: "100%",
        padding: "34px 72px 158px 72px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 20,
        opacity: fadeOut,
        fontFamily: FONT,
      }}
    >
      {/* Hero Top Row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", transform: `scale(${interpolate(pop, [0, 1], [0.96, 1], CL)})` }}>
        <div style={{ flex: 1, paddingRight: 36 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "8px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}`, marginBottom: 14 }}>
            <span style={{ fontSize: 14, fontWeight: 900, color: C.teal, letterSpacing: 1.5 }}>IBPS PO VISUAL MASTERCLASS • VIDEO 2 (1 HR+ EDITION)</span>
          </div>
          <WordFade
            text="Visual Maths + Vedic Speed: Zero Level to Topper"
            style={{ fontSize: 48, fontWeight: 900, color: C.ink, lineHeight: 1.16 }}
            highlightWords={["Visual", "Vedic", "Topper"]}
            highlightColor={C.teal}
          />
          {reached("intro_promise") && (
            <div style={{ marginTop: 12, fontSize: 22, fontWeight: 700, color: C.sub }}>
              Every single concept built with live geometric diagrams — NO blind memorization!
            </div>
          )}
        </div>

        {/* Right Side Animated 34s Stopwatch */}
        {reached("clock_34s") && (
          <GlowCard active glowColor={C.gold} style={{ padding: "14px 26px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <SvgStopwatch34 highlight={reached("clock_34s")} />
            <div style={{ fontSize: 14, fontWeight: 900, color: C.gold, marginTop: 4 }}>20 MINS • 35 MATHS Qs</div>
          </GlowCard>
        )}
      </div>

      {/* Slow Pen vs Vedic Mind Comparison */}
      {(reached("compare_slow") || reached("compare_fast")) && (
        <div style={{ display: "flex", gap: 22 }}>
          <GlowCard glowColor={C.coral} style={{ flex: 1, background: C.coralSoft, borderColor: C.coral }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.coral, letterSpacing: 1 }}>PATH A • SCHOOL ROUGH WORK (8–12s LOST!)</div>
            <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 8 }}>
              17 × 17 = 119 + 170 = 289 ✗
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#9F1239", marginTop: 6 }}>Paper clutter + Carry error risk under 34s clock</div>
          </GlowCard>

          {reached("compare_fast") && (
            <GlowCard greenGlow style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald, letterSpacing: 1 }}>PATH B • VISUAL + VEDIC MIND (&lt; 2s ✓)</div>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 8 }}>
                Instant Recall / Single-Line Arrows = 289 ✓
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#065F46", marginTop: 6 }}>Saves 8–10 seconds on every single question!</div>
            </GlowCard>
          )}
        </div>
      )}

      {/* 5-Step Method Rail */}
      {reached("rails_1") && (
        <div style={{ display: "flex", gap: 14 }}>
          {rails.map((r, idx) => (
            <div
              key={r.step}
              style={{
                flex: 1,
                background: idx < 3 || reached("rails_2") ? r.soft : "#FFFFFF",
                border: `2px solid ${r.col}`,
                borderRadius: 18,
                padding: "14px 16px",
                opacity: reached("rails_2") || idx < 3 ? 1 : 0.45,
              }}
            >
              <div style={{ fontSize: 13.5, fontWeight: 900, color: r.col, letterSpacing: 0.7 }}>{r.step}</div>
              <div style={{ fontSize: 15.5, fontWeight: 800, color: C.ink, marginTop: 4 }}>{r.desc}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
