import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard } from "../ui";

export const S07_PrelimsAnalysis: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue } = useSceneTiming(f, 6);

  const r = 90;
  const circ = 2 * Math.PI * r;
  const drawProg = interpolate(f, [15, 75], [0, 1], CL);

  const reasDash = circ * 0.4 * drawProg;
  const quantDash = circ * 0.3 * drawProg;
  const engDash = circ * 0.3 * drawProg;

  const sections = [
    {
      name: "Reasoning Ability",
      qs: "35 Questions",
      marks: "40 Marks",
      time: "20 Mins",
      speed: "~34 sec/Q",
      target: "21–23 Safe Attempts",
      color: C.teal,
      soft: C.tealSoft,
      cue: "sec_reasoning",
      topics: "Puzzles, Seating, Syllogism, Inequalities, Coding, Blood Relations, Direction, Alpha Series, Data Sufficiency, Input-Output",
    },
    {
      name: "Quantitative Aptitude",
      qs: "35 Questions",
      marks: "30 Marks",
      time: "20 Mins",
      speed: "~34 sec/Q",
      target: "20–23 Safe Attempts",
      color: C.gold,
      soft: C.goldSoft,
      cue: "sec_quant",
      topics: "Simplification, Approx, Series, DI, %, Ratio, Avg, SI & CI, Profit & Loss, TSD, Time & Work, Mensuration, P&C, Prob., Mixtures",
    },
    {
      name: "English Language",
      qs: "30 Questions",
      marks: "30 Marks",
      time: "20 Mins",
      speed: "~40 sec/Q",
      target: "21–24 Safe Attempts",
      color: C.sky,
      soft: C.skySoft,
      cue: "sec_english",
      topics: "Reading Comprehension, Cloze Test, Para Jumbles, Error Spotting, Fillers, Sentence Correction, Vocab, Phrase Replacement",
    },
  ];

  const tips = [
    { num: "TIP 01", title: "Easy Marks First", desc: "Maths: do Simplification, Approximation & Number Series first for quick marks" },
    { num: "TIP 02", title: "1-Minute Cutoff Rule", desc: "Never fight 1 tough question > 1 min — it steals time of 3 easy ones!" },
    { num: "TIP 03", title: "2-Option Elimination", desc: "Guess only when you remove at least 2 options — blind guessing hurts" },
  ];

  const showTopics =
    activeCue === "topics_reasoning" || activeCue === "topics_maths" || activeCue === "topics_english" || activeCue === "tips_3";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.25fr", gap: 24, height: "100%", alignItems: "stretch" }}>
      {/* Left: Animated Donut Chart + Stopwatch Counters + Rules */}
      <GlowCard accent={C.teal} style={{ display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 16, padding: "22px 24px" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>PRELIMS MARKS SPLIT</span>
            <span style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>100 Qs • 100 Marks • 60 Mins</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 22, margin: "14px 0" }}>
            <svg width="230" height="230" viewBox="0 0 240 240" style={{ flexShrink: 0 }}>
              <circle cx="120" cy="120" r={r} fill="none" stroke={C.trackBg} strokeWidth="26" />
              <circle
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke={C.teal}
                strokeWidth="26"
                strokeDasharray={`${reasDash} ${circ}`}
                transform="rotate(-90 120 120)"
              />
              <circle
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke={C.goldFill}
                strokeWidth="26"
                strokeDasharray={`${quantDash} ${circ}`}
                strokeDashoffset={-reasDash}
                transform="rotate(-90 120 120)"
              />
              <circle
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke={C.sky}
                strokeWidth="26"
                strokeDasharray={`${engDash} ${circ}`}
                strokeDashoffset={-(reasDash + quantDash)}
                transform="rotate(-90 120 120)"
              />
              <text x="120" y="114" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">100</text>
              <text x="120" y="138" textAnchor="middle" fill={C.muted} fontSize="13" fontWeight="700">MARKS TOTAL</text>
            </svg>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800 }}>
                <span style={{ color: C.teal }}>● Reasoning</span>
                <span style={{ color: C.ink, fontFamily: MONO }}>40 Marks</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800 }}>
                <span style={{ color: C.gold }}>● Quant (Maths)</span>
                <span style={{ color: C.ink, fontFamily: MONO }}>30 Marks</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 800 }}>
                <span style={{ color: C.sky }}>● English</span>
                <span style={{ color: C.ink, fontFamily: MONO }}>30 Marks</span>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {[
              { lbl: "Reasoning", sp: "~34s / Q", col: C.teal },
              { lbl: "Quant", sp: "~34s / Q", col: C.gold },
              { lbl: "English", sp: "~40s / Q", col: C.sky },
            ].map((sw) => (
              <div
                key={sw.lbl}
                style={{
                  background: C.rowBg,
                  border: `1.5px solid ${sw.col}55`,
                  borderRadius: 12,
                  padding: "10px 10px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 800, color: sw.col }}>⏱️ 20 MINS</div>
                <div style={{ fontSize: 17, fontWeight: 900, color: C.ink, fontFamily: MONO, marginTop: 4 }}>{sw.sp}</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{sw.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
          <div style={{ background: activeCue === "lock_fact" ? C.goldSoft : C.rowBg, padding: "14px 16px", borderRadius: 12, border: `1.5px solid ${activeCue === "lock_fact" ? C.gold : C.border}`, fontSize: 15, color: C.ink, lineHeight: 1.4 }}>
            🔒 <b style={{ color: C.gold }}>20-Min Sectional Lock:</b> Section locks when time ends — cannot go back!
          </div>
          <div style={{ background: activeCue === "cutoff_fact" ? C.coralSoft : C.rowBg, padding: "14px 16px", borderRadius: 12, border: `1.5px solid ${activeCue === "cutoff_fact" ? C.coral : C.border}`, fontSize: 15, color: C.ink, lineHeight: 1.4 }}>
            🚧 <b style={{ color: C.coral }}>Sectional Cut-Off:</b> Must pass minimum cut-off in ALL 3 sections independently.
          </div>
        </div>
      </GlowCard>

      {/* Right */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, justifyContent: "space-between" }}>
        {sections.map((s) => {
          const isSecActive =
            activeCue === s.cue ||
            activeCue === "attempts" ||
            (s.cue === "sec_reasoning" && activeCue === "topics_reasoning") ||
            (s.cue === "sec_quant" && activeCue === "topics_maths") ||
            (s.cue === "sec_english" && activeCue === "topics_english");

          return (
            <GlowCard key={s.name} active={isSecActive} accent={s.color} style={{ padding: "18px 22px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 21, fontWeight: 900, color: s.color }}>{s.name}</div>
                <div style={{ display: "flex", gap: 12, fontSize: 14.5, fontWeight: 800, fontFamily: MONO }}>
                  <span style={{ color: C.ink }}>{s.qs}</span>
                  <span style={{ color: C.gold }}>{s.marks}</span>
                  <span style={{ color: s.color, background: s.soft, padding: "2px 10px", borderRadius: 6 }}>{s.target}</span>
                </div>
              </div>
              <div style={{ fontSize: 14.5, color: showTopics ? C.ink : C.sub, marginTop: 8, lineHeight: 1.45 }}>
                <b style={{ color: s.color }}>Key Topics:</b> {s.topics}
              </div>
            </GlowCard>
          );
        })}

        <GlowCard active={activeCue === "tips_3"} accent={C.gold} style={{ padding: "20px 22px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>3 SMART PRELIMS TIPS</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.teal }}>Maximize Score Under Timer</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {tips.map((tp) => (
              <div
                key={tp.num}
                style={{
                  background: C.rowBg,
                  padding: "16px 16px",
                  borderRadius: 14,
                  border: `1.5px solid ${C.border}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 900, color: C.teal, letterSpacing: 1 }}>{tp.num}</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: C.ink, marginTop: 6 }}>{tp.title}</div>
                <div style={{ fontSize: 14, color: C.sub, marginTop: 8, lineHeight: 1.45 }}>{tp.desc}</div>
              </div>
            ))}
          </div>
        </GlowCard>
      </div>
    </div>
  );
};
