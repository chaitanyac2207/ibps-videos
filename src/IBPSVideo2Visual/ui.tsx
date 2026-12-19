import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { C, MONO } from "./theme";

export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ---------------- Clean Executive Light Ambient Backdrop ---------------- */
export const LightBackground: React.FC<{ accent?: string }> = ({ accent = C.teal }) => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, #F8FAFC 0%, #EEF4FA 48%, #E2E8F0 100%)`,
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -220,
          right: -200,
          width: 1080,
          height: 1080,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}22 0%, ${accent}11 35%, rgba(248, 250, 252, 0) 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -260,
          left: -200,
          width: 1060,
          height: 1060,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${C.goldFill}20 0%, ${C.goldFill}10 35%, rgba(248, 250, 252, 0) 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------------- Animated Scene Header Shell ---------------- */
export const SceneShell: React.FC<{
  sceneNum: number;
  totalScenes: number;
  title: string;
  category: string;
  accent: string;
  dur: number;
  moduleTag?: string;
  children: React.ReactNode;
}> = ({ sceneNum, totalScenes, title, category, accent, dur, moduleTag = "VISUAL MASTERCLASS • VEDIC + ZERO-TO-EXAM", children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: f, fps, config: { damping: 16, stiffness: 110 } });
  const slideX = interpolate(enter, [0, 1], [32, 0], CL);
  const fadeIn = interpolate(f, [0, 12], [0, 1], CL);
  const fadeOut = interpolate(f, [Math.max(12, dur - 12), dur], [1, 0], CL);
  const overallProgress = interpolate(sceneNum - 1 + f / Math.max(1, dur), [0, totalScenes], [0, 100], CL);

  return (
    <AbsoluteFill
      style={{
        zIndex: 1,
        padding: "22px 56px 166px 56px",
        display: "flex",
        flexDirection: "column",
        opacity: Math.min(fadeIn, fadeOut),
        transform: `translateX(${slideX}px)`,
      }}
    >
      {/* Top Executive Navigation Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: 64,
          borderBottom: `2px solid ${C.line}`,
          paddingBottom: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              background: `linear-gradient(135deg, ${C.teal} 0%, #0F766E 100%)`,
              color: "#FFFFFF",
              padding: "7px 18px",
              borderRadius: 12,
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: 1.4,
              boxShadow: `0 6px 18px ${C.tealGlow}`,
            }}
          >
            CRACK IBPS PO
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: accent, textTransform: "uppercase", letterSpacing: 1.5 }}>
              {category}
            </span>
            <span style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>{title}</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, letterSpacing: 0.8 }}>
              PART {sceneNum} OF {totalScenes}
            </div>
            <div style={{ width: 150, height: 6, background: C.trackBg, borderRadius: 4, marginTop: 5, overflow: "hidden" }}>
              <div
                style={{
                  width: `${overallProgress}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${C.teal}, ${C.goldFill})`,
                  borderRadius: 4,
                }}
              />
            </div>
          </div>

          <div
            style={{
              background: C.goldSoft,
              border: `1.5px solid ${C.goldFill}`,
              color: C.gold,
              padding: "7px 16px",
              borderRadius: 24,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            {moduleTag}
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <div style={{ flex: 1, position: "relative", marginTop: 18, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Step-by-Step Pedagogical Pill Ribbon ---------------- */
export const PhaseRibbon: React.FC<{
  activePhase: "WHAT" | "WHY" | "VEDIC" | "TRY" | "EXAM";
  vedicName?: string;
}> = ({ activePhase, vedicName }) => {
  const phases: Array<{ key: "WHAT" | "WHY" | "VEDIC" | "TRY" | "EXAM"; label: string }> = [
    { key: "WHAT", label: "1. SEE CONCEPT" },
    { key: "WHY", label: "2. WHY IT WORKS" },
    { key: "VEDIC", label: vedicName ? `3. VEDIC: ${vedicName}` : "3. VEDIC METHOD" },
    { key: "TRY", label: "4. PAUSE & TRY" },
    { key: "EXAM", label: "5. EXAM LINK" },
  ];
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 14 }}>
      {phases.map((p) => {
        const isOn = p.key === activePhase;
        const accent = p.key === "VEDIC" ? C.purple : p.key === "TRY" ? C.gold : p.key === "EXAM" ? C.emerald : C.teal;
        const soft = p.key === "VEDIC" ? C.purpleSoft : p.key === "TRY" ? C.goldSoft : p.key === "EXAM" ? C.emeraldSoft : C.tealSoft;
        return (
          <div
            key={p.key}
            style={{
              padding: "6px 16px",
              borderRadius: 20,
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: 0.7,
              background: isOn ? soft : "#FFFFFF",
              color: isOn ? accent : C.muted,
              border: `2px solid ${isOn ? accent : C.border}`,
              boxShadow: isOn ? `0 4px 12px ${accent}22` : "none",
            }}
          >
            {p.label}
          </div>
        );
      })}
    </div>
  );
};

/* ---------------- Animated Soft-Glow White Card ---------------- */
export const GlowCard: React.FC<{
  delay?: number;
  glowColor?: string;
  active?: boolean;
  greenGlow?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay = 0, glowColor = C.teal, active = false, greenGlow = false, style, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame: f - delay, fps, config: { damping: 15, stiffness: 120 } });
  const sc = interpolate(pop, [0, 1], [0.95, 1], CL);
  const op = interpolate(f - delay, [0, 12], [0, 1], CL);
  const resolvedGlow = greenGlow ? C.emerald : glowColor;

  return (
    <div
      style={{
        background: greenGlow ? "#ECFDF5" : active ? C.cardActive : C.card,
        border: `2px solid ${greenGlow || active ? resolvedGlow : C.border}`,
        borderRadius: 22,
        padding: "22px 26px",
        boxShadow: greenGlow
          ? `0 12px 32px ${C.emeraldGlow}, inset 0 0 18px ${C.emeraldSoft}`
          : active
          ? `0 12px 32px ${resolvedGlow}25`
          : "0 8px 24px rgba(15, 23, 42, 0.06)",
        opacity: op,
        transform: `scale(${sc})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ---------------- Zero-Level Concept Banner ---------------- */
export const ConceptStage: React.FC<{
  badge: string;
  title: string;
  subtitle: string;
  accent?: string;
  children?: React.ReactNode;
}> = ({ badge, title, subtitle, accent = C.teal, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f, fps, config: { damping: 16, stiffness: 115 } });
  const sc = interpolate(pop, [0, 1], [0.96, 1], CL);
  const op = interpolate(f, [0, 12], [0, 1], CL);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", opacity: op, transform: `scale(${sc})` }}>
      <div
        style={{
          width: "100%",
          maxWidth: 1600,
          background: "#FFFFFF",
          border: `2.5px solid ${accent}`,
          borderRadius: 26,
          padding: "28px 38px",
          boxShadow: `0 18px 46px ${accent}20`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <span
            style={{
              background: accent,
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: 1.4,
              padding: "6px 16px",
              borderRadius: 12,
              textTransform: "uppercase",
            }}
          >
            {badge}
          </span>
          <span style={{ fontSize: 30, fontWeight: 900, color: C.ink }}>{title}</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.42, marginBottom: children ? 20 : 0 }}>
          {subtitle}
        </div>
        {children}
      </div>
    </div>
  );
};

/* ---------------- Step-by-Step Math Trace Board (True Progressive Reveal) ---------------- */
export type MathStepRow = {
  id: string;
  tag: string;
  expr: string;
  note?: string;
  tone?: "neutral" | "gold" | "teal" | "green" | "coral" | "sky" | "purple";
  revealed: boolean;
  active?: boolean;
};

export const MathTraceBoard: React.FC<{
  badge: string;
  prompt: string;
  rows: MathStepRow[];
  accent?: string;
  greenGlow?: boolean;
  hideUnrevealed?: boolean;
  maxWidth?: number;
}> = ({ badge, prompt, rows, accent = C.teal, greenGlow = false, hideUnrevealed = true, maxWidth = 1520 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f, fps, config: { damping: 16, stiffness: 120 } });
  const sc = interpolate(pop, [0, 1], [0.97, 1], CL);

  const tonePalette = {
    neutral: { bg: "#F8FAFC", border: C.border, text: C.ink, tagBg: "#FFFFFF", tagBorder: C.border },
    gold: { bg: C.goldSoft, border: C.goldFill, text: C.ink, tagBg: "#FFFFFF", tagBorder: C.gold },
    teal: { bg: C.tealSoft, border: C.teal, text: C.ink, tagBg: "#FFFFFF", tagBorder: C.teal },
    green: { bg: C.emeraldSoft, border: C.emerald, text: "#065F46", tagBg: "#FFFFFF", tagBorder: C.emerald },
    coral: { bg: C.coralSoft, border: C.coral, text: "#9F1239", tagBg: "#FFFFFF", tagBorder: C.coral },
    sky: { bg: C.skySoft, border: C.sky, text: C.ink, tagBg: "#FFFFFF", tagBorder: C.sky },
    purple: { bg: C.purpleSoft, border: C.purple, text: "#4C1D95", tagBg: "#FFFFFF", tagBorder: C.purple },
  };

  const visibleRows = hideUnrevealed ? rows.filter((r) => r.revealed) : rows;
  const resolvedBorder = greenGlow ? C.emerald : accent;

  return (
    <div
      style={{
        width: "100%",
        maxWidth,
        margin: "0 auto",
        background: greenGlow ? "#F0FDF4" : "#FFFFFF",
        border: `2.5px solid ${resolvedBorder}`,
        borderRadius: 24,
        padding: "22px 28px",
        boxShadow: greenGlow ? `0 16px 40px ${C.emeraldGlow}` : `0 14px 36px ${accent}1F`,
        transform: `scale(${sc})`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: visibleRows.length > 0 ? 14 : 4 }}>
        <span
          style={{
            background: resolvedBorder,
            color: "#FFFFFF",
            fontSize: 13,
            fontWeight: 900,
            letterSpacing: 1.2,
            padding: "6px 15px",
            borderRadius: 11,
            textTransform: "uppercase",
          }}
        >
          {badge}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>{prompt}</span>
      </div>

      {visibleRows.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {visibleRows.map((r) => {
            const pal = tonePalette[r.tone ?? "neutral"];
            return (
              <div
                key={r.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  padding: "13px 18px",
                  borderRadius: 14,
                  background: pal.bg,
                  border: `${r.active || r.tone === "green" ? 2.5 : 1.5}px solid ${pal.border}`,
                  boxShadow: r.active ? `0 6px 18px ${pal.border}28` : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span
                    style={{
                      minWidth: 120,
                      textAlign: "center",
                      fontSize: 12.5,
                      fontWeight: 900,
                      color: pal.text,
                      background: pal.tagBg,
                      border: `1.5px solid ${pal.tagBorder}`,
                      padding: "5px 12px",
                      borderRadius: 9,
                      textTransform: "uppercase",
                    }}
                  >
                    {r.tag}
                  </span>
                  <span style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: pal.text }}>{r.expr}</span>
                </div>
                {r.note && (
                  <span style={{ fontSize: 17, fontWeight: 800, color: C.sub, textAlign: "right" }}>{r.note}</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ---------------- Countdown Bar & Circular Clock Ring ---------------- */
export const PauseTryBar: React.FC<{
  active: boolean;
  progress: number;
  remLabel?: string;
  secondsRemaining15?: number;
  done?: boolean;
  promptText: string;
}> = ({ active, progress, secondsRemaining15, done = false, promptText }) => {
  const secs = secondsRemaining15 ?? Math.max(1, Math.ceil((1 - progress) * 12));
  const r = 20;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - Math.min(1, Math.max(0, progress)));

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
        padding: "10px 24px",
        borderRadius: 18,
        background: done ? C.emeraldSoft : active ? C.goldSoft : C.cardSoft,
        border: `2px solid ${done ? C.emerald : active ? C.goldFill : C.border}`,
        boxShadow: done ? `0 8px 24px ${C.emeraldGlow}` : active ? `0 8px 22px ${C.goldGlow}` : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ position: "relative", width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="48" height="48" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r={r} fill="#FFFFFF" stroke={C.border} strokeWidth="4.5" />
            <circle
              cx="24"
              cy="24"
              r={r}
              fill="none"
              stroke={done ? C.emerald : C.gold}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={done ? 0 : dashOffset}
              transform="rotate(-90 24 24)"
            />
          </svg>
          <span style={{ position: "absolute", fontFamily: MONO, fontSize: 13, fontWeight: 900, color: done ? C.emerald : C.gold }}>
            {done ? "✓" : `${secs}s`}
          </span>
        </div>
        <span style={{ fontSize: 14, fontWeight: 900, color: done ? C.emerald : active ? C.gold : C.muted, letterSpacing: 1 }}>
          {done ? "ANSWERS REVEALED WITH VISUAL STEPS" : promptText}
        </span>
      </div>

      <div style={{ flex: 1, height: 8, background: "#FFFFFF", borderRadius: 6, overflow: "hidden", border: `1px solid ${C.border}` }}>
        <div
          style={{
            width: `${Math.min(100, Math.max(0, (done ? 1 : progress) * 100))}%`,
            height: "100%",
            background: done ? C.emerald : C.goldFill,
            borderRadius: 6,
          }}
        />
      </div>

      <span style={{ fontFamily: MONO, fontSize: 14, fontWeight: 900, color: done ? C.emerald : active ? C.gold : C.muted, minWidth: 96, textAlign: "right" }}>
        {done ? "SOLVED ✓" : `${secs}s LEFT`}
      </span>
    </div>
  );
};

/* ---------------- Word-by-Word Fade Reveal ---------------- */
export const WordFade: React.FC<{
  text: string;
  startFrame?: number;
  staggerFrames?: number;
  style?: React.CSSProperties;
  highlightWords?: string[];
  highlightColor?: string;
}> = ({ text, startFrame = 0, staggerFrames = 3, style, highlightWords = [], highlightColor = C.gold }) => {
  const f = useCurrentFrame();
  const words = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.28em", ...style }}>
      {words.map((w, i) => {
        const wStart = startFrame + i * staggerFrames;
        const op = interpolate(f, [wStart, wStart + 8], [0, 1], CL);
        const ty = interpolate(f, [wStart, wStart + 8], [10, 0], CL);
        const clean = w.replace(/[.,!?]/g, "");
        const isHi = highlightWords.includes(clean);
        return (
          <span
            key={i}
            style={{
              opacity: op,
              transform: `translateY(${ty}px)`,
              display: "inline-block",
              color: isHi ? highlightColor : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/* ---------------- Number Count-Up Animation ---------------- */
export const CountUp: React.FC<{
  target: number;
  startFrame?: number;
  durationFrames?: number;
  prefix?: string;
  suffix?: string;
  formatComma?: boolean;
  style?: React.CSSProperties;
}> = ({ target, startFrame = 0, durationFrames = 36, prefix = "", suffix = "", formatComma = true, style }) => {
  const f = useCurrentFrame();
  const val = Math.round(interpolate(f, [startFrame, startFrame + durationFrames], [0, target], CL));
  const formatted = formatComma ? val.toLocaleString("en-IN") : String(val);
  return (
    <span style={{ fontFamily: MONO, color: C.gold, fontWeight: 900, ...style }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

/* ---------------- Subtle SFX Effects (NO BGM) ---------------- */
export type SfxName = "whoosh" | "piano_note" | "chime" | "pop" | "click" | "impact" | "rise" | "swipe";

export const Sfx: React.FC<{ name: SfxName; at?: number; vol?: number; dur?: number }> = ({
  name,
  at = 0,
  vol = 0.14,
  dur = 60,
}) => {
  return (
    <Sequence from={Math.max(0, Math.round(at))} durationInFrames={dur} premountFor={90} style={{ pointerEvents: "none" }}>
      <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
    </Sequence>
  );
};
