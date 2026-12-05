import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard } from "../ui";

export const S08_MainsAnalysis: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue } = useSceneTiming(f, 7);

  const barFill = interpolate(f, [15, 110], [0, 1], CL);

  const sections = [
    {
      name: "Reasoning (+ Computer Guides)",
      qs: "40 Qs",
      marks: 60,
      time: "45 Mins",
      pct: (60 / 225) * 100,
      color: C.teal,
      cue: "bar_reasoning",
      zoomCue: "zoom_reas",
      topics: "Complex Puzzles, Double Line-Up, Critical Reasoning, Statement & Course of Action, Coded Inequalities, Input-Output • Computer: Hardware/OS, MS Office, Networking, Database, Cyber Security, Shortcuts (~67s/Q)",
    },
    {
      name: "General / Economy / Banking Awareness",
      qs: "50 Qs",
      marks: 60,
      time: "35 Mins",
      pct: (60 / 225) * 100,
      color: C.sky,
      cue: "bar_ga",
      zoomCue: "zoom_ga",
      topics: "Digital & Financial Awareness, RBI Functions & Circulars, Monetary Policy, SEBI/NABARD/SIDBI, Schemes, Budget, Basel/NPA, IMF/World Bank/ADB, 6-Mo Current Affairs, Static GK (~42s/Q)",
    },
    {
      name: "English Language",
      qs: "40 Qs",
      marks: 20,
      time: "35 Mins",
      pct: (20 / 225) * 100,
      color: C.purple,
      cue: "bar_eng",
      zoomCue: "zoom_eng_desc",
      topics: "Long Reading Comprehension, Cloze Test, Para Jumbles, Error Detection, Sentence Improvement, Phrase Replacement, Fillers, Idioms & Completion (~52s/Q)",
    },
    {
      name: "Data Analysis & Interpretation (DI)",
      qs: "40 Qs",
      marks: 60,
      time: "45 Mins",
      pct: (60 / 225) * 100,
      color: C.gold,
      cue: "bar_di",
      zoomCue: "zoom_di",
      topics: "Bar, Line, Pie, Tables, Caselets, Radar, Missing DI • Adv Maths: Quadratics, Quantity Comparison, Series, Word Problems, P&C, Probability (~67s/Q)",
    },
    {
      name: "Descriptive (Essay + Letter)",
      qs: "2 Qs",
      marks: 25,
      time: "30 Mins",
      pct: (25 / 225) * 100,
      color: C.emerald,
      cue: "bar_desc",
      zoomCue: "zoom_eng_desc",
      topics: "Current Issues Essay + Formal/Informal Letter (Typed on computer — practice target ~35–40 WPM; checked only if Objective cut-off is cleared)",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: 16 }}>
      {/* Top Stacked Bar Chart */}
      <GlowCard accent={C.teal} style={{ padding: "18px 26px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>
              2026 REVISED MAINS • 172 Qs • 225 MARKS • 190 MINS (3 HRS 10 MINS)
            </span>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>
              170 Objective (200M / 160m) + 2 Descriptive (25M / 30m)
            </div>
          </div>
          <div style={{ background: C.goldSoft, color: C.gold, padding: "6px 14px", borderRadius: 10, fontSize: 13, fontWeight: 800, border: `1px solid ${C.gold}40` }}>
            📋 Pattern revised in 2026 • Check official notification
          </div>
        </div>

        {/* Stacked Multi-Color Bar */}
        <div style={{ width: "100%", height: 38, borderRadius: 12, overflow: "hidden", display: "flex", background: C.trackBg }}>
          {sections.map((s) => (
            <div
              key={s.name}
              style={{
                width: `${s.pct * barFill}%`,
                height: "100%",
                background: s.color === C.gold ? C.goldFill : s.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: s.color === C.gold ? C.ink : "#FFFFFF",
                fontWeight: 900,
                fontSize: 14,
                fontFamily: MONO,
                borderRight: "2px solid #FFFFFF",
              }}
            >
              {s.marks}M ({s.time})
            </div>
          ))}
        </div>
      </GlowCard>

      {/* Section Cards Zoom-Through Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, flex: 1 }}>
        {sections.map((s, idx) => {
          const isHighlighted = activeCue === s.cue || activeCue === s.zoomCue;
          return (
            <GlowCard
              key={s.name}
              active={isHighlighted}
              accent={s.color}
              style={{
                padding: "16px 22px",
                gridColumn: idx === 4 ? "1 / span 2" : undefined,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: s.color }}>{s.name}</div>
                <div style={{ fontSize: 16, fontWeight: 900, color: C.gold, fontFamily: MONO }}>
                  {s.qs} • {s.marks} Marks • {s.time}
                </div>
              </div>
              <div style={{ fontSize: 15, color: isHighlighted ? C.ink : C.sub, lineHeight: 1.48 }}>
                {s.topics}
              </div>
            </GlowCard>
          );
        })}
      </div>

      {/* Big Strategic Lesson + Oct 2026 Good Attempts */}
      <GlowCard
        active={activeCue === "mains_60pct" || activeCue === "oct2026_attempts"}
        accent={C.gold}
        style={{
          padding: "14px 24px",
          background: C.goldSoft,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div style={{ fontSize: 17, fontWeight: 900, color: C.ink }}>
          🔑 MAINS LESSON: <span style={{ color: C.teal }}>Reasoning (60) + DI (60) = 120/200</span> • <span style={{ color: C.sky }}>Banking/GA = 60M</span> • English Obj = 20M
        </div>
        <div style={{ fontSize: 14, fontWeight: 900, color: C.gold, fontFamily: MONO, whiteSpace: "nowrap" }}>
          Oct '26 Guides: Reas 15–20 | GA 16–20 | Eng 22–25 | DI 12–16
        </div>
      </GlowCard>
    </div>
  );
};
