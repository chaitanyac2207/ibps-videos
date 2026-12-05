import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard, WordFade } from "../ui";

export const S13_Outro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue } = useSceneTiming(f, 12);

  // Last 10 seconds (300 frames) -> clean End Card
  const endCardStart = Math.max(0, dur - 300);
  const showEndCard = f >= endCardStart;
  const endCardOp = showEndCard ? interpolate(f, [endCardStart, endCardStart + 24], [0, 1], CL) : 0;
  const mainOp = showEndCard ? interpolate(f, [endCardStart, endCardStart + 24], [1, 0], CL) : 1;

  const stars = [
    { x: 120, y: 110, r: 2.2 }, { x: 340, y: 180, r: 1.8 }, { x: 580, y: 95, r: 2.6 },
    { x: 820, y: 145, r: 1.5 }, { x: 1140, y: 105, r: 2.4 }, { x: 1420, y: 165, r: 1.9 },
    { x: 1690, y: 120, r: 2.3 }, { x: 260, y: 420, r: 1.6 }, { x: 1610, y: 390, r: 2.0 },
    { x: 460, y: 690, r: 1.7 }, { x: 1380, y: 650, r: 2.1 }, { x: 960, y: 80, r: 2.5 },
  ];

  const cardSpr = spring({ frame: Math.max(0, f - 45), fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #F8FAFC 55%, #FEF3C7 100%)", fontFamily: FONT }}>
      {/* Soft Morning Light Accents */}
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {stars.map((s, idx) => {
          const twinkle = 0.25 + 0.4 * Math.abs(Math.sin((f + idx * 25) / 28));
          return <circle key={idx} cx={s.x} cy={s.y} r={s.r * 1.4} fill={idx % 3 === 0 ? C.goldFill : C.teal} opacity={twinkle} />;
        })}
      </svg>

      {/* Main Outro Screen */}
      <AbsoluteFill
        style={{
          padding: "80px 120px 160px 120px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: mainOp,
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 800, color: C.teal, letterSpacing: 3, marginBottom: 16 }}>
          CONSISTENCY OVER PERFECTION
        </div>

        <WordFade
          text="One step a day. That is how officers are made."
          startFrame={10}
          staggerFrames={4}
          highlightWords={["One", "step", "officers"]}
          highlightColor={C.gold}
          style={{
            fontSize: 54,
            fontWeight: 900,
            color: C.ink,
            justifyContent: "center",
            textAlign: "center",
          }}
        />

        {/* Playlist + Subscribe Card sliding in */}
        <div
          style={{
            display: "flex",
            gap: 28,
            marginTop: 52,
            transform: `translateY(${(1 - cardSpr) * 32}px)`,
            opacity: cardSpr,
          }}
        >
          <GlowCard active={activeCue === "end_card"} accent={C.teal} style={{ padding: "24px 36px", minWidth: 440 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>CONTINUE LEARNING</div>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              Playlist: Crack IBPS PO
            </div>
            <div style={{ fontSize: 16, color: C.gold, fontWeight: 700, marginTop: 6 }}>
              Up Next ⟶ Video 2: Calculation Speed
            </div>
          </GlowCard>

          <GlowCard accent={C.gold} style={{ padding: "24px 36px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <div style={{ background: C.coral, color: C.white, padding: "12px 32px", borderRadius: 30, fontWeight: 900, fontSize: 20, letterSpacing: 1 }}>
              SUBSCRIBE ✓
            </div>
            <div style={{ fontSize: 13, color: C.sub, marginTop: 10 }}>
              Follow every lesson step by step
            </div>
          </GlowCard>
        </div>
      </AbsoluteFill>

      {/* Final 10-Second End Card */}
      {showEndCard && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: endCardOp,
            padding: 80,
          }}
        >
          <GlowCard accent={C.gold} active style={{ padding: "48px 72px", textAlign: "center", maxWidth: 1120 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: C.teal, letterSpacing: 3, marginBottom: 14 }}>
              VIDEO 1 COMPLETED
            </div>
            <div style={{ fontSize: 48, fontWeight: 900, color: C.ink }}>
              Playlist: <span style={{ color: C.gold }}>Crack IBPS PO</span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: C.teal, marginTop: 16 }}>
              Video 2: Calculation Speed
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 28, paddingTop: 22, borderTop: `1px solid ${C.border}` }}>
              Check <b style={{ color: C.ink }}>ibps.in</b> for official updates &amp; notifications.
            </div>
          </GlowCard>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
