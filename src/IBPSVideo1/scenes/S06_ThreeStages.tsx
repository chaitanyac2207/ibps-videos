import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard } from "../ui";

export const S06_ThreeStages: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { activeCue } = useSceneTiming(f, 5);

  const carTargetX =
    activeCue === "road_intro"
      ? 60
      : activeCue === "gate1"
        ? 290
        : activeCue === "gate2"
          ? 770
          : activeCue === "gate3"
            ? 1230
            : 1580;

  const carX = interpolate(f, [0, dur * 0.65], [50, carTargetX], CL);

  const gates = [
    { num: "GATE 1", name: "Prelims Exam", marks: "100 Marks", time: "60 Minutes", tag: "QUALIFYING ONLY", desc: "Marks NOT counted in final merit", cue: "gate1", color: C.sky },
    { num: "GATE 2", name: "Mains Exam", marks: "225 Marks", time: "3 Hrs 10 Mins", tag: "200 Obj + 25 Desc", desc: "200 Obj (160m) + 25 Desc (30m) — decides rank", cue: "gate2", color: C.teal },
    { num: "GATE 3", name: "Interview", marks: "100 Marks", time: "Personality Panel", tag: "~20% WEIGHTAGE", desc: "Mains + Interview decides final selection", cue: "gate3", color: C.gold },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: 18 }}>
      {/* Horizontal 3-Gate Road Track with Moving Car Marker */}
      <GlowCard accent={C.teal} style={{ padding: "22px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>3-STAGE SELECTION HIGHWAY</span>
          <span style={{ fontSize: 14, fontWeight: 800, color: C.gold }}>Final Merit Trophy ⟶ End of Road</span>
        </div>

        <svg viewBox="0 0 1720 110" style={{ width: "100%", height: 100 }}>
          <rect x="20" y="54" width="1660" height="22" rx="11" fill={C.trackBg} />
          <rect x="20" y="59" width={Math.min(1650, carX)} height="12" rx="6" fill={C.teal} />

          {[
            { x: 290, label: "GATE 1: PRELIMS", color: C.sky },
            { x: 770, label: "GATE 2: MAINS", color: C.teal },
            { x: 1230, label: "GATE 3: INTERVIEW", color: C.gold },
            { x: 1610, label: "FINAL MERIT 🏆", color: C.emerald },
          ].map((g) => (
            <g key={g.label}>
              <circle cx={g.x} cy="65" r="14" fill="#FFFFFF" stroke={g.color} strokeWidth="4" />
              <text x={g.x} y="30" textAnchor="middle" fill={g.color} fontSize="14" fontWeight="900">
                {g.label}
              </text>
            </g>
          ))}

          {/* Moving Stylized Car Marker */}
          <g transform={`translate(${Math.min(1565, carX) - 22}, 44)`}>
            <rect x="0" y="8" width="44" height="18" rx="5" fill={C.goldFill} />
            <path d="M 8 8 L 14 0 L 30 0 L 36 8 Z" fill={C.ink} />
            <circle cx="11" cy="28" r="5" fill="#FFFFFF" stroke={C.ink} strokeWidth="2.5" />
            <circle cx="33" cy="28" r="5" fill="#FFFFFF" stroke={C.ink} strokeWidth="2.5" />
          </g>
        </svg>
      </GlowCard>

      {/* Three Gate Detailed Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {gates.map((g) => {
          const isActive = activeCue === g.cue;
          return (
            <GlowCard key={g.num} active={isActive} accent={g.color} style={{ padding: "22px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, fontWeight: 900, color: g.color }}>{g.num}</span>
                <span style={{ fontSize: 12, fontWeight: 800, color: "#FFFFFF", background: g.color, padding: "3px 10px", borderRadius: 8 }}>
                  {g.tag}
                </span>
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 8 }}>{g.name}</div>
              <div style={{ display: "flex", gap: 16, marginTop: 10, fontSize: 18, fontWeight: 900, color: C.gold, fontFamily: MONO }}>
                <span>{g.marks}</span>
                <span style={{ color: C.muted }}>•</span>
                <span style={{ color: C.ink }}>{g.time}</span>
              </div>
              <div style={{ fontSize: 14, color: C.sub, marginTop: 10 }}>{g.desc}</div>
            </GlowCard>
          );
        })}
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, flex: 1 }}>
        <GlowCard active={activeCue === "merit_ratio"} accent={C.gold} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>FINAL MERIT EQUATION (80 : 20 RATIO)</span>
          <div style={{ fontSize: 25, fontWeight: 900, color: C.ink }}>
            Final Merit = <span style={{ color: C.teal }}>Mains (80%)</span> + <span style={{ color: C.gold }}>Interview (20%)</span>
          </div>
          <div style={{ background: C.rowBg, padding: "12px 16px", borderRadius: 10, border: `1px solid ${C.border}`, fontSize: 15, color: C.sub, fontFamily: MONO }}>
            4 Parts Mains + 1 Part Interview — Mains score matters the most!
          </div>
        </GlowCard>

        <GlowCard active={activeCue === "neg_marking"} accent={C.coral} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.coral, letterSpacing: 1.2 }}>NEGATIVE MARKING RULE</span>
            <span style={{ fontSize: 13, fontWeight: 900, color: C.coral }}>−0.25 per Wrong Answer</span>
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.ink }}>
            4 Wrong Answers = 1 Full Correct Mark Lost!
          </div>
          <div style={{ background: C.coralSoft, padding: "12px 16px", borderRadius: 10, fontSize: 15, color: C.ink, fontFamily: MONO }}>
            Objective Sections (Prelims &amp; Mains): <b>−0.25</b> per wrong answer • <b>0 penalty</b> if blank
          </div>
        </GlowCard>
      </div>
    </div>
  );
};
