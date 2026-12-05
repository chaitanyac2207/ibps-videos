import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, Sfx } from "../ui";

export const S01_ColdOpen: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue, spans } = useSceneTiming(f, 0);

  // Luminous soft morning center glow expansion (Light Theme)
  const glowScale = interpolate(f, [0, 90], [0.25, 1.35], CL);
  const glowOp = interpolate(f, [0, 35, 160], [0.15, 0.85, 0.6], CL);

  const hookText = "What if one exam could change the next 30 years of your life?";
  const charsShown = Math.floor(interpolate(f, [28, 225], [0, hookText.length], CL));
  const typedText = hookText.slice(0, charsShown);

  // Sunrise city skyline + slow camera push toward bright architectural bank building
  const skylineFade = interpolate(f, [240, 330], [0, 1], CL);
  const cameraPush = interpolate(f, [240, Math.max(241, dur - 90)], [1.0, 1.09], CL);
  const sunriseRise = interpolate(f, [220, 480], [120, -10], CL);

  const titleStartFrame = spans.find((sp) => sp.cue === "title_zoom")?.s ?? 750;
  const titleTrigger = activeCue === "title_zoom" || f >= titleStartFrame;
  const titleSpr = spring({ frame: titleTrigger ? Math.max(0, f - titleStartFrame) : 0, fps, config: { damping: 14, stiffness: 90 } });
  const titleScale = titleTrigger ? interpolate(titleSpr, [0, 1], [0.85, 1], CL) : 0.85;
  const titleOp = titleTrigger ? interpolate(titleSpr, [0, 1], [0, 1], CL) : 0;

  const endFade = interpolate(f, [Math.max(0, dur - 18), dur], [1, 0], CL);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #EFF6FF 0%, #F8FAFC 55%, #E2E8F0 100%)`,
        fontFamily: FONT,
        overflow: "hidden",
        opacity: endFade,
      }}
    >
      <Sfx name="piano_note" at={4} vol={0.32} dur={135} />

      {/* Luminous Warm Light Center Bloom */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 1040,
          height: 1040,
          transform: `translate(-50%, -50%) scale(${glowScale})`,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245,184,61,0.28) 0%, rgba(13,148,136,0.12) 38%, rgba(248,250,252,0) 70%)`,
          opacity: glowOp,
        }}
      />

      {/* Sunrise Horizon & Crisp Light City Skyline + Classical Bank Building */}
      <AbsoluteFill
        style={{
          opacity: skylineFade,
          transform: `scale(${cameraPush})`,
          transformOrigin: "50% 82%",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, #E0F2FE 0%, #F8FAFC 55%, #FEF3C7 100%)`,
          }}
        />
        {/* Rising Golden Morning Sun */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 220,
            width: 640,
            height: 640,
            transform: `translate(-50%, ${sunriseRise}px)`,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(245,158,11,0.52) 0%, rgba(254,243,199,0.24) 45%, rgba(254,243,199,0) 72%)`,
          }}
        />

        {/* Vector Light City Skyline + Executive Bank Building */}
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {/* Distant soft slate skyline buildings */}
          <g fill="#CBD5E1" opacity="0.88">
            <rect x="40" y="610" width="110" height="470" />
            <rect x="170" y="540" width="95" height="540" />
            <rect x="285" y="650" width="120" height="430" />
            <rect x="425" y="500" width="105" height="580" />
            <rect x="550" y="590" width="130" height="490" />
            <rect x="1240" y="585" width="125" height="495" />
            <rect x="1385" y="495" width="110" height="585" />
            <rect x="1515" y="635" width="120" height="445" />
            <rect x="1655" y="530" width="100" height="550" />
            <rect x="1775" y="605" width="115" height="475" />
          </g>

          {/* Crisp teal-tinted skyscraper windows */}
          <g fill="#94A3B8" opacity="0.55">
            {[190, 215, 445, 470, 495, 1405, 1435, 1675, 1705].map((wx, idx) => (
              <React.Fragment key={idx}>
                <rect x={wx} y={560 + (idx % 3) * 35} width="12" height="18" rx="2" />
                <rect x={wx} y={620 + (idx % 2) * 35} width="12" height="18" rx="2" />
                <rect x={wx} y={680} width="12" height="18" rx="2" />
              </React.Fragment>
            ))}
          </g>

          {/* Foreground Ground Plane */}
          <rect x="0" y="830" width="1920" height="250" fill="#E2E8F0" />

          {/* Central Bright Architectural Bank Building */}
          <g transform="translate(690, 520)">
            {/* Pediment Roof - Crisp Executive Light Theme */}
            <polygon points="270,0 -20,105 560,105" fill="#CCFBF1" stroke={C.teal} strokeWidth="3.5" />
            {/* Entablature Banner */}
            <rect x="5" y="105" width="530" height="40" fill="#FFFFFF" stroke={C.teal} strokeWidth="2" />
            <text x="270" y="132" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900" letterSpacing="6" fontFamily={FONT}>
              PUBLIC SECTOR BANK
            </text>
            {/* White Marble Facade */}
            <rect x="20" y="145" width="500" height="230" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            {/* 6 Marble Pillars */}
            {[45, 130, 215, 300, 385, 470].map((px) => (
              <rect key={px} x={px} y="150" width="26" height="225" rx="3" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
            ))}
            {/* Warm Golden Entrance Door */}
            <rect x="235" y="255" width="70" height="120" rx="6" fill="#FEF3C7" stroke={C.gold} strokeWidth="2.5" />
            {/* Grand Steps */}
            <rect x="-15" y="375" width="570" height="14" rx="3" fill="#CBD5E1" />
            <rect x="-30" y="389" width="600" height="16" rx="3" fill="#94A3B8" />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Typewriter Hook Line */}
      <div
        style={{
          position: "absolute",
          left: 120,
          right: 120,
          top: titleTrigger ? 46 : 320,
          textAlign: "center",
          transition: "top 0.7s ease",
        }}
      >
        <div
          style={{
            fontSize: titleTrigger ? 30 : 46,
            fontWeight: 900,
            color: C.ink,
            letterSpacing: 0.4,
            transition: "font-size 0.7s ease",
          }}
        >
          {typedText}
          {charsShown < hookText.length && (
            <span style={{ color: C.teal, opacity: Math.floor(f / 12) % 2 === 0 ? 1 : 0 }}>|</span>
          )}
        </div>
      </div>

      {/* Main Hero Title Zoom-In (Clean Bright White Card) */}
      {titleTrigger && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            top: 112,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${titleScale})`,
            opacity: titleOp,
          }}
        >
          <div
            style={{
              background: "rgba(255, 255, 255, 0.96)",
              border: `3px solid ${C.teal}`,
              borderRadius: 28,
              padding: "26px 58px",
              boxShadow: "0 24px 60px rgba(15, 23, 42, 0.14)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: C.teal, letterSpacing: 4, marginBottom: 8 }}>
              COMPLETE PREPARATION PLAYLIST
            </div>
            <div style={{ fontSize: 68, fontWeight: 900, color: C.ink, lineHeight: 1.05, letterSpacing: -1 }}>
              CRACK <span style={{ color: C.gold }}>IBPS PO</span>
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: C.sub, marginTop: 10 }}>
              From <span style={{ color: C.teal }}>Zero</span> to <span style={{ color: C.gold }}>Top Score</span>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
