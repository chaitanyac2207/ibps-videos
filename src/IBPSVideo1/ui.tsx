import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { C, MONO } from "./theme";

export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

/* ---------------- Clean Executive Light Ambient Backdrop (NO BLACK THEME) ---------------- */
export const NavyBackground: React.FC<{ accent?: string }> = ({ accent = C.teal }) => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(145deg, #F8FAFC 0%, #EEF4FA 48%, #E2E8F0 100%)`,
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* Subtle Teal Daylight Glow (static feathered radial-gradient for fast crisp rendering) */}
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
      {/* Subtle Warm Gold Glow */}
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
  children: React.ReactNode;
}> = ({ sceneNum, totalScenes, title, category, accent, dur, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: f, fps, config: { damping: 16, stiffness: 110 } });
  const slideX = interpolate(enter, [0, 1], [36, 0], CL);
  const fadeIn = interpolate(f, [0, 12], [0, 1], CL);
  const fadeOut = interpolate(f, [Math.max(12, dur - 12), dur], [1, 0], CL);
  const progress = interpolate(f, [0, dur], [0, 100], CL);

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
          height: 66,
          borderBottom: `2px solid ${C.line}`,
          paddingBottom: 14,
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
            <span style={{ fontSize: 23, fontWeight: 900, color: C.ink }}>
              {title}
            </span>
          </div>
        </div>

        {/* Right Progress & Module Pill */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, letterSpacing: 0.8 }}>
              PART {sceneNum} OF {totalScenes}
            </div>
            <div style={{ width: 150, height: 6, background: C.trackBg, borderRadius: 4, marginTop: 5, overflow: "hidden" }}>
              <div
                style={{
                  width: `${progress}%`,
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
            VIDEO 1 • COMPLETE GUIDE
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
  style?: React.CSSProperties;
}> = ({ children, active = false, accent = C.teal, style }) => (
  <div
    style={{
      background: active ? "#F0FDFA" : C.card,
      borderRadius: 22,
      border: `2px solid ${active ? accent : C.border}`,
      boxShadow: active
        ? `0 14px 36px rgba(15, 23, 42, 0.10), 0 0 22px ${accent}28`
        : "0 10px 28px rgba(15, 23, 42, 0.06)",
      padding: 26,
      transition: "all 0.25s ease",
      ...style,
    }}
  >
    {children}
  </div>
);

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

/* ---------------- Subtle Transition SFX ---------------- */
export type SfxName = "whoosh" | "piano_note" | "chime" | "pop" | "click" | "impact" | "rise" | "swipe";

export const Sfx: React.FC<{ name: SfxName; at?: number; vol?: number; dur?: number }> = ({
  name,
  at = 0,
  vol = 0.16,
  dur = 60,
}) => {
  return (
    <Sequence from={Math.max(0, Math.round(at))} durationInFrames={dur} premountFor={90} style={{ pointerEvents: "none" }}>
      <Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={vol} />
    </Sequence>
  );
};
