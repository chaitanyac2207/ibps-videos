import React from "react";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CountUp, GlowCard } from "../ui";
import { useCurrentFrame } from "remotion";

export const S10_SyllabusHeatmap: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue } = useSceneTiming(f, 9);

  const heatmapRows = [
    { subject: "Reasoning (+ Computer Guides)", prelims: "40 Marks (40%)", mains: "60 Marks (30%)", pLevel: "hot", mLevel: "hot" },
    { subject: "Maths / Data Analysis (DI)", prelims: "30 Marks (30%)", mains: "60 Marks (30%)", pLevel: "gold", mLevel: "gold", isMaths: true },
    { subject: "Banking & General Awareness", prelims: "— (Not in Prelims)", mains: "60 Marks (30%)", pLevel: "cool", mLevel: "hot" },
    { subject: "English (+ Descriptive)", prelims: "30 Marks (30%)", mains: "20 Obj (10%) + 25 Desc", pLevel: "teal", mLevel: "teal" },
  ];

  const getCellStyle = (lvl: string, glowingMaths: boolean) => {
    if (lvl === "gold") {
      return {
        bg: C.goldSoft,
        border: C.gold,
        color: C.gold,
        glow: glowingMaths ? `0 8px 22px ${C.goldGlow}` : "none",
      };
    }
    if (lvl === "hot") {
      return { bg: "#FEF9C3", border: "#EAB308", color: C.ink, glow: "none" };
    }
    if (lvl === "teal") {
      return { bg: C.tealSoft, border: `${C.teal}70`, color: C.ink, glow: "none" };
    }
    return { bg: C.skySoft, border: "#7DD3FC", color: C.sky, glow: "none" };
  };

  const timelineGroups = [
    {
      title: "Learnable in Weeks",
      badge: "FAST WINS",
      color: C.teal,
      cue: "weeks_learn",
      items: ["Computer Aptitude & Shortcuts", "Static GK (Parks, Capitals)", "Syllogism, Blood Relations, Direction"],
    },
    {
      title: "Needs Months",
      badge: "START DAY 1!",
      color: C.gold,
      cue: "months_learn",
      items: ["Maths Calculation Speed & DI", "English Reading Comprehension", "Vocabulary & Editorial Habit"],
    },
    {
      title: "Ongoing Daily (60M in Mains)",
      badge: "DAILY UPDATE",
      color: C.sky,
      cue: "daily_learn",
      items: ["Current Affairs updated daily", "RBI Functions, Circulars & Policy", "Banking & Economy Awareness"],
    },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 24, height: "100%", alignItems: "stretch" }}>
      {/* Left: Heatmap Matrix */}
      <GlowCard active={activeCue === "heatmap" || activeCue === "maths_30pct"} accent={C.gold} style={{ display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 16, padding: "22px 26px" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>SYLLABUS WEIGHTAGE MATRIX</span>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.ink }}>Where the Marks Really Are</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: C.sub }}>
              <span style={{ padding: "3px 8px", borderRadius: 6, background: C.skySoft, color: C.sky, fontWeight: 800 }}>Low</span>
              <span>⟶</span>
              <span style={{ padding: "3px 8px", borderRadius: 6, background: C.goldSoft, color: C.gold, fontWeight: 900 }}>Hot Gold</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 10, marginBottom: 8, fontSize: 12, fontWeight: 800, color: C.muted, padding: "0 10px" }}>
            <span>SUBJECT AREA</span>
            <span style={{ textAlign: "center" }}>PRELIMS (100M)</span>
            <span style={{ textAlign: "center" }}>MAINS OBJ (200M)</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {heatmapRows.map((row) => {
              const pSt = getCellStyle(row.pLevel, Boolean(row.isMaths && activeCue === "maths_30pct"));
              const mSt = getCellStyle(row.mLevel, Boolean(row.isMaths && activeCue === "maths_30pct"));
              return (
                <div key={row.subject} style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 10, alignItems: "center" }}>
                  <div style={{ fontSize: 16.5, fontWeight: 800, color: row.isMaths ? C.gold : C.ink, padding: "18px 14px", background: C.rowBg, borderRadius: 12, border: `1px solid ${C.border}` }}>
                    {row.subject}
                  </div>
                  <div style={{ textAlign: "center", fontSize: 15.5, fontWeight: 800, padding: "18px 10px", borderRadius: 12, background: pSt.bg, border: `1.5px solid ${pSt.border}`, color: pSt.color, boxShadow: pSt.glow, fontFamily: MONO }}>
                    {row.prelims}
                  </div>
                  <div style={{ textAlign: "center", fontSize: 15.5, fontWeight: 800, padding: "18px 10px", borderRadius: 12, background: mSt.bg, border: `1.5px solid ${mSt.border}`, color: mSt.color, boxShadow: mSt.glow, fontFamily: MONO }}>
                    {row.mains}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <GlowCard active={activeCue === "maths_30pct"} accent={C.gold} style={{ padding: "16px 20px", background: C.goldSoft, marginTop: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: C.gold, marginBottom: 4 }}>MATHS IMPACT ACROSS BOTH EXAMS</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 18, fontWeight: 800, color: C.ink }}>
            <span>Prelims: about <CountUp target={30} suffix="%" startFrame={12} /></span>
            <span style={{ color: C.muted }}>•</span>
            <span>Mains DI: about <CountUp target={30} suffix="%" startFrame={18} /></span>
            <span style={{ color: C.teal, fontSize: 14, fontWeight: 800 }}>+ Helps Puzzle Speed!</span>
          </div>
        </GlowCard>
      </GlowCard>

      {/* Right Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, justifyContent: "space-between" }}>
        {timelineGroups.map((g) => {
          const isActive = activeCue === g.cue;
          return (
            <GlowCard key={g.title} active={isActive} accent={g.color} style={{ padding: "18px 22px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 21, fontWeight: 900, color: g.color }}>{g.title}</div>
                  <span style={{ fontSize: 11, fontWeight: 900, color: "#FFFFFF", background: g.color, padding: "3px 10px", borderRadius: 6 }}>
                    {g.badge}
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 15, color: C.sub }}>
                  {g.items.map((it) => (
                    <div key={it}>• {it}</div>
                  ))}
                </div>
              </div>
            </GlowCard>
          );
        })}

        <div style={{ background: C.tealSoft, padding: "12px 18px", borderRadius: 14, border: `1.5px solid ${C.teal}50`, fontSize: 14, fontWeight: 800, color: C.ink }}>
          📌 Clear Study Rule: Start the slow-growing skills (Maths Speed & English) on Day 1!
        </div>
      </div>
    </div>
  );
};
