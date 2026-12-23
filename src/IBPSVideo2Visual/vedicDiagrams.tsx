import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, MONO } from "./theme";
import { CL } from "./ui";

/* --------------------------------------------------------------------------
 * A. VedicWave11Diagram — Box & V-Arrow Visualizer for ×11 & ×12
 * -------------------------------------------------------------------------- */
export const VedicWave11Diagram: React.FC<{
  mode: "45x11" | "86x11" | "352x11" | "34x12";
}> = ({ mode }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f, fps, config: { damping: 16, stiffness: 120 } });
  const sc = interpolate(pop, [0, 1], [0.97, 1], CL);

  const configs = {
    "45x11": {
      title: "NEIGHBOR WAVE • NO CARRY",
      eq: "45 × 11 = 495 ✓",
      digits: [4, 5],
      multLabel: "× 11",
      pairs: [{ lIdx: 0, rIdx: 1, label: "4+5", outIdx: 1 }],
      carries: [] as Array<{ colIdx: number; val: number }>,
      outputs: ["4", "9", "5"],
      beats: [
        { tag: "CORNERS", text: "Keep left 4 and right 5 unchanged", tone: "teal" },
        { tag: "MIDDLE WAVE", text: "Add neighbor pair: 4 + 5 = 9", tone: "purple" },
        { tag: "ANSWER", text: "4 | 9 | 5 ⇒ 495 ✓", tone: "green" },
      ],
    },
    "86x11": {
      title: "NEIGHBOR WAVE • CARRY BUBBLE",
      eq: "86 × 11 = 946 ✓",
      digits: [8, 6],
      multLabel: "× 11",
      pairs: [{ lIdx: 0, rIdx: 1, label: "8+6=14", outIdx: 1 }],
      carries: [{ colIdx: 0, val: 1 }],
      outputs: ["9", "4", "6"],
      beats: [
        { tag: "RIGHT CORNER", text: "Keep units digit 6 at right", tone: "teal" },
        { tag: "SUM PAIR", text: "8 + 6 = 14 → Write 4, float +1 left!", tone: "gold" },
        { tag: "LEFT + CARRY", text: "8 + 1 carry = 9 ⇒ Final 946 ✓", tone: "green" },
      ],
    },
    "352x11": {
      title: "3-DIGIT NEIGHBOR WAVE",
      eq: "352 × 11 = 3,872 ✓",
      digits: [3, 5, 2],
      multLabel: "× 11",
      pairs: [
        { lIdx: 0, rIdx: 1, label: "3+5", outIdx: 1 },
        { lIdx: 1, rIdx: 2, label: "5+2", outIdx: 2 },
      ],
      carries: [] as Array<{ colIdx: number; val: number }>,
      outputs: ["3", "8", "7", "2"],
      beats: [
        { tag: "CORNERS", text: "Keep outer digits: Left 3, Right 2", tone: "teal" },
        { tag: "WAVE RIGHT", text: "5 + 2 = 7 (middle-right box)", tone: "purple" },
        { tag: "WAVE LEFT", text: "3 + 5 = 8 (middle-left) ⇒ 3,872 ✓", tone: "green" },
      ],
    },
    "34x12": {
      title: "×12 WAVE (DOUBLE + RIGHT NEIGHBOR)",
      eq: "34 × 12 = 408 ✓",
      digits: [3, 4],
      multLabel: "× 12 (2x + neigh)",
      pairs: [{ lIdx: 0, rIdx: 1, label: "2(3)+4=10", outIdx: 1 }],
      carries: [{ colIdx: 0, val: 1 }],
      outputs: ["4", "0", "8"],
      beats: [
        { tag: "UNITS DOUBLE", text: "Double right digit: 2 × 4 = 8", tone: "gold" },
        { tag: "DOUBLE + NEIGH", text: "Double 3 + neighbor 4 = 6 + 4 = 10 → 0, c1", tone: "purple" },
        { tag: "LEFT + CARRY", text: "3 + 1 carry = 4 ⇒ Exact 408 ✓", tone: "green" },
      ],
    },
  };

  const cfg = configs[mode];
  const n = cfg.digits.length;
  const startX = n === 2 ? 170 : 120;
  const stepX = 140;
  const outCount = cfg.outputs.length;
  const outStartX = outCount === 3 ? 115 : 85;
  const outStepX = 115;

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch", transform: `scale(${sc})` }}>
      {/* Left Box & V-Arrow SVG */}
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px", boxShadow: `0 14px 36px ${C.tealGlow}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, letterSpacing: 1.1, padding: "5px 12px", borderRadius: 10 }}>
            {cfg.title}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>{cfg.eq}</span>
        </div>

        <svg viewBox="0 0 560 300" width="100%" height={282} style={{ display: "block", fontFamily: MONO }}>
          {/* Top Input Digit Boxes */}
          {cfg.digits.map((d, i) => {
            const cx = startX + i * stepX;
            const isLeft = i === 0;
            return (
              <g key={i}>
                <rect x={cx - 40} y="22" width="80" height="72" rx="16" fill={isLeft ? C.tealSoft : C.goldSoft} stroke={isLeft ? C.teal : C.gold} strokeWidth="2.5" />
                <text x={cx} y="70" textAnchor="middle" fill={C.ink} fontSize="40" fontWeight="900">{d}</text>
              </g>
            );
          })}

          <text x="56" y="68" textAnchor="middle" fill={C.purple} fontSize="22" fontWeight="900">{mode === "34x12" ? "×12" : "×11"}</text>

          {/* Corner Straight Drop Arrows */}
          <line x1={startX} y1="94" x2={outStartX} y2="196" stroke={C.teal} strokeWidth="3.5" strokeDasharray="6 4" />
          <line x1={startX + (n - 1) * stepX} y1="94" x2={outStartX + (outCount - 1) * outStepX} y2="196" stroke={C.gold} strokeWidth="3.5" strokeDasharray="6 4" />

          {/* Diagonal V-Arrows Connecting Adjacent Neighbors */}
          {cfg.pairs.map((p, idx) => {
            const xL = startX + p.lIdx * stepX;
            const xR = startX + p.rIdx * stepX;
            const xMid = outStartX + p.outIdx * outStepX;
            return (
              <g key={idx}>
                <line x1={xL + 16} y1="94" x2={xMid} y2="150" stroke={C.purple} strokeWidth="4" strokeLinecap="round" />
                <line x1={xR - 16} y1="94" x2={xMid} y2="150" stroke={C.purple} strokeWidth="4" strokeLinecap="round" />
                <rect x={xMid - 46} y="132" width="92" height="32" rx="11" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2" />
                <text x={xMid} y="153" textAnchor="middle" fill={C.purple} fontSize="15" fontWeight="900">{p.label}</text>
                <line x1={xMid} y1="164" x2={xMid} y2="196" stroke={C.purple} strokeWidth="4" />
              </g>
            );
          })}

          {/* Floating Carry Bubble Above Bar */}
          {cfg.carries.map((c, idx) => {
            const cx = outStartX + c.colIdx * outStepX - 36;
            return (
              <g key={idx}>
                <circle cx={cx} cy="196" r="15" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
                <text x={cx} y="201" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">+{c.val}</text>
              </g>
            );
          })}

          {/* Horizontal Bar & Green Output Boxes */}
          <line x1="60" y1="214" x2="490" y2="214" stroke={C.ink} strokeWidth="3" />
          {cfg.outputs.map((o, idx) => {
            const cx = outStartX + idx * outStepX;
            return (
              <g key={idx}>
                <rect x={cx - 36} y="226" width="72" height="54" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
                <text x={cx} y="264" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">{o}</text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Right Breakdown Cards */}
      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        {cfg.beats.map((b) => {
          const isG = b.tone === "green";
          const col = b.tone === "gold" ? C.gold : b.tone === "purple" ? C.purple : isG ? C.emerald : C.teal;
          const soft = b.tone === "gold" ? C.goldSoft : b.tone === "purple" ? C.purpleSoft : isG ? C.emeraldSoft : C.tealSoft;
          return (
            <div key={b.tag} style={{ padding: "14px 18px", borderRadius: 16, background: soft, border: `2px solid ${col}` }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: col, letterSpacing: 1 }}>{b.tag}</div>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>{b.text}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * B. VedicUrdhva3x3Diagram — 5-Step Symmetric Pyramid (123 × 214)
 * -------------------------------------------------------------------------- */
export const VedicUrdhva3x3Diagram: React.FC<{
  step: 0 | 1 | 2 | 3; // 0=setup, 1=beats 1-2, 2=beat 3 star, 3=beats 4-5 + ans
}> = ({ step }) => {
  const top = [1, 2, 3];
  const bot = [2, 1, 4];
  const xs = [130, 270, 410];
  const outXs = [90, 175, 260, 345, 430];
  const outs = ["2", "6", "3", "2", "2"];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      {/* Left 3×3 Criss-Cross Matrix */}
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px", boxShadow: "0 14px 36px rgba(124,58,237,0.13)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, letterSpacing: 1.1, padding: "5px 12px", borderRadius: 10 }}>
            VEDIC 3×3 SYMMETRY ( |  ✕  ✳  ✕  | )
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
            123 × 214 {step === 3 ? "= 26,322 ✓" : ""}
          </span>
        </div>

        <svg viewBox="0 0 540 318" width="100%" height={295} style={{ display: "block", fontFamily: MONO }}>
          {/* Top Digits */}
          {top.map((d, i) => (
            <g key={`t${i}`}>
              <rect x={xs[i] - 36} y="20" width="72" height="64" rx="14" fill={i === 2 ? C.goldSoft : i === 1 ? C.purpleSoft : C.tealSoft} stroke={i === 2 ? C.gold : i === 1 ? C.purple : C.teal} strokeWidth="2.5" />
              <text x={xs[i]} y="64" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">{d}</text>
            </g>
          ))}
          <text x="52" y="132" textAnchor="middle" fill={C.purple} fontSize="30" fontWeight="900">×</text>
          {/* Bottom Digits */}
          {bot.map((d, i) => (
            <g key={`b${i}`}>
              <rect x={xs[i] - 36} y="140" width="72" height="64" rx="14" fill={i === 2 ? C.goldSoft : i === 1 ? C.purpleSoft : C.tealSoft} stroke={i === 2 ? C.gold : i === 1 ? C.purple : C.teal} strokeWidth="2.5" />
              <text x={xs[i]} y="184" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">{d}</text>
            </g>
          ))}

          {/* Beats 1 & 2: Right Vertical + Right Cross */}
          {step >= 1 && (
            <g opacity={step === 1 ? 1 : 0.45}>
              <line x1={xs[2]} y1="84" x2={xs[2]} y2="140" stroke={C.gold} strokeWidth="5" />
              <line x1={xs[1]} y1="84" x2={xs[2]} y2="140" stroke={C.teal} strokeWidth="3.5" />
              <line x1={xs[2]} y1="84" x2={xs[1]} y2="140" stroke={C.teal} strokeWidth="3.5" />
            </g>
          )}

          {/* Beat 3: Center 3-Column Star (1×4 + 3×2 + 2×1) */}
          {step >= 2 && (
            <g opacity={step === 2 ? 1 : 0.55}>
              <line x1={xs[0]} y1="84" x2={xs[2]} y2="140" stroke={C.purple} strokeWidth="5" />
              <line x1={xs[2]} y1="84" x2={xs[0]} y2="140" stroke={C.purple} strokeWidth="5" />
              <line x1={xs[1]} y1="84" x2={xs[1]} y2="140" stroke={C.purple} strokeWidth="5" />
              <circle cx="270" cy="112" r="15" fill={C.purple} />
              <text x="270" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">✳</text>
            </g>
          )}

          {/* Beats 4 & 5: Left Cross + Left Vertical */}
          {step >= 3 && (
            <g>
              <line x1={xs[0]} y1="84" x2={xs[1]} y2="140" stroke={C.emerald} strokeWidth="4" />
              <line x1={xs[1]} y1="84" x2={xs[0]} y2="140" stroke={C.emerald} strokeWidth="4" />
              <line x1={xs[0]} y1="84" x2={xs[0]} y2="140" stroke={C.emerald} strokeWidth="6" />
            </g>
          )}

          {/* Carry Bubbles cleanly above divider line */}
          {step >= 1 && (
            <>
              <circle cx="385" cy="224" r="13" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
              <text x="385" y="229" textAnchor="middle" fill={C.gold} fontSize="13" fontWeight="900">+1</text>
              <circle cx="300" cy="224" r="13" fill={C.tealSoft} stroke={C.teal} strokeWidth="2" />
              <text x="300" y="229" textAnchor="middle" fill={C.teal} fontSize="13" fontWeight="900">+1</text>
            </>
          )}
          {step >= 2 && (
            <>
              <circle cx="215" cy="224" r="13" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2" />
              <text x="215" y="229" textAnchor="middle" fill={C.purple} fontSize="13" fontWeight="900">+1</text>
            </>
          )}

          {/* Horizontal Divider & 5 Output Digit Boxes */}
          <line x1="45" y1="244" x2="495" y2="244" stroke={C.ink} strokeWidth="3" />
          {outs.map((val, idx) => {
            const visible =
              (idx >= 3 && step >= 1) ||
              (idx === 2 && step >= 2) ||
              (idx <= 1 && step >= 3);
            if (!visible) return null;
            return (
              <g key={idx}>
                <rect x={outXs[idx] - 31} y="256" width="62" height="50" rx="11" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
                <text x={outXs[idx]} y="292" textAnchor="middle" fill={C.emerald} fontSize="30" fontWeight="900">{val}</text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Right Breakdown Steps */}
      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 11 }}>
        <div style={{ padding: "12px 16px", borderRadius: 15, background: step >= 1 ? (step === 1 ? C.goldSoft : "#F0FDF4") : "#F8FAFC", border: `2px solid ${step >= 1 ? (step === 1 ? C.gold : C.emerald) : C.border}`, opacity: step >= 1 ? 1 : 0.4 }}>
          <div style={{ fontSize: 11.5, fontWeight: 900, color: C.gold }}>BEATS 1 & 2 • RIGHT | THEN RIGHT ✕</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 3 }}>
            3×4=12 (2,c1)  •  2×4+3×1+1=12 (2,c1)
          </div>
        </div>

        <div style={{ padding: "12px 16px", borderRadius: 15, background: step >= 2 ? (step === 2 ? C.purpleSoft : "#F0FDF4") : "#F8FAFC", border: `2px solid ${step >= 2 ? (step === 2 ? C.purple : C.emerald) : C.border}`, opacity: step >= 2 ? 1 : 0.4 }}>
          <div style={{ fontSize: 11.5, fontWeight: 900, color: C.purple }}>BEAT 3 • CENTER STAR ✳ (ALL 3 PAIRS)</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 3 }}>
            (1×4) + (3×2) + (2×1) + c1 = 13 → 3, c1
          </div>
        </div>

        <div style={{ padding: "12px 16px", borderRadius: 15, background: step >= 3 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${step >= 3 ? C.emerald : C.border}`, opacity: step >= 3 ? 1 : 0.35 }}>
          <div style={{ fontSize: 11.5, fontWeight: 900, color: C.emerald }}>BEATS 4 & 5 • LEFT ✕ THEN LEFT |</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 3 }}>
            (1×1+2×2+1)=6  •  (1×2)=2 ⇒ 26,322 ✓
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * C. VedicFourSquarersDiagram — Visual Box & Arrow Stage for All 4 Squarers
 * -------------------------------------------------------------------------- */
export const VedicFourSquarersDiagram: React.FC<{
  system: 1 | 2 | 3 | 4;
  subStep: 1 | 2;
}> = ({ system, subStep }) => {
  if (system === 1) {
    // System 1: Ending in 5 (75² and 145²)
    const isB = subStep === 2;
    const leftPart = isB ? "14" : "7";
    const nextPart = isB ? "15" : "8";
    const leftProd = isB ? "210" : "56";
    const ans = isB ? "21,025" : "5,625";

    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px", boxShadow: "0 14px 36px rgba(124,58,237,0.13)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              EKADHIKENA PURVENA • TAIL 5
            </span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>{leftPart}5² = {ans} ✓</span>
          </div>

          <svg viewBox="0 0 540 280" width="100%" height={260} style={{ display: "block", fontFamily: MONO }}>
            <rect x="115" y="22" width="110" height="70" rx="16" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="170" y="68" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">{leftPart}</text>

            <rect x="315" y="22" width="100" height="70" rx="16" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="365" y="68" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">5</text>

            {/* Left Arrow: n * (n+1) */}
            <line x1="170" y1="92" x2="170" y2="176" stroke={C.purple} strokeWidth="4.5" />
            <rect x="92" y="114" width="156" height="34" rx="10" fill={C.purple} />
            <text x="170" y="137" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">× next {nextPart}</text>

            {/* Right Arrow: 5² = 25 */}
            <line x1="365" y1="92" x2="365" y2="176" stroke={C.gold} strokeWidth="4.5" />
            <rect x="312" y="114" width="106" height="34" rx="10" fill={C.gold} />
            <text x="365" y="137" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">5² = 25</text>

            <line x1="70" y1="184" x2="465" y2="184" stroke={C.ink} strokeWidth="3" />
            <rect x="105" y="198" width="130" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="170" y="238" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">{leftProd}</text>

            <rect x="305" y="198" width="120" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="365" y="238" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">25</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 • MULTIPLY BY ONE MORE</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>{leftPart} × {nextPart} = {leftProd}</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>STEP 2 • LOCK TAIL 5² = 25</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>Append 25 → {ans} ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (system === 2) {
    // System 2: Near 50 (Anchor 25): 53² vs 48²
    const isB = subStep === 2;
    const n = isB ? 48 : 53;
    const d = isB ? -2 : 3;
    const dStr = d >= 0 ? `+${d}` : `${d}`;
    const leftVal = 25 + d;
    const tailStr = String(d * d).padStart(2, "0");
    const ans = n * n;

    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px", boxShadow: `0 14px 36px ${C.tealGlow}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              NEAR 50 DIAL • ANCHOR = 25
            </span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>{n}² = {ans.toLocaleString("en-IN")} ✓</span>
          </div>

          <svg viewBox="0 0 540 280" width="100%" height={260} style={{ display: "block", fontFamily: MONO }}>
            <rect x="75" y="22" width="130" height="68" rx="15" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="140" y="67" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">{n}²</text>

            <rect x="265" y="22" width="110" height="68" rx="15" fill={d >= 0 ? C.goldSoft : C.coralSoft} stroke={d >= 0 ? C.gold : C.coral} strokeWidth="2.5" />
            <text x="320" y="67" textAnchor="middle" fill={d >= 0 ? C.gold : C.coral} fontSize="32" fontWeight="900">d={dStr}</text>

            {/* Arrow Left: 25 + d */}
            <line x1="275" y1="90" x2="170" y2="176" stroke={C.teal} strokeWidth="4.5" />
            <rect x="82" y="114" width="150" height="32" rx="10" fill={C.teal} />
            <text x="157" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">25 {d >= 0 ? `+ ${d}` : `− ${Math.abs(d)}`}</text>

            {/* Arrow Right: d² */}
            <line x1="340" y1="90" x2="365" y2="176" stroke={C.purple} strokeWidth="4.5" />
            <rect x="305" y="114" width="142" height="32" rx="10" fill={C.purple} />
            <text x="376" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">d² (2 digits!)</text>

            <line x1="70" y1="184" x2="465" y2="184" stroke={C.ink} strokeWidth="3" />
            <rect x="105" y="198" width="120" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="165" y="238" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">{leftVal}</text>

            <rect x="305" y="198" width="120" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="365" y="238" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">{tailStr}</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>LEFT PART • SHIFT FROM 25</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>25 {d >= 0 ? `+ ${d}` : `− ${Math.abs(d)}`} = {leftVal}</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>RIGHT PART • ZERO-PADDED TAIL</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>({d})² = {tailStr} ⇒ {ans.toLocaleString("en-IN")} ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (system === 3) {
    // System 3: Base 100 (104² & 92²)
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        {[
          { n: 104, d: "+4", leftExpr: "104 + 4 = 108", tail: "4² = 16", ans: "10,816 ✓", col: C.sky, soft: C.skySoft },
          { n: 92, d: "−8", leftExpr: "92 − 8 = 84", tail: "(−8)² = 64", ans: "8,464 ✓", col: C.emerald, soft: C.emeraldSoft },
        ].map((ex) => (
          <div key={ex.n} style={{ flex: 1, background: "#FFFFFF", border: `2.5px solid ${ex.col}`, borderRadius: 22, padding: "18px 22px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: ex.col }}>BASE 100 ANCHOR • {ex.n}² (GAP {ex.d})</div>
            <svg viewBox="0 0 440 205" width="100%" height={195} style={{ marginTop: 6, fontFamily: MONO }}>
              <rect x="14" y="12" width="204" height="52" rx="12" fill={ex.soft} stroke={ex.col} strokeWidth="2.5" />
              <text x="116" y="46" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">{ex.leftExpr}</text>

              <rect x="234" y="12" width="190" height="52" rx="12" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
              <text x="329" y="46" textAnchor="middle" fill={C.gold} fontSize="22" fontWeight="900">{ex.tail}</text>

              <line x1="116" y1="64" x2="180" y2="122" stroke={ex.col} strokeWidth="3.5" />
              <line x1="329" y1="64" x2="260" y2="122" stroke={C.gold} strokeWidth="3.5" />

              <rect x="75" y="126" width="290" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="220" y="165" textAnchor="middle" fill={C.emerald} fontSize="30" fontWeight="900">{ex.ans}</text>
            </svg>
          </div>
        ))}
      </div>
    );
  }

  // System 4: Universal Shift Seesaw (77² -> 74 × 80 + 3²)
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px", boxShadow: "0 14px 36px rgba(124,58,237,0.13)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            UNIVERSAL SHIFT SEESAW • a² = (a−b)(a+b) + b²
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>77² = 5,929 ✓</span>
        </div>

        <svg viewBox="0 0 540 280" width="100%" height={260} style={{ display: "block", fontFamily: MONO }}>
          <rect x="165" y="16" width="210" height="62" rx="15" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="270" y="57" textAnchor="middle" fill={C.ink} fontSize="30" fontWeight="900">77 (b=3)</text>

          {/* Left Push -3 -> 74 and Right Push +3 -> 80 */}
          <line x1="215" y1="78" x2="125" y2="128" stroke={C.teal} strokeWidth="4" />
          <line x1="325" y1="78" x2="415" y2="128" stroke={C.gold} strokeWidth="4" />

          <rect x="45" y="130" width="160" height="58" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="125" y="168" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">74 (−3)</text>

          <rect x="335" y="130" width="160" height="58" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="415" y="168" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">80 (+3)</text>

          <text x="270" y="168" textAnchor="middle" fill={C.purple} fontSize="28" fontWeight="900">×</text>

          <rect x="20" y="212" width="500" height="56" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="270" y="249" textAnchor="middle" fill={C.emerald} fontSize="24" fontWeight="900">
            (74 × 80 = 5,920) + 3² = 5,929 ✓
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 • PUSH ONE NUMBER TO ZERO</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>77 + 3 = 80 (round!), 77 − 3 = 74</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • ADD b² = 3²</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>5,920 + 9 = 5,929 ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * D. VedicFriendlyArrowDiagram — Proportional Seesaw & Peeler Visuals (S07)
 * -------------------------------------------------------------------------- */
export const VedicFriendlyArrowDiagram: React.FC<{
  mode: "x5" | "x25" | "x125" | "x15" | "x99";
}> = ({ mode }) => {
  if (mode === "x15") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px", boxShadow: "0 14px 36px rgba(124,58,237,0.13)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              MULTIPLY BY 15 • ×10 PLUS HALF
            </span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>36 × 15 = 540 ✓</span>
          </div>
          <svg viewBox="0 0 540 270" width="100%" height={250} style={{ display: "block", fontFamily: MONO }}>
            <rect x="200" y="14" width="140" height="56" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="270" y="51" textAnchor="middle" fill={C.ink} fontSize="32" fontWeight="900">36 × 15</text>

            <line x1="220" y1="70" x2="135" y2="120" stroke={C.teal} strokeWidth="4" />
            <line x1="320" y1="70" x2="405" y2="120" stroke={C.gold} strokeWidth="4" />

            <rect x="45" y="122" width="180" height="56" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="135" y="158" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">×10 = 360</text>

            <rect x="315" y="122" width="180" height="56" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="405" y="158" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">Half = 180</text>

            <line x1="135" y1="178" x2="230" y2="208" stroke={C.emerald} strokeWidth="4" />
            <line x1="405" y1="178" x2="310" y2="208" stroke={C.emerald} strokeWidth="4" />
            <rect x="85" y="206" width="370" height="52" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="270" y="241" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">360 + 180 = 540 ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>STEP 1 • APPEND A ZERO (×10)</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>36 × 10 = 360</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • ADD HALF OF 360</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>360 + 180 = 540 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "x99") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        {[
          { title: "×9 = ×10 − 1", expr: "73 × 9 = 657 ✓", big: "730", minus: "− 73", ans: "657 ✓", col: C.sky, soft: C.skySoft },
          { title: "×99 = ×100 − 1", expr: "67 × 99 = 6,633 ✓", big: "6,700", minus: "− 67", ans: "6,633 ✓", col: C.gold, soft: C.goldSoft },
        ].map((p) => (
          <div key={p.title} style={{ flex: 1, background: "#FFFFFF", border: `2.5px solid ${p.col}`, borderRadius: 22, padding: "18px 22px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: p.col }}>{p.title} • {p.expr}</div>
            <svg viewBox="0 0 420 205" width="100%" height={195} style={{ marginTop: 6, fontFamily: MONO }}>
              <rect x="35" y="14" width="155" height="54" rx="12" fill={p.soft} stroke={p.col} strokeWidth="2.5" />
              <text x="112" y="50" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">{p.big}</text>

              <rect x="235" y="14" width="150" height="54" rx="12" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
              <text x="310" y="50" textAnchor="middle" fill={C.coral} fontSize="28" fontWeight="900">{p.minus}</text>

              <line x1="112" y1="68" x2="175" y2="124" stroke={p.col} strokeWidth="3.5" />
              <line x1="310" y1="68" x2="245" y2="124" stroke={C.coral} strokeWidth="3.5" />

              <rect x="70" y="128" width="280" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="210" y="167" textAnchor="middle" fill={C.emerald} fontSize="32" fontWeight="900">{p.ans}</text>
            </svg>
          </div>
        ))}
      </div>
    );
  }

  // Modes x5, x25, x125 Seesaw Box Transforms
  const map = {
    x5: { title: "SEESAW TRICK 1 • ×5", eq: "64 × 5 = 320 ✓", a: "64", b: "5", opA: "÷ 2", opB: "× 2", resA: "32", resB: "10", final: "320 ✓", note: "Halve left, double 5 into 10!" },
    x25: { title: "SEESAW TRICK 2 • ×25", eq: "52 × 25 = 1,300 ✓", a: "52", b: "25", opA: "÷ 4", opB: "× 4", resA: "13", resB: "100", final: "1,300 ✓", note: "Rem 1→.25, 2→.50, 3→.75" },
    x125: { title: "SEESAW TRICK 3 • ×125", eq: "88 × 125 = 11,000 ✓", a: "88", b: "125", opA: "÷ 8", opB: "× 8", resA: "11", resB: "1,000", final: "11,000 ✓", note: "Zero pen needed: 11 × 1k!" },
  };
  const c = map[mode];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px", boxShadow: `0 14px 36px ${C.tealGlow}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>{c.title}</span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>{c.eq}</span>
        </div>

        <svg viewBox="0 0 540 280" width="100%" height={260} style={{ display: "block", fontFamily: MONO }}>
          <rect x="95" y="16" width="120" height="62" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="155" y="57" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">{c.a}</text>

          <text x="270" y="57" textAnchor="middle" fill={C.purple} fontSize="28" fontWeight="900">×</text>

          <rect x="325" y="16" width="120" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="385" y="57" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">{c.b}</text>

          {/* Scale arrows */}
          <line x1="155" y1="78" x2="155" y2="128" stroke={C.sky} strokeWidth="4.5" />
          <rect x="115" y="88" width="80" height="28" rx="8" fill={C.sky} />
          <text x="155" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">{c.opA}</text>

          <line x1="385" y1="78" x2="385" y2="128" stroke={C.gold} strokeWidth="4.5" />
          <rect x="345" y="88" width="80" height="28" rx="8" fill={C.gold} />
          <text x="385" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">{c.opB}</text>

          <rect x="95" y="128" width="120" height="58" rx="14" fill="#F0FDF4" stroke={C.emerald} strokeWidth="2.5" />
          <text x="155" y="167" textAnchor="middle" fill={C.ink} fontSize="32" fontWeight="900">{c.resA}</text>

          <text x="270" y="167" textAnchor="middle" fill={C.emerald} fontSize="28" fontWeight="900">×</text>

          <rect x="325" y="128" width="120" height="58" rx="14" fill="#F0FDF4" stroke={C.emerald} strokeWidth="2.5" />
          <text x="385" y="167" textAnchor="middle" fill={C.ink} fontSize="30" fontWeight="900">{c.resB}</text>

          <rect x="135" y="210" width="270" height="54" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="270" y="247" textAnchor="middle" fill={C.emerald} fontSize="30" fontWeight="900">= {c.final}</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>LEFT ACTION • SHRINK EVEN SIDE</div>
          <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 4 }}>{c.a} {c.opA} = {c.resA}</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>RIGHT ACTION • MAKE FRIENDLY 10/100/1k</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>{c.resA} × {c.resB} = {c.final}</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>{c.note}</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * E. VedicAntyayorDiagram — 43 × 47 (Same Tens, Units Sum = 10) (S11)
 * -------------------------------------------------------------------------- */
export const VedicAntyayorDiagram: React.FC<{ revealedAns: boolean }> = ({ revealedAns }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px", boxShadow: "0 14px 36px rgba(124,58,237,0.13)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            VEDIC ANTYAYOR • TENS MATCH &amp; UNITS ADD TO 10
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>43 × 47 {revealedAns ? "= 2,021 ✓" : ""}</span>
        </div>

        <svg viewBox="0 0 540 290" width="100%" height={272} style={{ display: "block", fontFamily: MONO }}>
          {/* Top [4] [3] */}
          <rect x="130" y="18" width="80" height="64" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="170" y="61" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">4</text>
          <rect x="330" y="18" width="80" height="64" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="370" y="61" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">3</text>

          <text x="72" y="122" textAnchor="middle" fill={C.purple} fontSize="30" fontWeight="900">×</text>

          {/* Bottom [4] [7] */}
          <rect x="130" y="132" width="80" height="64" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="170" y="175" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">4</text>
          <rect x="330" y="132" width="80" height="64" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="370" y="175" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">7</text>

          {/* Left Link 4 × (4+1=5) */}
          <line x1="170" y1="82" x2="170" y2="132" stroke={C.purple} strokeWidth="4.5" />
          <rect x="92" y="92" width="156" height="30" rx="9" fill={C.purple} />
          <text x="170" y="112" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">4 = 4 (× next 5)</text>

          {/* Right Link 3 + 7 = 10 */}
          <line x1="370" y1="82" x2="370" y2="132" stroke={C.gold} strokeWidth="4.5" />
          <rect x="302" y="92" width="136" height="30" rx="9" fill={C.gold} />
          <text x="370" y="112" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">3 + 7 = 10 ✓</text>

          <line x1="80" y1="212" x2="460" y2="212" stroke={C.ink} strokeWidth="3" />
          {revealedAns && (
            <g>
              <rect x="115" y="224" width="110" height="54" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="170" y="261" textAnchor="middle" fill={C.emerald} fontSize="32" fontWeight="900">20</text>
              <rect x="315" y="224" width="110" height="54" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="370" y="261" textAnchor="middle" fill={C.emerald} fontSize="32" fontWeight="900">21</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>CONDITION CHECK • INSTANT EYE SCAN</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>Tens digit identical (4=4) &amp; Units 3+7=10!</div>
        </div>
        {revealedAns && (
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>ONE-LINE SOLVE (NO WORK NEEDED)</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              (4 × 5 = 20) | (3 × 7 = 21) = 2,021 ✓
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>Also 62 × 68 ⇒ 42 | 16 = 4,216 ✓</div>
          </div>
        )}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * F. VedicSquareRootSplitterDiagram — Decoder Split for √1,369 & √7,990 (S16)
 * -------------------------------------------------------------------------- */
export const VedicSquareRootSplitterDiagram: React.FC<{
  mode: "exact_step1" | "exact_step2" | "nonperf";
}> = ({ mode }) => {
  if (mode === "nonperf") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              NON-PERFECT ESTIMATE • NEAREST BENCHMARK SQUARE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>√7,990 ≈ 89.4 ✓</span>
          </div>
          <svg viewBox="0 0 540 250" width="100%" height={230} style={{ display: "block", fontFamily: MONO }}>
            <rect x="65" y="18" width="175" height="60" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="152" y="57" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">90² = 8,100</text>
            <rect x="305" y="18" width="175" height="60" rx="14" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
            <text x="392" y="57" textAnchor="middle" fill={C.coral} fontSize="26" fontWeight="900">Gap = −110</text>

            <line x1="270" y1="82" x2="270" y2="122" stroke={C.teal} strokeWidth="4" />
            <rect x="110" y="96" width="320" height="36" rx="10" fill={C.teal} />
            <text x="270" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">Divide Gap by 2×90 (180): −0.6</text>

            <rect x="105" y="162" width="330" height="62" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="270" y="203" textAnchor="middle" fill={C.emerald} fontSize="30" fontWeight="900">90 − 0.6 = 89.4 ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>RULE • LINEAR ADJUSTMENT FORMULA</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>Gap ÷ (2 × Nearest Root)</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>RESULT FOR OPTIONS</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>89.4 matches exam option cleanly!</div>
          </div>
        </div>
      </div>
    );
  }

  const solved = mode === "exact_step2";
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px", boxShadow: `0 14px 36px ${C.goldGlow}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            VILOKANAM SPLIT • 2-WINDOW SQUARE ROOT
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>√1,369 {solved ? "= 37 ✓" : "= ?"}</span>
        </div>

        <svg viewBox="0 0 540 280" width="100%" height={260} style={{ display: "block", fontFamily: MONO }}>
          {/* Split Groups [13] | [69] */}
          <rect x="110" y="20" width="120" height="68" rx="15" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="170" y="65" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">13</text>

          <line x1="270" y1="12" x2="270" y2="176" stroke={C.purple} strokeWidth="3.5" strokeDasharray="8 6" />

          <rect x="310" y="20" width="120" height="68" rx="15" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="370" y="65" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">6[9]</text>

          {/* Left Bracket Drop */}
          <line x1="170" y1="88" x2="170" y2="176" stroke={C.teal} strokeWidth="4.5" />
          <rect x="85" y="108" width="170" height="34" rx="10" fill={C.teal} />
          <text x="170" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">3²(9)..4²(16) → 3</text>

          {/* Right Decision Drop */}
          {solved && (
            <>
              <line x1="370" y1="88" x2="370" y2="176" stroke={C.gold} strokeWidth="4.5" />
              <rect x="285" y="108" width="170" height="34" rx="10" fill={C.gold} />
              <text x="370" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">9 → 3/7 (&gt;35² ⇒ 7)</text>
            </>
          )}

          <line x1="75" y1="184" x2="465" y2="184" stroke={C.ink} strokeWidth="3" />
          <rect x="125" y="198" width="90" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="170" y="238" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">3</text>
          {solved && (
            <g>
              <rect x="325" y="198" width="90" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="370" y="238" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">7</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>WINDOW 1 • TENS DIGIT</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>13 sits cleanly between 3²(9) &amp; 4²(16) ⇒ 3</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.45 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>WINDOW 2 • MIDPOINT CHECK (35² = 1,225)</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>1,369 &gt; 1,225 ⇒ Pick larger 7 → 37 ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * G. VedicCubeRootSplitterDiagram — 3-Digit Shield & Swap Portal (S17)
 * -------------------------------------------------------------------------- */
export const VedicCubeRootSplitterDiagram: React.FC<{
  mode: "6859_left" | "6859_done" | "5832_done";
}> = ({ mode }) => {
  const is5832 = mode === "5832_done";
  const solved = mode !== "6859_left";
  const leftVal = is5832 ? "5" : "6";
  const rightStr = is5832 ? "83[2]" : "85[9]";
  const unitIn = is5832 ? "2" : "9";
  const unitOut = is5832 ? "8" : "9";
  const swapNote = is5832 ? "2 ⇄ 8 SWAP!" : "9 → 9 SAME!";
  const fullNum = is5832 ? "5,832" : "6,859";
  const ans = is5832 ? "18" : "19";

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px", boxShadow: "0 14px 36px rgba(124,58,237,0.13)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            3-DIGIT SHIELD • ZERO AMBIGUITY DECODER
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>∛{fullNum} {solved ? `= ${ans} ✓` : "= ?"}</span>
        </div>

        <svg viewBox="0 0 540 280" width="100%" height={260} style={{ display: "block", fontFamily: MONO }}>
          <rect x="115" y="20" width="105" height="68" rx="15" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="167" y="65" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">{leftVal}</text>

          <line x1="255" y1="12" x2="255" y2="176" stroke={C.purple} strokeWidth="3.5" strokeDasharray="8 6" />

          <rect x="290" y="20" width="150" height="68" rx="15" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="365" y="65" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">{rightStr}</text>

          {/* Left Cube Bracket Arrow */}
          <line x1="167" y1="88" x2="167" y2="176" stroke={C.teal} strokeWidth="4.5" />
          <rect x="78" y="108" width="178" height="34" rx="10" fill={C.teal} />
          <text x="167" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">1³(1)..2³(8) → 1</text>

          {/* Right Swap Portal Arrow */}
          {solved && (
            <>
              <line x1="365" y1="88" x2="365" y2="176" stroke={C.purple} strokeWidth="4.5" />
              <rect x="285" y="108" width="160" height="34" rx="10" fill={C.purple} />
              <text x="365" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">{swapNote}</text>
            </>
          )}

          <line x1="75" y1="184" x2="465" y2="184" stroke={C.ink} strokeWidth="3" />
          <rect x="122" y="198" width="90" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="167" y="238" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">1</text>
          {solved && (
            <g>
              <rect x="320" y="198" width="90" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="365" y="238" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">{unitOut}</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>LEFT GROUP • TENS DIGIT</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>Cover 3 digits → {leftVal} is between 1³ and 2³ ⇒ 1</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.45 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>SWAP MIRROR PORTAL (2⇄8, 3⇄7)</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>Unit {unitIn} becomes {unitOut} ⇒ {ans} ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * H. VedicOsculator7Diagram + PrimeTreeDiagram + MixedBase100Diagram
 * -------------------------------------------------------------------------- */
export const VedicOsculator7Diagram: React.FC = () => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            VEDIC OSCULATOR • DIVISIBILITY BY 7 (343)
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>343 ÷ 7 ✓</span>
        </div>

        <svg viewBox="0 0 540 250" width="100%" height={235} style={{ display: "block", fontFamily: MONO }}>
          <rect x="105" y="18" width="130" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="170" y="60" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">34</text>

          <rect x="305" y="18" width="90" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="350" y="60" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">3</text>

          <path d="M 350 82 Q 345 140 225 128" fill="none" stroke={C.coral} strokeWidth="4.5" />
          <rect x="265" y="96" width="145" height="32" rx="10" fill={C.coral} />
          <text x="337" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">×2 = −6 loop</text>

          <line x1="170" y1="80" x2="170" y2="165" stroke={C.teal} strokeWidth="4" />
          <rect x="42" y="168" width="456" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="270" y="206" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">34 − 6 = 28 (7×4=28 ✓)</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>VEDIC ÷7 OSCULATOR RULE</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Double tail digit (3×2=6) &amp; subtract from 34!</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>COMPOSITE CHECK PAIRS</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>÷12 ⇒ (3 &amp; 4)  •  ÷15 ⇒ (3 &amp; 5)  •  ÷18 ⇒ (2 &amp; 9)</div>
        </div>
      </div>
    </div>
  );
};

export const PrimeTreeDiagram: React.FC<{ step: 1 | 2 }> = ({ step }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px", boxShadow: `0 14px 36px ${C.tealGlow}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            PRIME ATOM TREE • 360 SPLIT
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>{step === 2 ? "2³ × 3² × 5 ✓" : "36 × 10"}</span>
        </div>

        <svg viewBox="0 0 540 270" width="100%" height={250} style={{ display: "block", fontFamily: MONO }}>
          <rect x="210" y="10" width="120" height="46" rx="13" fill={C.ink} />
          <text x="270" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900">360</text>

          <line x1="250" y1="56" x2="155" y2="96" stroke={C.teal} strokeWidth="4" />
          <line x1="290" y1="56" x2="395" y2="96" stroke={C.gold} strokeWidth="4" />

          <rect x="105" y="96" width="100" height="46" rx="12" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="155" y="128" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">36</text>

          <rect x="345" y="96" width="100" height="46" rx="12" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="395" y="128" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">10</text>

          {step === 2 && (
            <g>
              {/* Branches to Leaf Atoms */}
              <line x1="135" y1="142" x2="90" y2="188" stroke={C.purple} strokeWidth="3.5" />
              <line x1="175" y1="142" x2="215" y2="188" stroke={C.purple} strokeWidth="3.5" />
              <line x1="375" y1="142" x2="345" y2="188" stroke={C.emerald} strokeWidth="3.5" />
              <line x1="415" y1="142" x2="455" y2="188" stroke={C.emerald} strokeWidth="3.5" />

              {[
                { x: 90, t: "2²", col: C.purple, soft: C.purpleSoft },
                { x: 215, t: "3²", col: C.sky, soft: C.skySoft },
                { x: 345, t: "2", col: C.purple, soft: C.purpleSoft },
                { x: 455, t: "5", col: C.gold, soft: C.goldSoft },
              ].map((leaf) => (
                <g key={leaf.x}>
                  <circle cx={leaf.x} cy="212" r="28" fill={leaf.soft} stroke={leaf.col} strokeWidth="3" />
                  <text x={leaf.x} y="220" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">{leaf.t}</text>
                </g>
              ))}
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>STEP 1 • OBVIOUS ZERO SPLIT</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>360 = 36 × 10</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: step === 2 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${step === 2 ? C.emerald : C.border}`, opacity: step === 2 ? 1 : 0.45 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • COLLECT PRIME ATOMS</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>2³ × 3² × 5 = 360 ✓</div>
        </div>
      </div>
    </div>
  );
};

export const MixedBase100Diagram: React.FC = () => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            MIXED BASE 100 • ONE BELOW &amp; ONE ABOVE
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>98 × 103 = 10,094 ✓</span>
        </div>

        <svg viewBox="0 0 540 270" width="100%" height={250} style={{ display: "block", fontFamily: MONO }}>
          <rect x="60" y="16" width="120" height="52" rx="12" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
          <text x="120" y="51" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">98</text>
          <rect x="210" y="16" width="90" height="52" rx="12" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
          <text x="255" y="51" textAnchor="middle" fill={C.coral} fontSize="26" fontWeight="900">−2</text>

          <rect x="60" y="84" width="120" height="52" rx="12" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
          <text x="120" y="119" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">103</text>
          <rect x="210" y="84" width="90" height="52" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="255" y="119" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">+3</text>

          {/* Left cross box -> 101, tail -> -06 */}
          <rect x="355" y="16" width="135" height="54" rx="12" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="422" y="52" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">Left: 101</text>

          <rect x="355" y="84" width="135" height="54" rx="12" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
          <text x="422" y="120" textAnchor="middle" fill={C.coral} fontSize="24" fontWeight="900">Tail: −06</text>

          {/* Borrow 1 (100) */}
          <rect x="16" y="190" width="508" height="60" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="270" y="229" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="900">
            101−1 → 100 | (100−6 = 94) = 10,094 ✓
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>STEP 1 • CROSS ADD &amp; MULTIPLY GAPS</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>98 + 3 = 101   |   (−2)(+3) = −6</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • BORROW 100 FROM LEFT 101</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>100 | (100 − 6 = 94) ⇒ 10,094 ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * I. VedicDivisionCancelDiagram — Flip Lens & Cancellation Scissors (S12)
 * -------------------------------------------------------------------------- */
export const VedicDivisionCancelDiagram: React.FC<{
  mode: "div5" | "div25" | "split18" | "scissors_warn" | "scissors_cut";
}> = ({ mode }) => {
  if (mode === "scissors_warn" || mode === "scissors_cut") {
    const cut = mode === "scissors_cut";
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              CANCELLATION SCISSORS • NEVER MULTIPLY FIRST!
            </span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>(84 × 45) ÷ (63 × 15) {cut ? "= 4 ✓" : ""}</span>
          </div>

          <svg viewBox="0 0 540 270" width="100%" height={250} style={{ display: "block", fontFamily: MONO }}>
            {/* Top Numerator Boxes */}
            <rect x="115" y="24" width="115" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="172" y="65" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">84</text>
            <text x="270" y="65" textAnchor="middle" fill={C.purple} fontSize="28" fontWeight="900">×</text>
            <rect x="315" y="24" width="115" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="372" y="65" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">45</text>

            {/* Fraction Line */}
            <line x1="80" y1="112" x2="465" y2="112" stroke={C.ink} strokeWidth="4" />

            {/* Bottom Denominator Boxes */}
            <rect x="115" y="138" width="115" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="172" y="179" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">63</text>
            <text x="270" y="179" textAnchor="middle" fill={C.purple} fontSize="28" fontWeight="900">×</text>
            <rect x="315" y="138" width="115" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="372" y="179" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">15</text>

            {/* Scissors Slashes & Quotients */}
            {cut && (
              <g>
                <line x1="130" y1="80" x2="215" y2="28" stroke={C.coral} strokeWidth="4" />
                <line x1="130" y1="194" x2="215" y2="142" stroke={C.coral} strokeWidth="4" />
                <rect x="14" y="62" width="90" height="40" rx="10" fill={C.teal} />
                <text x="59" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">4 / 3</text>

                <line x1="330" y1="80" x2="415" y2="28" stroke={C.coral} strokeWidth="4" />
                <line x1="330" y1="194" x2="415" y2="142" stroke={C.coral} strokeWidth="4" />
                <rect x="442" y="62" width="84" height="40" rx="10" fill={C.gold} />
                <text x="484" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">3</text>

                <rect x="120" y="214" width="300" height="46" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
                <text x="270" y="245" textAnchor="middle" fill={C.emerald} fontSize="24" fontWeight="900">(4 / 3) × 3 = 4 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.coralSoft, border: `2px solid ${C.coral}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>RULE 1 • STOP BEFORE MULTIPLYING</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Never waste time computing 84 × 45!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: cut ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${cut ? C.emerald : C.border}`, opacity: cut ? 1 : 0.45 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>RULE 2 • VERTICAL PAIR CUTS (✂)</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>84÷63 = 4/3, 45÷15 = 3 ⇒ Cancel 3 ⇒ 4 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  const divCfg = {
    div5: { title: "REVERSE GEAR • ÷5 = ×2 ÷10", eq: "640 ÷ 5 = 128 ✓", inNum: "640", s1Tag: "× 2", midNum: "1,280", s2Tag: "÷ 10", outNum: "128 ✓", note: "Double first, drop 1 zero!" },
    div25: { title: "REVERSE GEAR • ÷25 = ×4 ÷100", eq: "1,750 ÷ 25 = 70 ✓", inNum: "1,750", s1Tag: "× 4", midNum: "7,000", s2Tag: "÷ 100", outNum: "70 ✓", note: "÷125 ⇒ ×8 ÷1,000!" },
    split18: { title: "FACTOR SPLIT • ÷18 = ÷9 THEN ÷2", eq: "2,430 ÷ 18 = 135 ✓", inNum: "2,430", s1Tag: "÷ 9", midNum: "270", s2Tag: "÷ 2", outNum: "135 ✓", note: "Split 18 = 9 × 2 cleanly!" },
  }[mode];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>{divCfg.title}</span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>{divCfg.eq}</span>
        </div>

        <svg viewBox="0 0 540 250" width="100%" height={235} style={{ display: "block", fontFamily: MONO }}>
          <rect x="24" y="75" width="126" height="66" rx="15" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="87" y="119" textAnchor="middle" fill={C.ink} fontSize="29" fontWeight="900">{divCfg.inNum}</text>

          <line x1="150" y1="108" x2="210" y2="108" stroke={C.teal} strokeWidth="4.5" />
          <rect x="155" y="54" width="60" height="32" rx="9" fill={C.teal} />
          <text x="185" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">{divCfg.s1Tag}</text>

          <rect x="210" y="75" width="120" height="66" rx="15" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="270" y="119" textAnchor="middle" fill={C.ink} fontSize="29" fontWeight="900">{divCfg.midNum}</text>

          <line x1="330" y1="108" x2="390" y2="108" stroke={C.emerald} strokeWidth="4.5" />
          <rect x="330" y="54" width="68" height="32" rx="9" fill={C.purple} />
          <text x="364" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">{divCfg.s2Tag}</text>

          <rect x="390" y="75" width="126" height="66" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="453" y="119" textAnchor="middle" fill={C.emerald} fontSize="29" fontWeight="900">{divCfg.outNum}</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>STEP 1 • TRANSFORM</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>{divCfg.inNum} ({divCfg.s1Tag}) = {divCfg.midNum}</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • FINAL ANSWER</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>{divCfg.midNum} ({divCfg.s2Tag}) = {divCfg.outNum}</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>{divCfg.note}</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * J. FractionCrossCompareDiagram (S18) & PercentLegoBlocksDiagram (S19)
 * -------------------------------------------------------------------------- */
export const FractionCrossCompareDiagram: React.FC = () => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.emerald, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            UPWARD CROSS-MULTIPLY • INSTANT COMPARE
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>4/7 &gt; 5/9 ✓</span>
        </div>

        <svg viewBox="0 0 540 260" width="100%" height={240} style={{ display: "block", fontFamily: MONO }}>
          <defs>
            <marker id="upArrowGold" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill={C.gold} />
            </marker>
            <marker id="upArrowEm" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill={C.emerald} />
            </marker>
          </defs>

          {/* Left Top Product 35 vs Right Top Product 36 */}
          <rect x="70" y="16" width="180" height="52" rx="12" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="160" y="50" textAnchor="middle" fill={C.ink} fontSize="23" fontWeight="900">5×7 = 35</text>

          <rect x="290" y="16" width="180" height="52" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="380" y="50" textAnchor="middle" fill={C.emerald} fontSize="23" fontWeight="900">4×9 = 36 ✓</text>

          {/* Cross Upward Arrows */}
          <line x1="360" y1="196" x2="180" y2="78" stroke={C.gold} strokeWidth="4.5" markerEnd="url(#upArrowGold)" />
          <line x1="180" y1="196" x2="360" y2="78" stroke={C.emerald} strokeWidth="5" markerEnd="url(#upArrowEm)" />

          {/* Bottom Fractions 5/9 & 4/7 */}
          <rect x="100" y="180" width="120" height="62" rx="14" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
          <text x="160" y="220" textAnchor="middle" fill={C.ink} fontSize="27" fontWeight="900">5 / 9</text>

          <rect x="320" y="180" width="120" height="62" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="380" y="220" textAnchor="middle" fill={C.emerald} fontSize="27" fontWeight="900">4 / 7</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>RULE • ALWAYS MULTIPLY BOTTOM → UP!</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>7 flies left (5×7=35), 9 flies right (4×9=36)</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>WINNER SIDE</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>36 &gt; 35 ⇒ 4/7 IS BIGGER ✓</div>
        </div>
      </div>
    </div>
  );
};

export const PercentLegoBlocksDiagram: React.FC<{ solved: boolean }> = ({ solved }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            10% &amp; 1% LEGO BUILDER • VISUAL STACK
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>18% of 350 {solved ? "= 63 ✓" : "= ?"}</span>
        </div>

        <svg viewBox="0 0 540 250" width="100%" height={232} style={{ display: "block", fontFamily: MONO }}>
          <rect x="28" y="18" width="180" height="58" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="118" y="55" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">10% = 35</text>

          <rect x="224" y="18" width="180" height="58" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="314" y="55" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">+10% = 35</text>

          {solved && (
            <g>
              <rect x="420" y="18" width="104" height="58" rx="14" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
              <text x="472" y="55" textAnchor="middle" fill={C.coral} fontSize="20" fontWeight="900">−2%=−7</text>

              <line x1="118" y1="76" x2="210" y2="150" stroke={C.sky} strokeWidth="4" />
              <line x1="314" y1="76" x2="270" y2="150" stroke={C.sky} strokeWidth="4" />
              <line x1="472" y1="76" x2="340" y2="150" stroke={C.coral} strokeWidth="4" />

              <rect x="105" y="156" width="330" height="66" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="270" y="199" textAnchor="middle" fill={C.emerald} fontSize="30" fontWeight="900">70 − 7 = 63 ✓</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>INSTANT DOT SHIFT BLOCKS</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>10% of 350 = 35  |  1% of 350 = 3.5</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.45 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STACK 20% − 2% = 18%</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>70 − 7 = 63 ✓ (No multiplication!)</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * K. Zero-to-Top Visual Percentages Suite (S19_PercentRotation Unhurried)
 * -------------------------------------------------------------------------- */
export const PercentMeaningGridDiagram: React.FC<{ showFormula: boolean }> = ({ showFormula }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      {/* Left: 10x10 = 100 Squares Meaning Canvas */}
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            ZERO LEVEL • "PER CENT" MEANS OUT OF 100
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>10 × 10 = 100 Squares</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {/* 10x10 Unit Grid on Left (x=22, y=14, step=23.5 -> 235px) */}
          {Array.from({ length: 100 }).map((_, idx) => {
            const r = Math.floor(idx / 10);
            const c = idx % 10;
            const x = 24 + c * 23.5;
            const y = 14 + r * 23.5;
            const fill =
              idx === 0
                ? C.gold
                : idx < 10
                ? C.teal
                : idx < 25
                ? C.skySoft
                : "#F8FAFC";
            const stroke =
              idx === 0
                ? C.gold
                : idx < 10
                ? C.teal
                : idx < 25
                ? C.sky
                : C.border;
            return <rect key={idx} x={x} y={y} width="20" height="20" rx="4" fill={fill} stroke={stroke} strokeWidth="1.6" />;
          })}

          {/* Clear Right Legend Callout Pills */}
          <rect x="284" y="18" width="256" height="48" rx="12" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="412" y="48" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">1 Square = 1/100 = 1%</text>

          <rect x="284" y="78" width="256" height="48" rx="12" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="412" y="108" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">10 Squares = 10% = 1/10</text>

          <rect x="284" y="138" width="256" height="48" rx="12" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="412" y="168" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">25 Squares = 25% = 1/4</text>

          <rect x="284" y="198" width="256" height="48" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="412" y="228" textAnchor="middle" fill={C.emerald} fontSize="18" fontWeight="900">50 Squares = 50% = 1/2</text>
        </svg>
      </div>

      {/* Right: Step-by-Step Zero-Level Rules */}
      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>WHAT DOES "PERCENT" MEAN?</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>"PER" = Out of  |  "CENT" = 100</div>
          <div style={{ fontSize: 15.5, fontWeight: 800, color: C.sub, marginTop: 4 }}>Imagine splitting any amount into 100 equal pieces!</div>
        </div>

        <div
          style={{
            padding: "14px 18px",
            borderRadius: 16,
            background: showFormula ? C.emeraldSoft : "#F8FAFC",
            border: `2px solid ${showFormula ? C.emerald : C.border}`,
            opacity: showFormula ? 1 : 0.42,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>MATH TRANSLATION RULE</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>% means "÷ 100"   •   "of" means "×"</div>
          {showFormula && (
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 6 }}>
              20% of 300 = (20/100) × 300 = 20 × 3 = 60 ✓
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const PercentDotShiftDiagram: React.FC<{ stage: 0 | 1 | 2 }> = ({ stage }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            VISUAL DOT-SHIFT BRICKS • ZERO MULTIPLICATION
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>Base Number = 350.0</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <defs>
            <marker id="dotArrowTeal" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill={C.teal} />
            </marker>
            <marker id="dotArrowCoral" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill={C.coral} />
            </marker>
          </defs>

          {/* Digit Place Boxes: [3] [5] [0] . [0] */}
          <rect x="82" y="84" width="76" height="72" rx="14" fill={stage >= 2 ? C.goldSoft : "#F8FAFC"} stroke={stage >= 2 ? C.coral : C.border} strokeWidth="2.5" />
          <text x="120" y="132" textAnchor="middle" fill={C.ink} fontSize="38" fontWeight="900">3</text>

          <rect x="176" y="84" width="76" height="72" rx="14" fill={stage >= 1 ? C.tealSoft : "#F8FAFC"} stroke={stage >= 1 ? C.teal : C.border} strokeWidth="2.5" />
          <text x="214" y="132" textAnchor="middle" fill={C.ink} fontSize="38" fontWeight="900">5</text>

          <rect x="270" y="84" width="76" height="72" rx="14" fill="#F8FAFC" stroke={C.border} strokeWidth="2.5" />
          <text x="308" y="132" textAnchor="middle" fill={C.ink} fontSize="38" fontWeight="900">0</text>

          {/* Original Decimal Dot at x=362 */}
          <circle cx="362" cy="144" r="7" fill={C.ink} />

          <rect x="378" y="84" width="76" height="72" rx="14" fill="#F8FAFC" stroke={C.border} strokeWidth="2.5" />
          <text x="416" y="132" textAnchor="middle" fill={C.muted} fontSize="38" fontWeight="900">0</text>

          {/* Top 10% Dot Jump Arrow (1 Step Left: 362 -> 261) */}
          {stage >= 1 && (
            <g>
              <path d="M 362 82 Q 311 46 261 82" fill="none" stroke={C.teal} strokeWidth="4.5" markerEnd="url(#dotArrowTeal)" />
              <rect x="115" y="10" width="370" height="36" rx="10" fill={C.teal} />
              <text x="300" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="15.5" fontWeight="900">10% (÷10): Move 1 Left → 35.0 ✓</text>
              <circle cx="261" cy="144" r="8" fill={C.teal} />
            </g>
          )}

          {/* Bottom 1% Dot Jump Arrow (2 Steps Left: 362 -> 167) */}
          {stage >= 2 && (
            <g>
              <path d="M 362 162 Q 264 206 167 160" fill="none" stroke={C.coral} strokeWidth="4.5" markerEnd="url(#dotArrowCoral)" />
              <rect x="85" y="214" width="390" height="36" rx="10" fill={C.coral} />
              <text x="280" y="238" textAnchor="middle" fill="#FFFFFF" fontSize="15.5" fontWeight="900">1% (÷100): Move 2 Left → 3.50 ✓</text>
              <circle cx="167" cy="144" r="8" fill={C.coral} />
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 11 }}>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: "#F8FAFC", border: `2px solid ${C.ink}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.muted }}>FULL &amp; HALF BRICKS (BASE 350)</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>100% = 350   |   50% (Half) = 175 ✓</div>
        </div>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: stage >= 1 ? C.tealSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.teal : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>10% BRICK (SHIFT DOT 1 STEP LEFT)</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>350.0 → 35.0   ⇒   10% = 35 ✓</div>
        </div>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: stage >= 2 ? C.goldSoft : "#F8FAFC", border: `2px solid ${stage >= 2 ? C.gold : C.border}`, opacity: stage >= 2 ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>1% &amp; 5% BRICKS (2 LEFT &amp; HALF OF 10%)</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1% = 3.5   |   5% = 35 ÷ 2 = 17.5 ✓</div>
        </div>
      </div>
    </div>
  );
};

export const PercentLegoBuildDiagram: React.FC<{
  mode: "add" | "sub";
  stage: 0 | 1 | 2;
}> = ({ mode, stage }) => {
  if (mode === "add") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              LEGO BRICKS (ADD) • 15% = 10% + 5%
            </span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
              15% of 420 {stage >= 1 ? "= 63 ✓" : "= ?"}
            </span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="180" y="14" width="200" height="48" rx="12" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="280" y="45" textAnchor="middle" fill={C.purple} fontSize="24" fontWeight="900">15% of 420</text>

            <line x1="230" y1="62" x2="145" y2="96" stroke={C.teal} strokeWidth="3.5" />
            <line x1="330" y1="62" x2="415" y2="96" stroke={C.gold} strokeWidth="3.5" />

            <rect x="36" y="96" width="218" height="60" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="145" y="134" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">
              {stage >= 1 ? "10% = 42" : "Brick 1: 10%"}
            </text>

            <text x="280" y="136" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">+</text>

            <rect x="306" y="96" width="218" height="60" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="415" y="134" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">
              {stage >= 1 ? "5% = 21 (Half)" : "Brick 2: 5%"}
            </text>

            {stage >= 1 && (
              <g>
                <line x1="145" y1="156" x2="230" y2="188" stroke={C.emerald} strokeWidth="4" />
                <line x1="415" y1="156" x2="330" y2="188" stroke={C.emerald} strokeWidth="4" />
                <rect x="115" y="188" width="330" height="60" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="280" y="227" textAnchor="middle" fill={C.emerald} fontSize="27" fontWeight="900">42 + 21 = 63 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 • SPLIT 15% INTO EASY BRICKS</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>15% = 10% + 5% (No ×15 table!)</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.emerald : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • CALCULATE EACH &amp; ADD</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>10% = 42  •  5% = 42 ÷ 2 = 21</div>
            {stage >= 1 && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Total: 42 + 21 = 63 ✓</div>}
          </div>
        </div>
      </div>
    );
  }

  // mode === "sub" (18% of 350 = 20% - 2%)
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            LEGO BRICKS (NEAR) • 18% = 20% − 2%
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
            18% of 350 {stage >= 2 ? "= 63 ✓" : "= ?"}
          </span>
        </div>

        <svg viewBox="0 0 560 266" width="100%" height={246} style={{ display: "block", fontFamily: MONO }}>
          {/* Left Group: 20% = 10% + 10% */}
          <rect x="20" y="18" width="248" height="122" rx="16" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="144" y="42" textAnchor="middle" fill={C.sky} fontSize="14" fontWeight="900">BUILD 20% (TWO 10% BRICKS)</text>
          <rect x="32" y="54" width="104" height="44" rx="10" fill="#FFFFFF" stroke={C.teal} strokeWidth="2" />
          <text x="84" y="82" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">{stage >= 1 ? "10%=35" : "10%"}</text>
          <rect x="150" y="54" width="104" height="44" rx="10" fill="#FFFFFF" stroke={C.teal} strokeWidth="2" />
          <text x="202" y="82" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">{stage >= 1 ? "+10%=35" : "+10%"}</text>
          <text x="144" y="128" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">
            {stage >= 1 ? "20% = 70" : "20% = ?"}
          </text>

          <text x="285" y="92" textAnchor="middle" fill={C.coral} fontSize="34" fontWeight="900">−</text>

          {/* Right Group: 2% = 1% + 1% */}
          <rect x="302" y="18" width="238" height="122" rx="16" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
          <text x="421" y="42" textAnchor="middle" fill={C.coral} fontSize="14" fontWeight="900">TRIM 2% (TWO 1% BRICKS)</text>
          <rect x="314" y="54" width="100" height="44" rx="10" fill="#FFFFFF" stroke={C.coral} strokeWidth="2" />
          <text x="364" y="82" textAnchor="middle" fill={C.ink} fontSize="17" fontWeight="900">{stage >= 1 ? "1%=3.5" : "1%"}</text>
          <rect x="426" y="54" width="100" height="44" rx="10" fill="#FFFFFF" stroke={C.coral} strokeWidth="2" />
          <text x="476" y="82" textAnchor="middle" fill={C.ink} fontSize="17" fontWeight="900">{stage >= 1 ? "1%=3.5" : "+1%"}</text>
          <text x="421" y="128" textAnchor="middle" fill={C.coral} fontSize="22" fontWeight="900">
            {stage >= 1 ? "2% = 7" : "2% = ?"}
          </text>

          {/* Merge Down to Result */}
          {stage >= 2 && (
            <g>
              <line x1="144" y1="140" x2="225" y2="184" stroke={C.sky} strokeWidth="4" />
              <line x1="421" y1="140" x2="335" y2="184" stroke={C.coral} strokeWidth="4" />
              <rect x="110" y="184" width="340" height="64" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="225" textAnchor="middle" fill={C.emerald} fontSize="28" fontWeight="900">70 − 7 = 63 ✓</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
        <div style={{ padding: "12px 16px", borderRadius: 15, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>WHY 20% − 2% INSTEAD OF ×8?</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 3 }}>18% sits just 2% below 20%!</div>
        </div>
        <div style={{ padding: "12px 16px", borderRadius: 15, background: stage >= 1 ? C.skySoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.sky : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>STEP 1 &amp; 2 • FIND 20% AND 2%</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 3 }}>20% = 35+35 = 70  |  2% = 3.5+3.5 = 7</div>
        </div>
        <div style={{ padding: "12px 16px", borderRadius: 15, background: stage >= 2 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 2 ? C.emerald : C.border}`, opacity: stage >= 2 ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 3 • SUBTRACT TO FINISH</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 3 }}>70 − 7 = 63 ✓ (Zero multiplication!)</div>
        </div>
      </div>
    </div>
  );
};

export const PercentSwapStepDiagram: React.FC<{
  mode: "proof8" | "swap250";
  stage: 0 | 1;
}> = ({ mode, stage }) => {
  if (mode === "proof8") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              WHY A% OF B = B% OF A • SLIDE THE ÷100!
            </span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
              8% of 50 {stage >= 1 ? "= 4 ✓" : "= ?"}
            </span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <defs>
              <marker id="swapSlideArrow" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill={C.gold} />
              </marker>
            </defs>

            {/* Row 1: (8 / 100) * 50 */}
            <rect x="26" y="16" width="176" height="54" rx="12" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
            <text x="114" y="51" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">(8 ÷ 100)</text>

            <text x="224" y="52" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">×</text>

            <rect x="248" y="16" width="110" height="54" rx="12" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
            <text x="303" y="51" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">50</text>

            <rect x="380" y="16" width="156" height="54" rx="12" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
            <text x="458" y="49" textAnchor="middle" fill={C.gold} fontSize="15" fontWeight="900">SLIDE ÷100 →</text>

            {/* Down Arrow */}
            <path d="M 114 74 Q 210 100 280 98" fill="none" stroke={C.gold} strokeWidth="4" markerEnd="url(#swapSlideArrow)" />

            {/* Row 2: 8 * (50 / 100) = 50% of 8 */}
            <rect x="26" y="106" width="102" height="54" rx="12" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
            <text x="77" y="142" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">8</text>

            <text x="148" y="142" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">×</text>

            <rect x="170" y="106" width="186" height="54" rx="12" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="263" y="141" textAnchor="middle" fill={C.teal} fontSize="22" fontWeight="900">(50 ÷ 100)</text>

            <rect x="376" y="106" width="164" height="54" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="458" y="141" textAnchor="middle" fill={C.emerald} fontSize="21" fontWeight="900">= 50% of 8</text>

            {/* Row 3 Answer */}
            {stage >= 1 && (
              <g>
                <rect x="64" y="186" width="432" height="62" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="280" y="226" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">50% of 8 = Half of 8 = 4 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>WHY YOU CAN SWAP ANYTIME</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>(8 × 50) ÷ 100  ===  (50 × 8) ÷ 100</div>
            <div style={{ fontSize: 15.5, fontWeight: 800, color: C.sub, marginTop: 4 }}>Dividing by 100 can sit under EITHER number!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.emerald : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>1-SECOND SWAP RESULT</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>8% of 50 → 50% of 8 = 4 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // mode === "swap250": 36% of 250 = 250% of 36 + 64% of 25 = 25% of 64
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            BIG SWAP • WHAT DOES 250% MEAN?
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
            36% of 250 {stage >= 1 ? "= 90 ✓" : "⇄ 250% of 36"}
          </span>
        </div>

        <svg viewBox="0 0 560 266" width="100%" height={246} style={{ display: "block", fontFamily: MONO }}>
          <rect x="28" y="14" width="504" height="48" rx="13" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="280" y="45" textAnchor="middle" fill={C.purple} fontSize="22" fontWeight="900">36% of 250  ⇄  250% of 36</text>

          {/* 3 Friendly Pieces of 250%: 100% + 100% + 50% */}
          <rect x="20" y="84" width="164" height="76" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="102" y="114" textAnchor="middle" fill={C.teal} fontSize="16" fontWeight="900">100% (Full)</text>
          <text x="102" y="146" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">{stage >= 1 ? "36" : "× 1"}</text>

          <rect x="198" y="84" width="164" height="76" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="280" y="114" textAnchor="middle" fill={C.teal} fontSize="16" fontWeight="900">+ 100% (Full)</text>
          <text x="280" y="146" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">{stage >= 1 ? "+ 36" : "+ × 1"}</text>

          <rect x="376" y="84" width="164" height="76" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="458" y="114" textAnchor="middle" fill={C.gold} fontSize="16" fontWeight="900">+ 50% (Half)</text>
          <text x="458" y="146" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">{stage >= 1 ? "+ 18" : "+ Half"}</text>

          {stage >= 1 && (
            <g>
              <rect x="16" y="186" width="218" height="62" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="125" y="226" textAnchor="middle" fill={C.emerald} fontSize="20" fontWeight="900">36+36+18 = 90 ✓</text>

              <rect x="248" y="186" width="296" height="62" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
              <text x="396" y="226" textAnchor="middle" fill={C.ink} fontSize="18.5" fontWeight="900">64% of 25 = 64÷4 = 16 ✓</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>WHAT IS &gt;100% (250%)?</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>100% = Full Copy (1×)</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.purple, marginTop: 4 }}>250% = 100% + 100% + 50%</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.emerald : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>TWO EXAM FAVOURITES SOLVED</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 4 }}>36% of 250 = 36+36+18 = 90 ✓</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: "#065F46", marginTop: 4 }}>64% of 25 = 25%(1/4) of 64 = 16 ✓</div>
        </div>
      </div>
    </div>
  );
};

export const PercentChangeBaseDiagram: React.FC<{ stage: 0 | 1 }> = ({ stage }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.emerald, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            % CHANGE &amp; DI • ALWAYS DIVIDE BY OLD BASE!
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>₹400 → ₹500 (+25% ✓)</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <defs>
            <marker id="baseJumpEm" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill={C.emerald} />
            </marker>
          </defs>

          {/* Top % Increase Flow: 400 -> 500 */}
          <rect x="26" y="34" width="150" height="66" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="3" />
          <text x="101" y="59" textAnchor="middle" fill={C.teal} fontSize="13" fontWeight="900">OLD BASE</text>
          <text x="101" y="88" textAnchor="middle" fill={C.ink} fontSize="25" fontWeight="900">₹400</text>

          <path d="M 176 58 Q 280 4 380 56" fill="none" stroke={C.emerald} strokeWidth="4" markerEnd="url(#baseJumpEm)" />
          <rect x="210" y="6" width="140" height="32" rx="9" fill={C.emerald} />
          <text x="280" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">Jump = +100</text>

          <rect x="384" y="34" width="150" height="66" rx="14" fill="#F8FAFC" stroke={C.border} strokeWidth="2.5" />
          <text x="459" y="59" textAnchor="middle" fill={C.muted} fontSize="13" fontWeight="900">NEW VALUE</text>
          <text x="459" y="88" textAnchor="middle" fill={C.ink} fontSize="25" fontWeight="900">₹500</text>

          <rect x="36" y="114" width="488" height="46" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="280" y="144" textAnchor="middle" fill={C.emerald} fontSize="20" fontWeight="900">100 ÷ 400 (OLD) = 1/4 = 25% ↑ ✓</text>

          {/* Bottom Chained Base-Shift Example (+25% then -25%) */}
          {stage >= 1 && (
            <g>
              <rect x="18" y="192" width="84" height="54" rx="12" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
              <text x="60" y="227" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">100</text>

              <line x1="102" y1="219" x2="184" y2="219" stroke={C.emerald} strokeWidth="4" />
              <text x="143" y="206" textAnchor="middle" fill={C.emerald} fontSize="14" fontWeight="900">+25%</text>
              <text x="143" y="242" textAnchor="middle" fill={C.muted} fontSize="13" fontWeight="900">(+25)</text>

              <rect x="186" y="192" width="96" height="54" rx="12" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
              <text x="234" y="227" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">125</text>

              <line x1="282" y1="219" x2="404" y2="219" stroke={C.coral} strokeWidth="4" />
              <text x="343" y="206" textAnchor="middle" fill={C.coral} fontSize="14" fontWeight="900">−25% of 125</text>
              <text x="343" y="242" textAnchor="middle" fill={C.coral} fontSize="13" fontWeight="900">(−31.25)</text>

              <rect x="406" y="192" width="134" height="54" rx="12" fill={C.coralSoft} stroke={C.coral} strokeWidth="3" />
              <text x="473" y="227" textAnchor="middle" fill={C.coral} fontSize="21" fontWeight="900">93.75 ✓</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>WHICH NUMBER GOES ON BOTTOM?</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Always Starting / OLD Base!</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>% Change = (Jump ÷ OLD Value) × 100</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.coralSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.coral : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>WHY +25% THEN −25% ≠ 0%?</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 4 }}>Step 2 Base shifted 100 → 125!</div>
          {stage >= 1 && <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: "#9F1239", marginTop: 4 }}>Net change = −6.25% ✓</div>}
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * L. Zero-to-Top Visual Fractions Suite (S18_FractionPercentSlicer Unhurried)
 * -------------------------------------------------------------------------- */
export const FractionMeaningVisualDiagram: React.FC<{ showPctLink: boolean }> = ({ showPctLink }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            ZERO LEVEL • WHAT IS A FRACTION? (3 / 4)
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>3 Picked / 4 Equal Cuts</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {/* Big Fraction Badge on Left */}
          <rect x="24" y="20" width="136" height="142" rx="18" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="92" y="72" textAnchor="middle" fill={C.teal} fontSize="42" fontWeight="900">3</text>
          <line x1="48" y1="90" x2="136" y2="90" stroke={C.ink} strokeWidth="4.5" strokeLinecap="round" />
          <text x="92" y="138" textAnchor="middle" fill={C.purple} fontSize="42" fontWeight="900">4</text>

          {/* Right Explanatory Bar: 4 Equal Cuts, 3 Shaded */}
          <rect x="192" y="26" width="344" height="28" rx="8" fill="#F8FAFC" stroke={C.border} strokeWidth="1.5" />
          <text x="364" y="45" textAnchor="middle" fill={C.teal} fontSize="13.5" fontWeight="900">TOP (Numerator) = 3 Shaded Pieces Picked</text>

          {[0, 1, 2, 3].map((idx) => {
            const x = 192 + idx * 86;
            const picked = idx < 3;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={64}
                  width={82}
                  height={64}
                  rx="10"
                  fill={picked ? C.teal : "#F1F5F9"}
                  stroke={picked ? C.teal : C.ink}
                  strokeWidth="2.5"
                />
                <text x={x + 41} y="103" textAnchor="middle" fill={picked ? "#FFFFFF" : C.muted} fontSize="19" fontWeight="900">
                  {showPctLink ? "25%" : "1/4"}
                </text>
              </g>
            );
          })}

          <rect x="192" y="138" width="344" height="28" rx="8" fill={C.purpleSoft} stroke={C.purple} strokeWidth="1.5" />
          <text x="364" y="157" textAnchor="middle" fill={C.purple} fontSize="13.5" fontWeight="900">BOTTOM (Denominator) = 4 Total Equal Cuts</text>

          {/* Twin Link to 100% */}
          <rect
            x="24"
            y="186"
            width="512"
            height="60"
            rx="15"
            fill={showPctLink ? C.emeraldSoft : "#F8FAFC"}
            stroke={showPctLink ? C.emerald : C.border}
            strokeWidth={showPctLink ? "3" : "2"}
          />
          <text x="280" y="223" textAnchor="middle" fill={showPctLink ? C.emerald : C.muted} fontSize="20" fontWeight="900">
            {showPctLink ? "1 Full Bar = 100%  ⇒  3 × 25% = 75% ✓" : "4/4 = 1 FULL BAR   |   Bottom Can NEVER Be 0!"}
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 • READ BOTTOM FIRST, THEN TOP</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>Bottom = Total Equal Slices</div>
          <div style={{ fontSize: 15.5, fontWeight: 800, color: C.sub, marginTop: 4 }}>Cut 1 whole bar into 4 equal slices; pick 3 slices = 3/4!</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: showPctLink ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${showPctLink ? C.emerald : C.border}`, opacity: showPctLink ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • WHY FRACTIONS TURN INTO %</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1/D = 100% ÷ D  •  N/D = N × (1/D)</div>
          {showPctLink && <div style={{ fontSize: 15.5, fontWeight: 800, color: "#065F46", marginTop: 4 }}>No mugging up — cut 100% into D pieces cleanly!</div>}
        </div>
      </div>
    </div>
  );
};

export const FractionHalvingVisualDiagram: React.FC<{ stage: 0 | 1 | 2 }> = ({ stage }) => {
  const bars = [
    { label: "1/2", sub: "Cut in 2", pct: "50%", count: 2, col: C.teal, soft: C.tealSoft, show: true },
    { label: "1/4", sub: "Cut ½ again", pct: "25%", count: 4, col: C.sky, soft: C.skySoft, show: true },
    { label: "1/8", sub: "Cut ¼ again", pct: "12.5%", count: 8, col: C.gold, soft: C.goldSoft, show: stage >= 1 },
    { label: "1/16", sub: "Cut ⅛ again", pct: "6.25%", count: 16, col: C.purple, soft: C.purpleSoft, show: stage >= 1 },
  ];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            FAMILY 1 • HALVING SLICER (100% ÷ 2 ÷ 2 ÷ 2)
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>Cut Half Each Time!</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {bars.map((b, r) => {
            const y = 12 + r * 62;
            const totalW = 316;
            const stepW = totalW / b.count;
            return (
              <g key={b.label} opacity={b.show ? 1 : 0.25}>
                <rect x="16" y={y} width="96" height="48" rx="11" fill={b.soft} stroke={b.col} strokeWidth="2.5" />
                <text x="64" y={y + 23} textAnchor="middle" fill={b.col} fontSize="18" fontWeight="900">{b.label}</text>
                <text x="64" y={y + 40} textAnchor="middle" fill={C.ink} fontSize="13.5" fontWeight="900">{b.pct}</text>

                <rect x="128" y={y} width={totalW} height="48" rx="10" fill="#F8FAFC" stroke={C.ink} strokeWidth="2" />
                {Array.from({ length: b.count }).map((_, i) => (
                  <g key={i}>
                    <rect
                      x={128 + i * stepW}
                      y={y}
                      width={stepW}
                      height="48"
                      fill={i === 0 ? b.col : "transparent"}
                      stroke={C.ink}
                      strokeWidth="1.5"
                    />
                    {i === 0 && b.count <= 8 && (
                      <text x={128 + stepW / 2} y={y + 30} textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="900">
                        {b.pct}
                      </text>
                    )}
                  </g>
                ))}
                <text x="500" y={y + 29} textAnchor="middle" fill={b.col} fontSize="12.5" fontWeight="900">{b.sub}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 11 }}>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>HALVES &amp; QUARTERS</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1/2 = 50%  •  1/4 = 25%  •  3/4 = 75%</div>
        </div>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: stage >= 1 ? C.goldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.gold : C.border}`, opacity: stage >= 1 ? 1 : 0.4 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>EIGHTHS &amp; SIXTEENTHS</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1/8 = 12.5%   •   1/16 = 6.25%</div>
        </div>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: stage >= 2 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 2 ? C.emerald : C.border}`, opacity: stage >= 2 ? 1 : 0.4 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>COUNT 12.5% SLICES FOR EXAM GOLD</div>
          <div style={{ fontFamily: MONO, fontSize: 19.5, fontWeight: 900, color: "#065F46", marginTop: 4 }}>3/8 = 37.5%  •  5/8 = 62.5%  •  7/8 = 87.5% ✓</div>
        </div>
      </div>
    </div>
  );
};

export const FractionThirdsMirrorDiagram: React.FC<{ stage: 0 | 1 | 2 }> = ({ stage }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            FAMILY 2 • THIRDS TREE &amp; 9 ⇄ 11 MIRROR
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>100 ÷ 3 = 33⅓%</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {/* Row 1: 1/3 & 2/3 */}
          <rect x="20" y="14" width="248" height="62" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="144" y="39" textAnchor="middle" fill={C.purple} fontSize="13.5" fontWeight="900">1 PIECE OF 3 = 33.33%</text>
          <text x="144" y="65" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">1/3 = 33.33%</text>

          <rect x="292" y="14" width="248" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="416" y="39" textAnchor="middle" fill={C.teal} fontSize="13.5" fontWeight="900">2 PIECES OF 3</text>
          <text x="416" y="65" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">2/3 = 66.67% ✓</text>

          {/* Row 2: Halving 1/3 -> 1/6 -> 1/12 */}
          <g opacity={stage >= 1 ? 1 : 0.28}>
            <rect x="20" y="96" width="162" height="62" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="101" y="121" textAnchor="middle" fill={C.sky} fontSize="13" fontWeight="900">HALF OF 1/3</text>
            <text x="101" y="147" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">1/6 = 16.67%</text>

            <rect x="199" y="96" width="162" height="62" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="280" y="121" textAnchor="middle" fill={C.emerald} fontSize="13" fontWeight="900">100% − 16.67%</text>
            <text x="280" y="147" textAnchor="middle" fill="#065F46" fontSize="18" fontWeight="900">5/6 = 83.33%</text>

            <rect x="378" y="96" width="162" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="459" y="121" textAnchor="middle" fill={C.gold} fontSize="13" fontWeight="900">HALF OF 1/6</text>
            <text x="459" y="147" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">1/12 = 8.33%</text>
          </g>

          {/* Row 3: 9 <-> 11 Swap Mirror */}
          <g opacity={stage >= 2 ? 1 : 0.28}>
            <rect x="20" y="180" width="224" height="68" rx="15" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
            <text x="132" y="206" textAnchor="middle" fill={C.coral} fontSize="13.5" fontWeight="900">DIVIDE BY 9 → 11s</text>
            <text x="132" y="234" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">1/9 = 11.11%</text>

            <text x="280" y="224" textAnchor="middle" fill={C.purple} fontSize="30" fontWeight="900">⇄</text>

            <rect x="316" y="180" width="224" height="68" rx="15" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="428" y="206" textAnchor="middle" fill={C.purple} fontSize="13.5" fontWeight="900">DIVIDE BY 11 → 09s</text>
            <text x="428" y="234" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">1/11 = 9.09%</text>
          </g>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 11 }}>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 • CUT 100% BY 3</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1/3 = 33.33%  •  2/3 = 66.67%</div>
        </div>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: stage >= 1 ? C.skySoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.sky : C.border}`, opacity: stage >= 1 ? 1 : 0.4 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>STEP 2 • HALF CHAIN (1/6 &amp; 1/12)</div>
          <div style={{ fontFamily: MONO, fontSize: 19.5, fontWeight: 900, color: C.ink, marginTop: 4 }}>1/6 = 16.67%  |  5/6 = 83.33%  |  1/12 = 8.33%</div>
        </div>
        <div style={{ padding: "12px 18px", borderRadius: 16, background: stage >= 2 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 2 ? C.emerald : C.border}`, opacity: stage >= 2 ? 1 : 0.4 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 3 • MULTIPLES OF 9 &amp; 11 MIRROR</div>
          <div style={{ fontFamily: MONO, fontSize: 19.5, fontWeight: 900, color: "#065F46", marginTop: 4 }}>2/9 = 22.22%   |   2/11 = 18.18% ✓</div>
        </div>
      </div>
    </div>
  );
};

export const FractionFifthsSeventhsDiagram: React.FC<{
  mode: "fifths" | "primes" | "sevenths";
  stage: 0 | 1;
}> = ({ mode, stage }) => {
  if (mode === "fifths") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.sky}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.sky, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              FAMILY 3A • FIFTHS (20% EACH) &amp; OVER-100% SLICE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>100 ÷ 5 = 20%</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            {[1, 2, 3, 4].map((n, idx) => {
              const x = 20 + idx * 132;
              return (
                <g key={n}>
                  <rect x={x} y="16" width="122" height="62" rx="13" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
                  <text x={x + 61} y="42" textAnchor="middle" fill={C.sky} fontSize="15" fontWeight="900">{n}/5</text>
                  <text x={x + 61} y="67" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{n * 20}%</text>
                </g>
              );
            })}

            <rect x="20" y="96" width="166" height="58" rx="13" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="103" y="132" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">1/10 = 10%</text>

            <rect x="197" y="96" width="166" height="58" rx="13" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="280" y="132" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">1/15 = 6.67%</text>

            <rect x="374" y="96" width="166" height="58" rx="13" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="457" y="132" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">1/20 = 5%</text>

            {/* Over-100% Visual: 5/4 = 1 Whole + 1/4 */}
            <g opacity={stage >= 1 ? 1 : 0.3}>
              <rect x="20" y="176" width="520" height="70" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="203" textAnchor="middle" fill={C.emerald} fontSize="13.5" fontWeight="900">IMPROPER / OVER-100% FRACTION MEANING</text>
              <text x="280" y="232" textAnchor="middle" fill="#065F46" fontSize="20" fontWeight="900">5/4 = 4/4 (100%) + 1/4 (25%) = 125% ✓</text>
            </g>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>FRIENDLY 5s, 10s &amp; 20s</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1/5 = 20%  •  1/10 = 10%  •  1/20 = 5%</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.emerald : C.border}`, opacity: stage >= 1 ? 1 : 0.4 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>WHEN TOP &gt; BOTTOM (IMPROPER)</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>5/4 means 1 Whole Bar + 1/4 Extra = 125% ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "primes") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              FAMILY 3B • DERIVING 1/13 TO 1/19 (ZERO CRAMMING)
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>Cut Earlier Halves!</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="16" width="250" height="72" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="145" y="44" textAnchor="middle" fill={C.teal} fontSize="13.5" fontWeight="900">HALF OF 1/7 (14.28%)</text>
            <text x="145" y="72" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">1/14 = 7.14% ✓</text>

            <rect x="290" y="16" width="250" height="72" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="415" y="44" textAnchor="middle" fill={C.purple} fontSize="13.5" fontWeight="900">HALF OF 1/9 (11.11%)</text>
            <text x="415" y="72" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">1/18 = 5.55% ✓</text>

            <g opacity={stage >= 1 ? 1 : 0.35}>
              <rect x="20" y="110" width="166" height="70" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
              <text x="103" y="138" textAnchor="middle" fill={C.gold} fontSize="13" fontWeight="900">100 ÷ 13 ≈ 7.7</text>
              <text x="103" y="166" textAnchor="middle" fill={C.ink} fontSize="19" fontWeight="900">1/13 = 7.69%</text>

              <rect x="197" y="110" width="166" height="70" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
              <text x="280" y="138" textAnchor="middle" fill={C.sky} fontSize="13" fontWeight="900">100 ÷ 17 ≈ 5.9</text>
              <text x="280" y="166" textAnchor="middle" fill={C.ink} fontSize="19" fontWeight="900">1/17 = 5.88%</text>

              <rect x="374" y="110" width="166" height="70" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="457" y="138" textAnchor="middle" fill={C.emerald} fontSize="13" fontWeight="900">100 ÷ 19 ≈ 5.3</text>
              <text x="457" y="166" textAnchor="middle" fill={C.ink} fontSize="19" fontWeight="900">1/19 = 5.26%</text>
            </g>

            <rect x="20" y="198" width="520" height="48" rx="13" fill="#F8FAFC" stroke={C.ink} strokeWidth="2" />
            <text x="280" y="229" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">Step Down Pattern: 5.88% → 5.55% → 5.26% ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>DON'T MEMORIZE EVEN DENOMINATORS!</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1/14 = Half of 1/7  •  1/18 = Half of 1/9</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.goldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.gold : C.border}`, opacity: stage >= 1 ? 1 : 0.4 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>ONLY 3 PRIMES LEFT TO REMEMBER</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1/13 = 7.69%  •  1/17 = 5.88%  •  1/19 = 5.26%</div>
          </div>
        </div>
      </div>
    );
  }

  // sevenths
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            FAMILY 4 • MAGIC SEVENTHS (TABLE OF 14!)
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>1/7 = 14.2857%</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {[
            { f: "1/7", base: "14 × 1 = 14", pct: "14.29%", y: 16, col: C.teal, soft: C.tealSoft, show: true },
            { f: "2/7", base: "14 × 2 = 28", pct: "28.57%", y: 88, col: C.teal, soft: C.tealSoft, show: true },
            { f: "3/7", base: "14 × 3 = 42", pct: "42.86%", y: 160, col: C.teal, soft: C.tealSoft, show: true },
            { f: "4/7", base: "56 + 1.14 →", pct: "57.14%", y: 16, col: C.emerald, soft: C.emeraldSoft, show: stage >= 1 },
            { f: "5/7", base: "70 + 1.43 →", pct: "71.43%", y: 88, col: C.emerald, soft: C.emeraldSoft, show: stage >= 1 },
            { f: "6/7", base: "84 + 1.71 →", pct: "85.71%", y: 160, col: C.emerald, soft: C.emeraldSoft, show: stage >= 1 },
          ].map((item, idx) => {
            const x = idx < 3 ? 20 : 292;
            return (
              <g key={item.f} opacity={item.show ? 1 : 0.25}>
                <rect x={x} y={item.y} width="248" height="58" rx="13" fill={item.soft} stroke={item.col} strokeWidth="2.5" />
                <text x={x + 42} y={item.y + 37} textAnchor="middle" fill={item.col} fontSize="20" fontWeight="900">{item.f}</text>
                <text x={x + 126} y={item.y + 35} textAnchor="middle" fill={C.muted} fontSize="13.5" fontWeight="800">{item.base}</text>
                <text x={x + 206} y={item.y + 37} textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">{item.pct}</text>
              </g>
            );
          })}

          <rect x="20" y="228" width="520" height="32" rx="9" fill="#F8FAFC" stroke={C.border} strokeWidth="1.5" />
          <text x="280" y="249" textAnchor="middle" fill={C.ink} fontSize="12.5" fontWeight="900">
            Notice: Just multiply 14 × top digit (+1 extra for 4/7, 5/7, 6/7)!
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>14-TABLE RULE FOR 1/7 TO 3/7</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>14.29%  •  28.57%  •  42.86%</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.emerald : C.border}`, opacity: stage >= 1 ? 1 : 0.4 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>WHY +1 EXTRA ON 4/7, 5/7, 6/7?</div>
          <div style={{ fontFamily: MONO, fontSize: 19.5, fontWeight: 900, color: "#065F46", marginTop: 4 }}>4×0.285 = +1.14 ⇒ 56+1 = 57.14% ✓</div>
        </div>
      </div>
    </div>
  );
};

export const FractionOfNumberAndCompareDiagram: React.FC<{
  mode: "of_38" | "of_512" | "cmp_same_base" | "cmp_short";
  solved: boolean;
}> = ({ mode, solved }) => {
  if (mode === "of_38" || mode === "of_512") {
    const isEight = mode === "of_38";
    const total = isEight ? 640 : 960;
    const denom = isEight ? 8 : 12;
    const num = isEight ? 3 : 5;
    const perBox = 80;
    const ans = num * perBox;

    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              FRACTION OF A NUMBER • BOX SPLITTER PICTURE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
              {num}/{denom} of {total} {solved ? `= ${ans} ✓` : "= ?"}
            </span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="14" width="520" height="46" rx="12" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="280" y="44" textAnchor="middle" fill={C.ink} fontSize="19" fontWeight="900">
              Total Cake = {total}  ⇒  Cut into {denom} Equal Boxes!
            </text>

            {/* Equal Value Boxes */}
            {Array.from({ length: denom }).map((_, i) => {
              const stepW = 520 / denom;
              const x = 20 + i * stepW;
              const picked = i < num;
              return (
                <g key={i}>
                  <rect
                    x={x + 1.5}
                    y="78"
                    width={stepW - 3}
                    height="78"
                    rx="9"
                    fill={picked ? C.emerald : "#F8FAFC"}
                    stroke={picked ? C.emerald : C.ink}
                    strokeWidth="2"
                  />
                  <text x={x + stepW / 2} y="124" textAnchor="middle" fill={picked ? "#FFFFFF" : C.ink} fontSize={isEight ? "19" : "15"} fontWeight="900">
                    {perBox}
                  </text>
                </g>
              );
            })}

            <rect x="20" y="178" width="520" height="66" rx="15" fill={solved ? C.emeraldSoft : C.goldSoft} stroke={solved ? C.emerald : C.gold} strokeWidth="3" />
            <text x="280" y="219" textAnchor="middle" fill={solved ? C.emerald : C.ink} fontSize="20" fontWeight="900">
              {solved
                ? `Pick ${num} Green Boxes: ${num} × ${perBox} = ${ans} ✓`
                : `Step 1: Divide by Bottom → ${total} ÷ ${denom} = ${perBox} per box`}
            </text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>GOLDEN RULE • DIVIDE BY BOTTOM FIRST!</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              1 Box = {total} ÷ {denom} = {perBox}
            </div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>THEN MULTIPLY BY TOP ({num} BOXES)</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>
              {perBox} × {num} = {ans} ✓
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "cmp_same_base") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.emerald, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              WHY CROSS-MULTIPLY WORKS • COMMON 63-SLICE CAKE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>5/9 vs 4/7</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <defs>
              <marker id="cmpGoldUp" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill={C.gold} />
              </marker>
              <marker id="cmpEmUp" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill={C.emerald} />
              </marker>
            </defs>

            <rect x="44" y="16" width="210" height="58" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="149" y="42" textAnchor="middle" fill={C.gold} fontSize="13.5" fontWeight="900">5/9 = 35 / 63</text>
            <text x="149" y="66" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">5 × 7 = 35</text>

            <rect x="306" y="16" width="210" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="411" y="42" textAnchor="middle" fill={C.emerald} fontSize="13.5" fontWeight="900">4/7 = 36 / 63</text>
            <text x="411" y="66" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="900">4 × 9 = 36 ✓</text>

            <line x1="382" y1="186" x2="178" y2="82" stroke={C.gold} strokeWidth="4.5" markerEnd="url(#cmpGoldUp)" />
            <line x1="178" y1="186" x2="382" y2="82" stroke={C.emerald} strokeWidth="5" markerEnd="url(#cmpEmUp)" />

            <rect x="86" y="186" width="126" height="62" rx="14" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
            <text x="149" y="226" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">5 / 9</text>

            <rect x="348" y="186" width="126" height="62" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="411" y="226" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">4 / 7 ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>SAME-SLICE REASON (BOTH OUT OF 63)</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>5/9 = 35/63   |   4/7 = 36/63</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>BOTTOM → UP ARROW WINNER</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>36 &gt; 35  ⇒  4/7 IS BIGGER ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // cmp_short
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            1-SLICE MISSING SHORTCUT • 7/8 VS 5/6
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>Smaller Missing = Bigger!</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="20" width="520" height="66" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="120" y="61" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">7/8 Cake</text>
          <text x="365" y="60" textAnchor="middle" fill={C.emerald} fontSize="17.5" fontWeight="900">Only 1/8 (12.5%) Missing ✓</text>

          <rect x="20" y="106" width="520" height="66" rx="14" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
          <text x="120" y="147" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">5/6 Cake</text>
          <text x="365" y="146" textAnchor="middle" fill={C.coral} fontSize="17.5" fontWeight="900">1/6 (16.67%) Missing!</text>

          <rect x="20" y="190" width="520" height="58" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="280" y="227" textAnchor="middle" fill={C.purple} fontSize="21" fontWeight="900">12.5% Missing &lt; 16.67% ⇒ 7/8 &gt; 5/6 ✓</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>ONE-SLICE-SHORT TRICK</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Gap from 1 Full Cake: 1/8 vs 1/6</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>BIGGER BOTTOM = TINY MISSING BITE</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Less eaten ⇒ More left ⇒ 7/8 Wins ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * M. Zero-to-Top Visual Cube Roots Suite (S17_VedicCubeRoot Unhurried)
 * -------------------------------------------------------------------------- */
export const CubeRootMeaningAndCurtainDiagram: React.FC<{ stage: 0 | 1 }> = ({ stage }) => {
  if (stage === 0) {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              ZERO LEVEL • WHAT IS A CUBE ROOT? (∛)
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>3 × 3 × 3 = 27</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="16" width="520" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="280" y="42" textAnchor="middle" fill={C.teal} fontSize="13" fontWeight="900">FORWARD • BUILD A CUBE (MULTIPLY 3 TIMES)</text>
            <text x="280" y="67" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">3 × 3 × 3 = 3³ = 27   |   2³ = 8</text>

            <rect x="20" y="96" width="520" height="64" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="280" y="122" textAnchor="middle" fill={C.purple} fontSize="13" fontWeight="900">REVERSE • FIND CUBE ROOT (WHAT TIMES ITSELF 3× = 27?)</text>
            <text x="280" y="148" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">( ? ) × ( ? ) × ( ? ) = 27   ⇒   ∛27 = ?</text>

            <rect x="20" y="182" width="520" height="64" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="280" y="222" textAnchor="middle" fill="#065F46" fontSize="21" fontWeight="900">∛27 = 3 ✓   |   ∛8 = 2 ✓   |   ∛64 = 4 ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>SQUARE ROOT (√) VS CUBE ROOT (∛)</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>√9 = 3 (2 copies)  |  ∛27 = 3 (3 copies)</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>MEANING OF TINY "3" ON ROOF</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Cube Root asks: Which edge made this volume? ✓</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            WHY COVER LAST 3 DIGITS? (POWER OF 10³)
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>10³ = 1,000 (3 Zeros)</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="16" width="520" height="64" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="280" y="42" textAnchor="middle" fill={C.sky} fontSize="13.5" fontWeight="900">SQUARE ROOT RULE • 10² = 100 (2 ZEROS)</text>
          <text x="280" y="67" textAnchor="middle" fill={C.ink} fontSize="19.5" fontWeight="900">√ Cover Last 2 Digits  (e.g. 20² = 400)</text>

          <rect x="20" y="98" width="520" height="66" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="280" y="125" textAnchor="middle" fill={C.purple} fontSize="13.5" fontWeight="900">CUBE ROOT RULE • 10³ = 1,000 (3 ZEROS!)</text>
          <text x="280" y="151" textAnchor="middle" fill={C.ink} fontSize="19.5" fontWeight="900">∛ Cover Last 3 Digits  (e.g. 20³ = 8,000)</text>

          <rect x="20" y="182" width="520" height="64" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="280" y="221" textAnchor="middle" fill="#065F46" fontSize="18.5" fontWeight="900">Left Group = Tens Digit  |  Last Digit = Units ✓</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>ZERO GUESSING ON CURTAIN WIDTH</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>2-power cuts 2 digits • 3-power cuts 3!</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>THOUSANDS STAY CLEAN ON LEFT</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>20³ = 8,000 → Left 8 tells us 20s ✓</div>
        </div>
      </div>
    </div>
  );
};

export const CubeRootUnitProofAndRulerDiagram: React.FC<{
  mode: "proof" | "ruler";
  stage: 0 | 1;
}> = ({ mode, stage }) => {
  if (mode === "proof") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              WHY ONLY 2 ⇄ 8 &amp; 3 ⇄ 7 SWAP (1³ TO 10³ PROOF)
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>100% Unique Match!</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="14" width="248" height="78" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="144" y="41" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">SWAP PAIR 1 • 2 ⇄ 8</text>
            <text x="144" y="65" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">2³ = 8   |   8³ = 51[2]</text>
            <text x="144" y="84" textAnchor="middle" fill={C.purple} fontSize="12.5" fontWeight="900">Ends in 8 ↔ Ends in 2!</text>

            <rect x="292" y="14" width="248" height="78" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="416" y="41" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">SWAP PAIR 2 • 3 ⇄ 7</text>
            <text x="416" y="65" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">3³ = 2[7] | 7³ = 34[3]</text>
            <text x="416" y="84" textAnchor="middle" fill={C.gold} fontSize="12.5" fontWeight="900">Ends in 7 ↔ Ends in 3!</text>

            <g opacity={stage >= 1 ? 1 : 0.3}>
              <rect x="20" y="108" width="520" height="72" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
              <text x="280" y="135" textAnchor="middle" fill={C.teal} fontSize="13" fontWeight="900">ALL OTHER 6 DIGITS STAY IDENTICAL (COPY THE SAME DIGIT!)</text>
              <text x="280" y="164" textAnchor="middle" fill={C.ink} fontSize="15.5" fontWeight="900">1→1 • 4→4 • 5→5 • 6→6 • 9→9 • 0→0 (Always Same!)</text>
            </g>

            <rect x="20" y="196" width="520" height="52" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="280" y="228" textAnchor="middle" fill="#065F46" fontSize="15.5" fontWeight="900">
              ZERO Ambiguity! Cube Roots Are Easier Than √ Roots ✓
            </text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>ONLY 2 PAIRS SWAP IN CUBES</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>2 ⇄ 8   and   3 ⇄ 7 (Notice 2+8=10, 3+7=10!)</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.emerald : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>WHY NO MIDPOINT COMPARISON NEEDED</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Every end digit maps to 1 exact number ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // anchor ruler 1^3..10^3
  const anchors = [
    ["1³", "1"], ["2³", "8"], ["3³", "27"], ["4³", "64"], ["5³", "125"],
    ["6³", "216"], ["7³", "343"], ["8³", "512"], ["9³", "729"], ["10³", "1,000"],
  ];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            LEFT BRACKET ANCHOR RULER • 1³ TO 10³
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>Pick SMALLER Cube!</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {anchors.map(([pw, val], idx) => {
            const row = Math.floor(idx / 5);
            const col = idx % 5;
            const x = 18 + col * 106;
            const y = 16 + row * 78;
            return (
              <g key={pw}>
                <rect x={x} y={y} width="96" height="64" rx="12" fill={row === 0 ? C.tealSoft : C.skySoft} stroke={row === 0 ? C.teal : C.sky} strokeWidth="2.5" />
                <text x={x + 48} y={y + 24} textAnchor="middle" fill={row === 0 ? C.teal : C.sky} fontSize="14" fontWeight="900">{pw}</text>
                <text x={x + 48} y={y + 50} textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{val}</text>
              </g>
            );
          })}

          <rect x="18" y="182" width="524" height="66" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="280" y="210" textAnchor="middle" fill={C.emerald} fontSize="13.5" fontWeight="900">GOLDEN TENS-DIGIT RULE FOR LEFT GROUP</text>
          <text x="280" y="236" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="900">
            Left = 50 (27 &lt; 50 &lt; 64) ⇒ Pick Smaller 3 ✓
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>ONLY 1³ TO 10³ HANDLES ALL CUBES TO 1,000,000!</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Find two cubes surrounding the left part!</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>NEVER ROUND UP THE LEFT BRACKET</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Even 63 (under 64) still takes smaller 3 ✓</div>
        </div>
      </div>
    </div>
  );
};

export const CubeRootStepSplitterDiagram: React.FC<{
  example: "6859" | "5832" | "50653" | "175616";
  solved: boolean;
}> = ({ example, solved }) => {
  const cfg = {
    "6859": { full: "6,859", left: "6", right: "85[9]", bracket: "1³(1) .. 2³(8) → 1", tens: "1", unitIn: "9", swap: "9 → 9 SAME!", unitOut: "9", ans: "19" },
    "5832": { full: "5,832", left: "5", right: "83[2]", bracket: "1³(1) .. 2³(8) → 1", tens: "1", unitIn: "2", swap: "2 ⇄ 8 SWAP!", unitOut: "8", ans: "18" },
    "50653": { full: "50,653", left: "50", right: "65[3]", bracket: "3³(27)..4³(64) → 3", tens: "3", unitIn: "3", swap: "3 ⇄ 7 SWAP!", unitOut: "7", ans: "37" },
    "175616": { full: "175,616", left: "175", right: "61[6]", bracket: "5³(125)..6³(216)→5", tens: "5", unitIn: "6", swap: "6 → 6 SAME!", unitOut: "6", ans: "56" },
  }[example];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            3-DIGIT CURTAIN SPLITTER • {cfg.full}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>∛{cfg.full} {solved ? `= ${cfg.ans} ✓` : "= ?"}</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="86" y="14" width="144" height="64" rx="15" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="158" y="56" textAnchor="middle" fill={C.ink} fontSize="32" fontWeight="900">{cfg.left}</text>

          <line x1="268" y1="10" x2="268" y2="168" stroke={C.purple} strokeWidth="3.5" strokeDasharray="8 6" />

          <rect x="306" y="14" width="166" height="64" rx="15" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="389" y="56" textAnchor="middle" fill={C.ink} fontSize="32" fontWeight="900">{cfg.right}</text>

          <line x1="158" y1="78" x2="158" y2="168" stroke={C.teal} strokeWidth="4.5" />
          <rect x="44" y="100" width="228" height="36" rx="10" fill={C.teal} />
          <text x="158" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">{cfg.bracket}</text>

          {solved && (
            <g>
              <line x1="389" y1="78" x2="389" y2="168" stroke={C.purple} strokeWidth="4.5" />
              <rect x="298" y="100" width="182" height="36" rx="10" fill={C.purple} />
              <text x="389" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="900">{cfg.swap}</text>
            </g>
          )}

          <line x1="65" y1="174" x2="495" y2="174" stroke={C.ink} strokeWidth="3" />
          <rect x="110" y="188" width="96" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
          <text x="158" y="228" textAnchor="middle" fill={C.emerald} fontSize="32" fontWeight="900">{cfg.tens}</text>

          {solved && (
            <g>
              <rect x="341" y="188" width="96" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="389" y="228" textAnchor="middle" fill={C.emerald} fontSize="32" fontWeight="900">{cfg.unitOut}</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>STEP 1 • LEFT GROUP TENS DIGIT</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            Cover 3 digits → {cfg.left} selects {cfg.tens}
          </div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • SWAP MIRROR UNITS DIGIT</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>
            End {cfg.unitIn} → {cfg.unitOut}   ⇒   ∛{cfg.full} = {cfg.ans} ✓
          </div>
        </div>
      </div>
    </div>
  );
};

export const CubeRootDecimalTrapDiagram: React.FC<{ stage: 0 | 1 }> = ({ stage }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.sky}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.sky, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            DECIMAL CUBE ROOTS &amp; TRAPS • PLACES ÷ 3!
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>3 Decimals → 1 Decimal!</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="14" width="520" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="280" y="40" textAnchor="middle" fill={C.teal} fontSize="13.5" fontWeight="900">∛0.008  (3 DECIMAL PLACES ÷ 3 = 1 DECIMAL PLACE!)</text>
          <text x="280" y="65" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">∛8 = 2  ⇒  ∛0.008 = 0.2 ✓</text>

          <rect x="20" y="94" width="520" height="62" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="280" y="120" textAnchor="middle" fill={C.sky} fontSize="13.5" fontWeight="900">∛0.000512  (6 DECIMAL PLACES ÷ 3 = 2 DECIMAL PLACES!)</text>
          <text x="280" y="145" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">∛512 = 8  ⇒  ∛0.000512 = 0.08 ✓</text>

          <g opacity={stage >= 1 ? 1 : 0.3}>
            <rect x="20" y="176" width="520" height="72" rx="15" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
            <text x="280" y="204" textAnchor="middle" fill={C.coral} fontSize="14" fontWeight="900">BEGINNER DECIMAL TRAP WATCH!</text>
            <text x="280" y="232" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">∛0.08 ≠ 0.2 ✗ (0.2³ = 0.008 — needs 3 places!)</text>
          </g>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>COUNT DECIMAL PLACES &amp; DIVIDE BY 3</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>3→1 place  •  6→2 places  •  9→3 places ✓</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.coralSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.coral : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>EXAM TRAP ALERT</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 4 }}>Always check 0.2 × 0.2 × 0.2 = 0.008!</div>
        </div>
      </div>
    </div>
  );
};
