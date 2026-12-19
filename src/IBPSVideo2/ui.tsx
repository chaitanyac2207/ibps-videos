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
}> = ({ sceneNum, totalScenes, title, category, accent, dur, moduleTag = "VIDEO 2 • CALCULATION SPEED", children }) => {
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
            <span style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>
              {title}
            </span>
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
              padding: "6px 14px",
              borderRadius: 20,
              background: C.goldSoft,
              color: C.gold,
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: 0.6,
              border: `1.5px solid ${C.gold}45`,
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

/* ---------------- Clean Executive White Card ---------------- */
export const GlowCard: React.FC<{
  children: React.ReactNode;
  active?: boolean;
  accent?: string;
  emeraldGlow?: boolean;
  style?: React.CSSProperties;
}> = ({ children, active = false, accent = C.teal, emeraldGlow = false, style }) => {
  const bd = emeraldGlow ? C.emerald : active ? accent : C.border;
  const bg = emeraldGlow ? "#ECFDF5" : active ? "#F0FDFA" : C.card;
  const sh = emeraldGlow
    ? `0 14px 36px ${C.emeraldGlow}, 0 0 24px ${C.emeraldGlow}`
    : active
    ? `0 14px 36px rgba(15, 23, 42, 0.10), 0 0 22px ${accent}28`
    : "0 10px 28px rgba(15, 23, 42, 0.06)";

  return (
    <div
      style={{
        background: bg,
        borderRadius: 22,
        border: `2px solid ${bd}`,
        boxShadow: sh,
        padding: 24,
        transition: "all 0.25s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ---------------- Digital Calculation Board (ONLY Problem + Clean Steps + Green Glow Reveal) ---------------- */
export type TraceStepItem = {
  label: string;
  expr: string;
  visible: boolean;
  active?: boolean;
  isAnswer?: boolean;
  tone?: "teal" | "gold" | "coral" | "emerald" | "sky";
};

const TONE_MAP = {
  teal: { border: C.teal, bg: C.tealSoft, text: C.teal },
  gold: { border: C.gold, bg: C.goldSoft, text: C.gold },
  coral: { border: C.coral, bg: C.coralSoft, text: C.coral },
  emerald: { border: C.emerald, bg: C.emeraldSoft, text: C.emerald },
  sky: { border: C.sky, bg: C.skySoft, text: C.sky },
};

export const MathTraceBoard: React.FC<{
  tag: string;
  question: string;
  steps: TraceStepItem[];
  tagColor?: string;
  compact?: boolean;
  greenGlow?: boolean;
  hideUnrevealed?: boolean;
  note?: string;
  style?: React.CSSProperties;
}> = ({ tag, question, steps, tagColor = C.teal, compact = false, greenGlow = false, hideUnrevealed = true, note, style }) => {
  const ansVisible = steps.some((s) => s.isAnswer && s.visible);
  const useGlow = greenGlow || ansVisible;
  const shownSteps = hideUnrevealed ? steps.filter((s) => s.visible) : steps;

  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 22,
        border: `2.5px solid ${useGlow && greenGlow ? C.emerald : `${tagColor}60`}`,
        boxShadow: useGlow && greenGlow ? `0 14px 34px ${C.emeraldGlow}, 0 0 22px ${C.emeraldGlow}` : "0 14px 32px rgba(15, 23, 42, 0.08)",
        padding: compact ? "16px 20px" : "24px 28px",
        display: "flex",
        flexDirection: "column",
        gap: compact ? 10 : 14,
        ...style,
      }}
    >
      {/* Problem Strip */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14 }}>
        <span
          style={{
            fontSize: compact ? 12 : 13,
            fontWeight: 900,
            letterSpacing: 1.1,
            color: "#FFFFFF",
            background: useGlow && greenGlow ? C.emerald : tagColor,
            padding: compact ? "4px 11px" : "6px 14px",
            borderRadius: 9,
            whiteSpace: "nowrap",
          }}
        >
          {tag}
        </span>
        <div
          style={{
            fontFamily: MONO,
            fontSize: compact ? 20 : 26,
            fontWeight: 900,
            color: C.ink,
            flex: 1,
          }}
        >
          {question}
        </div>
      </div>

      {/* Neat Ordered Step Trace (Progressive: only revealed steps appear) */}
      {shownSteps.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: compact ? 7 : 10 }}>
          {shownSteps.map((st, idx) => {
            const t = TONE_MAP[st.tone ?? (st.isAnswer ? "emerald" : "teal")];
            const isAnsRow = Boolean(st.isAnswer && st.visible);
            return (
              <div
                key={`${st.label}-${idx}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  padding: compact ? "9px 14px" : "13px 18px",
                  borderRadius: 14,
                  background: !st.visible ? "#F8FAFC" : st.active ? t.bg : isAnsRow ? C.emeraldSoft : "#F8FAFC",
                  border: `1.5px solid ${!st.visible ? "#E2E8F0" : st.active || isAnsRow ? t.border : C.border}`,
                  boxShadow: isAnsRow ? `0 0 14px ${C.emeraldGlow}` : undefined,
                  opacity: st.visible ? 1 : 0.28,
                }}
              >
                <span
                  style={{
                    fontSize: compact ? 11.5 : 12.5,
                    fontWeight: 900,
                    letterSpacing: 0.9,
                    color: st.visible ? (st.active || isAnsRow ? t.text : C.muted) : C.muted,
                    background: "#FFFFFF",
                    border: `1.5px solid ${st.visible && (st.active || isAnsRow) ? t.border : C.border}`,
                    padding: compact ? "4px 10px" : "5px 12px",
                    borderRadius: 8,
                    minWidth: compact ? 84 : 110,
                    textAlign: "center",
                    whiteSpace: "nowrap",
                  }}
                >
                  {st.label}
                </span>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: compact ? 18 : 22,
                    fontWeight: isAnsRow ? 900 : 800,
                    color: st.visible ? (isAnsRow ? C.emerald : C.ink) : C.muted,
                    flex: 1,
                  }}
                >
                  {st.visible ? st.expr : "• • •"}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {note && (
        <div
          style={{
            marginTop: 2,
            background: C.rowBg,
            border: `1px solid ${C.border}`,
            borderRadius: 11,
            padding: compact ? "8px 12px" : "10px 16px",
            fontSize: compact ? 14 : 15.5,
            fontWeight: 700,
            color: C.sub,
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
};

/* ---------------- Beginner Concept ("What is What?") Progressive Card ---------------- */
export type ConceptPoint = {
  badge: string;
  text: string;
  visible: boolean;
  active?: boolean;
  tone?: "teal" | "gold" | "coral" | "emerald" | "sky";
};

export const ConceptStage: React.FC<{
  badge: string;
  title: string;
  meaning: string;
  accent?: string;
  points?: ConceptPoint[];
  rightVisual?: React.ReactNode;
}> = ({ badge, title, meaning, accent = C.teal, points = [], rightVisual }) => {
  const shown = points.filter((p) => p.visible);
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      <GlowCard active accent={accent} style={{ padding: "26px 32px", display: "grid", gridTemplateColumns: rightVisual ? "1.25fr 0.85fr" : "1fr", gap: 28, alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 900,
                letterSpacing: 1.2,
                color: "#FFFFFF",
                background: accent,
                padding: "5px 13px",
                borderRadius: 9,
              }}
            >
              {badge}
            </span>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 10, lineHeight: 1.2 }}>{title}</div>
          </div>

          <div
            style={{
              background: C.rowBg,
              border: `1.5px solid ${accent}45`,
              borderRadius: 14,
              padding: "16px 20px",
              fontSize: 20,
              fontWeight: 800,
              color: C.ink,
              lineHeight: 1.45,
            }}
          >
            {meaning}
          </div>

          {shown.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {shown.map((pt, idx) => {
                const t = TONE_MAP[pt.tone ?? "teal"];
                return (
                  <div
                    key={`${pt.badge}-${idx}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      background: pt.active ? t.bg : "#FFFFFF",
                      border: `1.5px solid ${pt.active ? t.border : C.border}`,
                      borderRadius: 12,
                      padding: "11px 16px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 13,
                        fontWeight: 900,
                        color: t.text,
                        background: t.bg,
                        border: `1px solid ${t.border}`,
                        padding: "4px 10px",
                        borderRadius: 8,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {pt.badge}
                    </span>
                    <span style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>{pt.text}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {rightVisual && <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>{rightVisual}</div>}
      </GlowCard>
    </div>
  );
};

/* ---------------- 15-Second Countdown Ring + Answer Reveal Banner ---------------- */
export const PauseTryBar: React.FC<{
  active: boolean;
  progress: number;
  secondsRemaining15: number;
  done: boolean;
  promptText?: string;
}> = ({ active, progress, secondsRemaining15, done, promptText = "PAUSE & TRY IN YOUR NOTEBOOK" }) => {
  const r = 20;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * Math.min(1, Math.max(0, progress));

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
        padding: "8px 18px",
        borderRadius: 16,
        background: done ? C.emeraldSoft : active ? C.goldSoft : "#F1F5F9",
        border: `2px solid ${done ? C.emerald : active ? C.gold : C.border}`,
        boxShadow: done ? `0 8px 22px ${C.emeraldGlow}` : active ? `0 8px 20px ${C.goldGlow}` : undefined,
      }}
    >
      {/* 15s Circular Countdown Ring */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ position: "relative", width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={48} height={48} viewBox="0 0 48 48">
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
            {done ? "✓" : `${secondsRemaining15}s`}
          </span>
        </div>
        <span style={{ fontSize: 13.5, fontWeight: 900, color: done ? C.emerald : active ? C.gold : C.muted, letterSpacing: 1 }}>
          {done ? "ANSWERS REVEALED WITH SOLUTIONS" : promptText}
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
        {done ? "SOLVED ✓" : `${secondsRemaining15}s LEFT`}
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
