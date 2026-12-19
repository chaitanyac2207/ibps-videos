import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, MONO } from "./theme";
import { CL } from "./ui";

/* --------------------------------------------------------------------------
 * 1. NumberLineJumpDiagram — Visual left-to-right addition OR overshoot-sub
 * -------------------------------------------------------------------------- */
export type JumpHop = {
  fromLabel: string;
  toLabel: string;
  deltaLabel: string;
  x1: number;
  x2: number;
  backward?: boolean;
  revealed: boolean;
  active?: boolean;
  color?: string;
};

export const NumberLineJumpDiagram: React.FC<{
  title: string;
  hops: JumpHop[];
  startFrame?: number;
}> = ({ title, hops }) => {
  const f = useCurrentFrame();
  const visibleHops = hops.filter((h) => h.revealed);

  return (
    <div style={{ width: "100%", background: "#FFFFFF", border: `2px solid ${C.border}`, borderRadius: 22, padding: "18px 24px", boxShadow: "0 10px 26px rgba(15,23,42,0.06)" }}>
      <div style={{ fontSize: 16, fontWeight: 900, color: C.muted, letterSpacing: 1.1, textTransform: "uppercase", marginBottom: 6 }}>
        {title}
      </div>
      <svg viewBox="0 0 1160 240" width="100%" height={230} style={{ display: "block", fontFamily: FONT }}>
        <defs>
          <marker id="arrowTeal" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill={C.teal} />
          </marker>
          <marker id="arrowCoral" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill={C.coral} />
          </marker>
          <marker id="arrowEmerald" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill={C.emerald} />
          </marker>
          <marker id="arrowPurple" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill={C.purple} />
          </marker>
        </defs>

        {/* Main Horizontal Number Track */}
        <line x1="60" y1="168" x2="1100" y2="168" stroke={C.border} strokeWidth="5" strokeLinecap="round" />

        {/* Origin dot */}
        {visibleHops.length > 0 && (
          <g>
            <circle cx={visibleHops[0].x1} cy={168} r="9" fill={C.ink} />
            <text x={visibleHops[0].x1} y={208} textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900" fontFamily={MONO}>
              {visibleHops[0].fromLabel}
            </text>
          </g>
        )}

        {/* Parabolic Jump Arcs */}
        {visibleHops.map((h, i) => {
          const midX = (h.x1 + h.x2) / 2;
          const arcY = h.backward ? 105 : 42 + (i % 2) * 14;
          const col = h.color ?? (h.backward ? C.emerald : h.active ? C.gold : C.teal);
          const marker = h.backward ? "url(#arrowEmerald)" : col === C.purple ? "url(#arrowPurple)" : "url(#arrowTeal)";
          const pulse = h.active ? 1 + 0.04 * Math.sin(f * 0.25) : 1;
          const pathD = `M ${h.x1} 158 Q ${midX} ${arcY} ${h.x2} 156`;

          return (
            <g key={i}>
              <path d={pathD} fill="none" stroke={col} strokeWidth={h.active ? 5 : 3.5} strokeDasharray={h.backward ? "7 5" : undefined} markerEnd={marker} />
              <g transform={`translate(${midX}, ${(158 + arcY) / 2 - 14}) scale(${pulse})`}>
                <rect x="-56" y="-17" width="112" height="32" rx="10" fill={h.backward ? C.emeraldSoft : h.active ? C.goldSoft : C.tealSoft} stroke={col} strokeWidth="2" />
                <text x="0" y="5" textAnchor="middle" fill={C.ink} fontSize="17" fontWeight="900" fontFamily={MONO}>
                  {h.deltaLabel}
                </text>
              </g>
              <circle cx={h.x2} cy={168} r={h.active ? 10 : 8} fill={col} />
              <text x={h.x2} y={h.backward ? 226 : 208} textAnchor="middle" fill={h.active || i === visibleHops.length - 1 ? C.emerald : C.ink} fontSize="20" fontWeight="900" fontFamily={MONO}>
                {h.toLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 2. NikhilamComplementDiagram — Vedic "All from 9, Last from 10"
 * -------------------------------------------------------------------------- */
export const NikhilamComplementDiagram: React.FC<{
  topNumLabel: string;
  digits: string[];
  revealedCols: number; // 0..digits.length
  activeCol?: number;
}> = ({ topNumLabel, digits, revealedCols, activeCol = -1 }) => {
  return (
    <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "22px 28px", boxShadow: "0 14px 36px rgba(124,58,237,0.14)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, letterSpacing: 1.2, padding: "5px 14px", borderRadius: 10 }}>
          VEDIC SUTRA • NIKHILAM NAVATASHCARAMAM DASHATAH
        </span>
        <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>
          {topNumLabel} − {digits.join("")} = ?
        </span>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 22 }}>
        {digits.map((d, idx) => {
          const isLast = idx === digits.length - 1;
          const baseDigit = isLast ? 10 : 9;
          const ans = baseDigit - Number(d);
          const shown = idx < revealedCols;
          const isActive = idx === activeCol;

          return (
            <div
              key={idx}
              style={{
                width: 148,
                borderRadius: 18,
                padding: "14px 12px",
                background: isActive ? C.goldSoft : shown ? "#F0FDF4" : "#F8FAFC",
                border: `2.5px solid ${isActive ? C.gold : shown ? C.emerald : C.border}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 900,
                  padding: "3px 10px",
                  borderRadius: 8,
                  background: isLast ? C.coralSoft : C.purpleSoft,
                  color: isLast ? C.coral : C.purple,
                }}
              >
                {isLast ? "LAST FROM 10" : "FROM 9"}
              </span>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: isLast ? C.coral : C.purple }}>
                {baseDigit}
              </div>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.sub }}>− {d}</div>
              <div style={{ width: "80%", height: 2, background: C.border }} />
              <div
                style={{
                  width: 58,
                  height: 54,
                  borderRadius: 14,
                  background: shown ? C.emerald : "#FFFFFF",
                  color: shown ? "#FFFFFF" : C.muted,
                  border: `2px solid ${shown ? C.emerald : C.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: MONO,
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                {shown ? ans : "?"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 3. VedicUrdhva2x2Diagram — Animated Vertical & Criss-Cross Arrow Visualizer
 * -------------------------------------------------------------------------- */
export const VedicUrdhva2x2Diagram: React.FC<{
  a: number;
  b: number;
  c: number;
  d: number;
  stage: 0 | 1 | 2 | 3; // 0=setup, 1=units, 2=cross, 3=tens+done
  showProofBoxes?: boolean;
}> = ({ a, b, c, d, stage, showProofBoxes = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prodUnits = b * d;
  const uDigit = prodUnits % 10;
  const c1 = Math.floor(prodUnits / 10);

  const crossSum = a * d + b * c;
  const crossWithCarry = crossSum + c1;
  const tDigit = crossWithCarry % 10;
  const c2 = Math.floor(crossWithCarry / 10);

  const tensSum = a * c + c2;
  const finalAns = (a * 10 + b) * (c * 10 + d);

  const pulse = stage > 0 ? 1 + 0.05 * Math.sin(f * 0.25) : 1;
  const enter = spring({ frame: f, fps, config: { damping: 16, stiffness: 120 } });

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      {/* Left Interactive Arrow Canvas */}
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px", boxShadow: "0 14px 36px rgba(124,58,237,0.13)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, letterSpacing: 1.2, padding: "5px 12px", borderRadius: 10 }}>
            URDHVA-TIRYAGBHYAM • 3 VISUAL BEATS
          </span>
          <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
            {a}{b} × {c}{d} {stage === 3 ? `= ${finalAns} ✓` : ""}
          </span>
        </div>

        <svg viewBox="0 0 560 324" width="100%" height={305} style={{ display: "block", fontFamily: MONO }}>
          {/* Top Row Digits */}
          <g transform={`translate(0, 0) scale(${interpolate(enter, [0, 1], [0.96, 1], CL)})`}>
            <rect x="130" y="24" width="84" height="72" rx="16" fill={stage >= 2 ? C.tealSoft : "#F8FAFC"} stroke={stage >= 2 ? C.teal : C.border} strokeWidth="2.5" />
            <text x="172" y="72" textAnchor="middle" fill={C.ink} fontSize="40" fontWeight="900">{a}</text>

            <rect x="330" y="24" width="84" height="72" rx="16" fill={stage >= 1 ? C.goldSoft : "#F8FAFC"} stroke={stage >= 1 ? C.gold : C.border} strokeWidth="2.5" />
            <text x="372" y="72" textAnchor="middle" fill={C.ink} fontSize="40" fontWeight="900">{b}</text>
          </g>

          {/* Multiply Sign */}
          <text x="72" y="138" textAnchor="middle" fill={C.purple} fontSize="34" fontWeight="900">×</text>

          {/* Bottom Row Digits */}
          <g>
            <rect x="130" y="140" width="84" height="72" rx="16" fill={stage >= 2 ? C.tealSoft : "#F8FAFC"} stroke={stage >= 2 ? C.teal : C.border} strokeWidth="2.5" />
            <text x="172" y="188" textAnchor="middle" fill={C.ink} fontSize="40" fontWeight="900">{c}</text>

            <rect x="330" y="140" width="84" height="72" rx="16" fill={stage >= 1 ? C.goldSoft : "#F8FAFC"} stroke={stage >= 1 ? C.gold : C.border} strokeWidth="2.5" />
            <text x="372" y="188" textAnchor="middle" fill={C.ink} fontSize="40" fontWeight="900">{d}</text>
          </g>

          {/* Beat 1 Vector Arrow: Right Vertical (b * d) */}
          <line
            x1="372"
            y1="96"
            x2="372"
            y2="140"
            stroke={stage === 1 ? C.gold : stage > 1 ? C.emerald : C.border}
            strokeWidth={stage === 1 ? 6 * pulse : 3}
            strokeLinecap="round"
          />

          {/* Beat 2 Vector Arrows: Criss-Cross (a*d and b*c) */}
          {stage >= 2 && (
            <g>
              <line x1="205" y1="88" x2="338" y2="150" stroke={stage === 2 ? C.purple : C.teal} strokeWidth={stage === 2 ? 5.5 : 3} strokeLinecap="round" />
              <line x1="338" y1="88" x2="205" y2="150" stroke={stage === 2 ? C.purple : C.teal} strokeWidth={stage === 2 ? 5.5 : 3} strokeLinecap="round" />
              <circle cx="272" cy="119" r="16" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2" />
              <text x="272" y="125" textAnchor="middle" fill={C.purple} fontSize="16" fontWeight="900">+</text>
            </g>
          )}

          {/* Beat 3 Vector Arrow: Left Vertical (a * c) */}
          {stage >= 3 && (
            <line x1="172" y1="96" x2="172" y2="140" stroke={C.emerald} strokeWidth="6" strokeLinecap="round" />
          )}

          {/* Carry Bubbles cleanly above Divider Line */}
          {stage >= 1 && c1 > 0 && (
            <g>
              <circle cx="295" cy="224" r="15" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
              <text x="295" y="229" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">+{c1}</text>
            </g>
          )}
          {stage >= 2 && c2 > 0 && (
            <g>
              <circle cx="112" cy="224" r="15" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
              <text x="112" y="229" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">+{c2}</text>
            </g>
          )}

          {/* Bottom Output Boxes cleanly below Divider Line */}
          <line x1="80" y1="246" x2="460" y2="246" stroke={C.ink} strokeWidth="3" />
          {stage >= 3 && (
            <g>
              <rect x="130" y="258" width="84" height="54" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="172" y="296" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">{tensSum}</text>
            </g>
          )}
          {stage >= 2 && (
            <g>
              <rect x="232" y="258" width="76" height="54" rx="12" fill={stage === 2 ? C.purpleSoft : C.emeraldSoft} stroke={stage === 2 ? C.purple : C.emerald} strokeWidth="2.5" />
              <text x="270" y="296" textAnchor="middle" fill={stage === 2 ? C.purple : C.emerald} fontSize="34" fontWeight="900">{tDigit}</text>
            </g>
          )}
          {stage >= 1 && (
            <g>
              <rect x="334" y="258" width="76" height="54" rx="12" fill={stage === 1 ? C.goldSoft : C.emeraldSoft} stroke={stage === 1 ? C.gold : C.emerald} strokeWidth="2.5" />
              <text x="372" y="296" textAnchor="middle" fill={stage === 1 ? C.gold : C.emerald} fontSize="34" fontWeight="900">{uDigit}</text>
            </g>
          )}
        </svg>
      </div>

      {/* Right Live Step Breakdown */}
      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div
          style={{
            padding: "14px 18px",
            borderRadius: 16,
            background: stage >= 1 ? (stage === 1 ? C.goldSoft : "#F0FDF4") : "#F8FAFC",
            border: `2px solid ${stage >= 1 ? (stage === 1 ? C.gold : C.emerald) : C.border}`,
            opacity: stage >= 1 ? 1 : 0.45,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold, letterSpacing: 1 }}>BEAT 1 • RIGHT VERTICAL ↓</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            {b} × {d} = {prodUnits} → Write {uDigit}, carry {c1}
          </div>
        </div>

        <div
          style={{
            padding: "14px 18px",
            borderRadius: 16,
            background: stage >= 2 ? (stage === 2 ? C.purpleSoft : "#F0FDF4") : "#F8FAFC",
            border: `2px solid ${stage >= 2 ? (stage === 2 ? C.purple : C.emerald) : C.border}`,
            opacity: stage >= 2 ? 1 : 0.4,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple, letterSpacing: 1 }}>BEAT 2 • CRISS-CROSS ✕</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            ({a}×{d}) + ({b}×{c}) = {a * d} + {b * c} = {crossSum}
            {c1 > 0 ? ` (+${c1} = ${crossWithCarry})` : ""} → Write {tDigit}, carry {c2}
          </div>
        </div>

        <div
          style={{
            padding: "14px 18px",
            borderRadius: 16,
            background: stage >= 3 ? C.emeraldSoft : "#F8FAFC",
            border: `2px solid ${stage >= 3 ? C.emerald : C.border}`,
            opacity: stage >= 3 ? 1 : 0.35,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald, letterSpacing: 1 }}>BEAT 3 • LEFT VERTICAL ↓</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            ({a} × {c}) {c2 > 0 ? `+ ${c2} carry ` : ""}= {tensSum} → Final {finalAns} ✓
          </div>
        </div>

        {showProofBoxes && (
          <div style={{ padding: "12px 16px", borderRadius: 14, background: C.skySoft, border: `1.5px solid ${C.sky}`, fontSize: 16, fontWeight: 800, color: C.ink }}>
            Proof: ({a}×10+{b})({c}×10+{d}) = {a*c}×100 + ({a*d}+{b*c})×10 + {b*d}
          </div>
        )}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 4. Base100ArcDiagram — Vedic Nikhilam Base Multiplication (Near 100)
 * -------------------------------------------------------------------------- */
export const Base100ArcDiagram: React.FC<{
  n1: number;
  n2: number;
  base?: number;
  step: 0 | 1 | 2 | 3; // 0=pair, 1=gaps, 2=left-cross, 3=right-tail+done
}> = ({ n1, n2, base = 100, step }) => {
  const g1 = n1 - base;
  const g2 = n2 - base;
  const left = n1 + g2;
  const rightProd = g1 * g2;
  const padRight = String(Math.abs(rightProd)).padStart(2, "0");
  const exact = n1 * n2;
  const fmtGap = (g: number) => (g >= 0 ? `+${g}` : `${g}`);

  return (
    <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "20px 28px", boxShadow: `0 14px 36px ${C.tealGlow}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, letterSpacing: 1.2, padding: "5px 14px", borderRadius: 10 }}>
          VEDIC BASE METHOD • ANCHOR = {base}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>
          {n1} × {n2} {step >= 3 ? `= ${exact} ✓` : ""}
        </span>
      </div>

      <svg viewBox="0 0 920 230" width="100%" height={220} style={{ display: "block", fontFamily: MONO }}>
        <defs>
          <marker id="baseArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill={C.teal} />
          </marker>
        </defs>

        {/* Left Side: Numbers */}
        <rect x="60" y="24" width="160" height="58" rx="14" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
        <text x="140" y="63" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">{n1}</text>

        <rect x="60" y="106" width="160" height="58" rx="14" fill="#F8FAFC" stroke={C.ink} strokeWidth="2.5" />
        <text x="140" y="145" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">{n2}</text>

        {/* Step 1: Deviations from Base */}
        {step >= 1 && (
          <g>
            <rect x="330" y="24" width="140" height="58" rx="14" fill={g1 >= 0 ? C.emeraldSoft : C.goldSoft} stroke={g1 >= 0 ? C.emerald : C.gold} strokeWidth="2.5" />
            <text x="400" y="63" textAnchor="middle" fill={g1 >= 0 ? C.emerald : C.gold} fontSize="32" fontWeight="900">{fmtGap(g1)}</text>

            <rect x="330" y="106" width="140" height="58" rx="14" fill={g2 >= 0 ? C.emeraldSoft : C.goldSoft} stroke={g2 >= 0 ? C.emerald : C.gold} strokeWidth="2.5" />
            <text x="400" y="145" textAnchor="middle" fill={g2 >= 0 ? C.emerald : C.gold} fontSize="32" fontWeight="900">{fmtGap(g2)}</text>

            <text x="275" y="59" textAnchor="middle" fill={C.muted} fontSize="16" fontWeight="800">gap→</text>
            <text x="275" y="141" textAnchor="middle" fill={C.muted} fontSize="16" fontWeight="800">gap→</text>
          </g>
        )}

        {/* Step 2: Cross-Diagonal Arc to Left Half */}
        {step >= 2 && (
          <g>
            <path d="M 220 62 L 325 132" fill="none" stroke={C.teal} strokeWidth="4" markerEnd="url(#baseArrow)" />
            <rect x="550" y="42" width="150" height="92" rx="16" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="625" y="74" textAnchor="middle" fill={C.teal} fontSize="15" fontWeight="900">LEFT ({n1}{fmtGap(g2)})</text>
            <text x="625" y="116" textAnchor="middle" fill={C.ink} fontSize="36" fontWeight="900">{left}</text>
          </g>
        )}

        {/* Step 3: Vertical Multiply Gaps -> Right Tail */}
        {step >= 3 && (
          <g>
            <path d="M 400 84 L 400 104" stroke={C.purple} strokeWidth="4.5" />
            <rect x="720" y="42" width="150" height="92" rx="16" fill={rightProd >= 0 ? C.emeraldSoft : C.coralSoft} stroke={rightProd >= 0 ? C.emerald : C.coral} strokeWidth="2.5" />
            <text x="795" y="74" textAnchor="middle" fill={rightProd >= 0 ? C.emerald : C.coral} fontSize="14" fontWeight="900">
              RIGHT ({g1}×{g2})
            </text>
            <text x="795" y="116" textAnchor="middle" fill={rightProd >= 0 ? C.emerald : C.coral} fontSize="36" fontWeight="900">
              {rightProd >= 0 ? padRight : `${rightProd}`}
            </text>

            <rect x="550" y="156" width="320" height="54" rx="14" fill={C.emerald} />
            <text x="710" y="193" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">
              ANSWER = {exact.toLocaleString("en-IN")} ✓
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 5. FractionBarSlicerDiagram — Animated 100% Grid / Bar Cutting
 * -------------------------------------------------------------------------- */
export const FractionBarSlicerDiagram: React.FC<{
  denom: number;
  num?: number;
  pctLabel: string;
  accent?: string;
}> = ({ denom, num = 1, pctLabel, accent = C.teal }) => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [0, 18], [0, 1], CL);
  const segW = 100 / denom;

  return (
    <div style={{ background: "#FFFFFF", border: `2px solid ${accent}`, borderRadius: 20, padding: "16px 22px", boxShadow: "0 8px 22px rgba(15,23,42,0.06)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>
          {num}/{denom} = <span style={{ color: accent }}>{pctLabel}</span>
        </span>
        <span style={{ fontSize: 14, fontWeight: 800, color: C.muted }}>
          100% split into {denom} equal parts × {num} picked
        </span>
      </div>

      <div style={{ display: "flex", width: "100%", height: 54, borderRadius: 12, overflow: "hidden", border: `2px solid ${C.ink}` }}>
        {Array.from({ length: denom }).map((_, idx) => {
          const filled = idx < num;
          return (
            <div
              key={idx}
              style={{
                width: `${segW * grow}%`,
                height: "100%",
                background: filled ? accent : "#F8FAFC",
                color: filled ? "#FFFFFF" : C.muted,
                borderRight: idx < denom - 1 ? `2px solid ${C.ink}` : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: MONO,
                fontSize: denom > 12 ? 12 : denom > 8 ? 14 : 16,
                fontWeight: 900,
              }}
            >
              {denom <= 10 ? (filled ? pctLabel : "") : filled && idx === 0 ? pctLabel : ""}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 6. PercentSwapRectDiagram — Animated 90-deg Rotation: a% of b = b% of a
 * -------------------------------------------------------------------------- */
export const PercentSwapRectDiagram: React.FC<{
  swapped: boolean;
}> = ({ swapped }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, padding: "22px 28px", background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, boxShadow: `0 14px 36px ${C.tealGlow}` }}>
      {/* Left Box: Hard Angle */}
      <div
        style={{
          flex: 1,
          padding: "22px 24px",
          borderRadius: 18,
          background: !swapped ? C.coralSoft : "#F8FAFC",
          border: `2px solid ${!swapped ? C.coral : C.border}`,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 900, color: C.coral, letterSpacing: 1 }}>AWKWARD QUESTION</div>
        <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.ink, marginTop: 8 }}>8% of 50</div>
        <svg viewBox="0 0 260 110" width="100%" height={100} style={{ marginTop: 8 }}>
          <rect x="20" y="20" width="220" height="70" rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="2.5" />
          <rect x="20" y="20" width="18" height="70" rx="4" fill={C.coral} />
          <text x="140" y="62" textAnchor="middle" fill={C.muted} fontSize="15" fontWeight="800" fontFamily={MONO}>
            (8 × 50) / 100
          </text>
        </svg>
      </div>

      {/* Center Rotation Arrow */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: swapped ? C.emerald : C.goldSoft,
            border: `3px solid ${swapped ? C.emerald : C.gold}`,
            color: swapped ? "#FFFFFF" : C.gold,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            fontWeight: 900,
          }}
        >
          ⇄
        </div>
        <span style={{ fontSize: 13, fontWeight: 900, color: swapped ? C.emerald : C.muted, textAlign: "center" }}>
          SAME AREA<br />SWAP %!
        </span>
      </div>

      {/* Right Box: Instant Mental Answer */}
      <div
        style={{
          flex: 1,
          padding: "22px 24px",
          borderRadius: 18,
          background: swapped ? C.emeraldSoft : "#F8FAFC",
          border: `2.5px solid ${swapped ? C.emerald : C.border}`,
          textAlign: "center",
          opacity: swapped ? 1 : 0.45,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald, letterSpacing: 1 }}>INSTANT SWAP ✓</div>
        <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.emerald, marginTop: 8 }}>50% of 8 = 4</div>
        <svg viewBox="0 0 260 120" width="100%" height={110} style={{ marginTop: 8 }}>
          <rect x="20" y="14" width="220" height="62" rx="10" fill="#FFFFFF" stroke={C.ink} strokeWidth="2.5" />
          <rect x="20" y="14" width="110" height="62" rx="4" fill={C.emerald} opacity="0.9" />
          <text x="75" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily={MONO}>
            50%
          </text>
          <text x="130" y="102" textAnchor="middle" fill={C.emerald} fontSize="17" fontWeight="900" fontFamily={MONO}>
            Half of 8 = 4 ✓
          </text>
        </svg>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 7. AlternatingBridge11Diagram — Odd vs Even Place Wave Bridges
 * -------------------------------------------------------------------------- */
export const AlternatingBridge11Diagram: React.FC<{
  digits: number[]; // e.g. [9, 1, 5, 2]
  stage: 0 | 1 | 2 | 3; // 0=digits, 1=odd bridge, 2=even bridge, 3=diff check
}> = ({ digits, stage }) => {
  const oddSum = digits.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0);
  const evenSum = digits.filter((_, i) => i % 2 === 1).reduce((a, b) => a + b, 0);
  const diff = Math.abs(oddSum - evenSum);

  return (
    <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "20px 28px", boxShadow: `0 12px 30px ${C.tealGlow}` }}>
      <svg viewBox="0 0 900 245" width="100%" height={235} style={{ display: "block", fontFamily: MONO }}>
        {/* Digit Boxes */}
        {digits.map((d, i) => {
          const x = 140 + i * 160;
          const isOddPos = i % 2 === 0;
          const active = (isOddPos && stage >= 1) || (!isOddPos && stage >= 2);
          const col = isOddPos ? C.teal : C.gold;
          return (
            <g key={i}>
              <rect x={x - 38} y="88" width="76" height="72" rx="16" fill={active ? (isOddPos ? C.tealSoft : C.goldSoft) : "#F8FAFC"} stroke={active ? col : C.border} strokeWidth="3" />
              <text x={x} y="137" textAnchor="middle" fill={C.ink} fontSize="38" fontWeight="900">{d}</text>
              <text x={x} y="73" textAnchor="middle" fill={C.muted} fontSize="12.5" fontWeight="800" fontFamily={FONT}>
                {isOddPos ? "ODD" : "EVEN"}
              </text>
            </g>
          );
        })}

        {/* Upper Teal Bridge for Odd Positions */}
        {stage >= 1 && (
          <g>
            <path d="M 164 84 Q 300 4 436 84" fill="none" stroke={C.teal} strokeWidth="4.5" />
            <rect x="235" y="10" width="130" height="32" rx="10" fill={C.teal} />
            <text x="300" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">9 + 5 = {oddSum}</text>
          </g>
        )}

        {/* Lower Gold Bridge for Even Positions */}
        {stage >= 2 && (
          <g>
            <path d="M 300 164 Q 460 232 620 164" fill="none" stroke={C.gold} strokeWidth="4.5" />
            <rect x="395" y="196" width="130" height="32" rx="10" fill={C.gold} />
            <text x="460" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">1 + 2 = {evenSum}</text>
          </g>
        )}

        {/* Right Result Verdict */}
        {stage >= 3 && (
          <g>
            <rect x="695" y="64" width="185" height="118" rx="18" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="787" y="102" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">{oddSum} − {evenSum} = {diff}</text>
            <text x="787" y="142" textAnchor="middle" fill={C.emerald} fontSize="20" fontWeight="900" fontFamily={FONT}>DIVISIBLE BY 11 ✓</text>
          </g>
        )}
      </svg>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 8. BeejankWheelDiagram — Modulo-9 Vedic Verification Circle
 * -------------------------------------------------------------------------- */
export const BeejankWheelDiagram: React.FC<{
  aStr: string;
  bStr: string;
  prodStr: string;
  dsA: number;
  dsB: number;
  dsProd: number;
  stage: 0 | 1 | 2 | 3; // 0=expr, 1=A/B reduced, 2=multiplied, 3=matched
}> = ({ aStr, bStr, prodStr, dsA, dsB, dsProd, stage }) => {
  const prodDs = ((dsA * dsB - 1) % 9) + 1;
  return (
    <div style={{ display: "flex", gap: 24, alignItems: "center", background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "22px 28px", boxShadow: "0 14px 36px rgba(124,58,237,0.14)" }}>
      {/* Left 9-Cycle Clock */}
      <svg viewBox="0 0 280 280" width={270} height={270} style={{ flexShrink: 0, fontFamily: MONO }}>
        <circle cx="140" cy="140" r="105" fill="#F8FAFC" stroke={C.border} strokeWidth="4" />
        <text x="140" y="132" textAnchor="middle" fill={C.purple} fontSize="15" fontWeight="900" fontFamily={FONT}>VEDIC BEEJANK</text>
        <text x="140" y="160" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">MOD 9</text>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, idx) => {
          const ang = ((-90 + idx * 40) * Math.PI) / 180;
          const x = 140 + 105 * Math.cos(ang);
          const y = 140 + 105 * Math.sin(ang);
          const isMatch = stage >= 3 && n === dsProd;
          const isFactor = stage >= 1 && (n === dsA || n === dsB);
          return (
            <g key={n}>
              <circle cx={x} cy={y} r={isMatch ? 21 : 17} fill={isMatch ? C.emerald : isFactor ? C.gold : "#FFFFFF"} stroke={isMatch ? C.emerald : isFactor ? C.gold : C.border} strokeWidth="2.5" />
              <text x={x} y={y + 6} textAnchor="middle" fill={isMatch || isFactor ? "#FFFFFF" : C.ink} fontSize="17" fontWeight="900">
                {n === 9 ? "9/0" : n}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Right Verification Steps */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>
          Check: {aStr} × {bStr} = {prodStr}
        </div>
        {stage >= 1 && (
          <div style={{ padding: "12px 18px", borderRadius: 14, background: C.goldSoft, border: `2px solid ${C.gold}`, fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
            Digit Sums → ({aStr}) ⇒ <span style={{ color: C.gold }}>{dsA}</span>  |  ({bStr}) ⇒ <span style={{ color: C.gold }}>{dsB}</span>
          </div>
        )}
        {stage >= 2 && (
          <div style={{ padding: "12px 18px", borderRadius: 14, background: C.purpleSoft, border: `2px solid ${C.purple}`, fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
            Multiply Digit Sums → {dsA} × {dsB} = {dsA * dsB} ⇒ Reduces to <span style={{ color: C.purple }}>{prodDs}</span>
          </div>
        )}
        {stage >= 3 && (
          <div style={{ padding: "14px 18px", borderRadius: 14, background: C.emeraldSoft, border: `2.5px solid ${C.emerald}`, fontFamily: MONO, fontSize: 24, fontWeight: 900, color: "#065F46" }}>
            Answer ({prodStr}) Digit Sum = {dsProd} === {prodDs} MATCH! ✓
          </div>
        )}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 9. ErrorSpeedometerDiagram — Red vs Green Approximation Gauge
 * -------------------------------------------------------------------------- */
export const ErrorSpeedometerDiagram: React.FC<{
  errorPct: number;
  label: string;
  expr: string;
  approx: string;
  exact: string;
  tone: "red" | "green";
}> = ({ errorPct, label, expr, approx, exact, tone }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = spring({ frame: f, fps, config: { damping: 14, stiffness: 110 } });
  const targetAngle = tone === "red" ? 68 : -64;
  const angle = interpolate(settle, [0, 1], [-80, targetAngle], CL);
  const col = tone === "red" ? C.coral : C.emerald;
  const soft = tone === "red" ? C.coralSoft : C.emeraldSoft;

  return (
    <div style={{ flex: 1, background: soft, border: `2.5px solid ${col}`, borderRadius: 22, padding: "18px 22px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <span style={{ background: col, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, padding: "4px 12px", borderRadius: 8, letterSpacing: 1 }}>
        {label}
      </span>
      <svg viewBox="0 0 260 132" width={230} height={116} style={{ marginTop: 6 }}>
        <path d="M 30 116 A 100 100 0 0 1 100 22" fill="none" stroke={C.emerald} strokeWidth="18" strokeLinecap="round" />
        <path d="M 105 20 A 100 100 0 0 1 165 22" fill="none" stroke={C.goldFill} strokeWidth="18" />
        <path d="M 170 24 A 100 100 0 0 1 230 116" fill="none" stroke={C.coral} strokeWidth="18" strokeLinecap="round" />
        <g transform={`translate(130, 116) rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-82" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="10" fill={C.ink} />
        </g>
      </svg>
      <div style={{ background: "#FFFFFF", border: `2px solid ${col}`, borderRadius: 10, padding: "3px 14px", fontFamily: MONO, fontSize: 19, fontWeight: 900, color: col, marginBottom: 6 }}>
        {errorPct}% ERR
      </div>
      <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, textAlign: "center" }}>{expr}</div>
      <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: col, marginTop: 4 }}>{approx}</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: C.sub, marginTop: 2 }}>{exact}</div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * 10. ExpandingSquareProofSvg — Geometric (n + 1)² = n² + n + (n + 1)
 * -------------------------------------------------------------------------- */
export const ExpandingSquareProofSvg: React.FC<{ step: 0 | 1 | 2 | 3 }> = ({ step }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 28, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "20px 28px", boxShadow: `0 12px 32px ${C.tealGlow}` }}>
      <svg viewBox="0 0 280 280" width={250} height={250} style={{ flexShrink: 0, fontFamily: MONO }}>
        {/* Base n x n Square */}
        <rect x="20" y="20" width="180" height="180" rx="8" fill={C.tealSoft} stroke={C.teal} strokeWidth="3" />
        <text x="110" y="116" textAnchor="middle" fill={C.teal} fontSize="34" fontWeight="900">n²</text>

        {/* Right Strip (+n) */}
        {step >= 1 && (
          <g>
            <rect x="206" y="20" width="46" height="180" rx="6" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="229" y="116" textAnchor="middle" fill={C.sky} fontSize="22" fontWeight="900">+n</text>
          </g>
        )}

        {/* Bottom Strip (+n) */}
        {step >= 1 && (
          <g>
            <rect x="20" y="206" width="180" height="46" rx="6" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="110" y="236" textAnchor="middle" fill={C.sky} fontSize="22" fontWeight="900">+n</text>
          </g>
        )}

        {/* Corner Block (+1) */}
        {step >= 2 && (
          <g>
            <rect x="206" y="206" width="46" height="46" rx="6" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="229" y="236" textAnchor="middle" fill={C.gold} fontSize="22" fontWeight="900">+1</text>
          </g>
        )}
      </svg>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 900, color: C.teal, letterSpacing: 1.1 }}>GEOMETRIC AREA PROOF</div>
        <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>
          (n + 1)² = n² + n + (n + 1)
        </div>
        {step >= 1 && (
          <div style={{ padding: "10px 16px", borderRadius: 12, background: C.skySoft, border: `1.5px solid ${C.sky}`, fontSize: 19, fontWeight: 800, color: C.ink }}>
            Two side strips of width 1 and length n add (+n + n)
          </div>
        )}
        {step >= 2 && (
          <div style={{ padding: "10px 16px", borderRadius: 12, background: C.goldSoft, border: `1.5px solid ${C.gold}`, fontSize: 19, fontWeight: 800, color: C.ink }}>
            Corner square fills the 1×1 gap (+1)
          </div>
        )}
        {step >= 3 && (
          <div style={{ padding: "12px 16px", borderRadius: 12, background: C.emeraldSoft, border: `2px solid ${C.emerald}`, fontFamily: MONO, fontSize: 24, fontWeight: 900, color: "#065F46" }}>
            Example: 26² = 25² (625) + 25 + 26 = 676 ✓
          </div>
        )}
      </div>
    </div>
  );
};
