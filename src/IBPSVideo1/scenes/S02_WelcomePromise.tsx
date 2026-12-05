import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { useSceneTiming } from "../timing";
import { CL, GlowCard } from "../ui";

export const S02_WelcomePromise: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue } = useSceneTiming(f, 1);

  const cards = [
    { level: "LEVEL 1", title: "Basic", desc: "Start from 0% with simple everyday logic", icon: "🌱", cue: "lvl1", color: C.teal, soft: C.tealSoft },
    { level: "LEVEL 2", title: "Medium", desc: "Prelims standard exam questions step by step", icon: "📘", cue: "lvl2", color: C.sky, soft: C.skySoft },
    { level: "LEVEL 3", title: "Advanced", desc: "Mains high-level multi-concept problems", icon: "🚀", cue: "lvl3", color: C.gold, soft: C.goldSoft },
    { level: "LEVEL 4", title: "Exam Traps", desc: "Spot negative-marking traps & bypass them", icon: "🛡️", cue: "lvl4", color: C.coral, soft: C.coralSoft },
  ];

  const playlistPreview = [
    { num: "V1", label: "Exam Guide & Syllabus", active: true },
    { num: "V2", label: "Calculation Speed" },
    { num: "V3", label: "Simplification & Approximation" },
    { num: "V4", label: "Core Arithmetic" },
    { num: "V5", label: "DI & Mains Maths" },
    { num: "V6", label: "Interview Mastery" },
  ];

  const goals = [
    { num: "01", title: "IBPS PO Exam & Eligibility", desc: "Participating banks, SBI difference & graduate rules" },
    { num: "02", title: "Job Role & Monthly Salary", desc: "Scale I to VII career ladder, payslip & perks" },
    { num: "03", title: "Full Syllabus Mark Analysis", desc: "Prelims, Mains & Interview weightage breakdown" },
    { num: "04", title: "Should Maths Come First?", desc: "Clear study priority & 6-month action roadmap" },
  ];

  const journeyProgress = interpolate(f, [20, dur * 0.72], [12, 100], CL);
  const showGoals = activeCue === "goals_4";

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: 18 }}>
      {/* Top 4 Level Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {cards.map((c, idx) => {
          const spr = spring({ frame: f - idx * 8, fps, config: { damping: 14 } });
          const isActive = activeCue === c.cue;
          return (
            <GlowCard
              key={c.title}
              active={isActive}
              accent={c.color}
              style={{
                padding: "22px 22px",
                transform: `translateX(${interpolate(spr, [0, 1], [60, 0], CL)}px) scale(${isActive ? 1.03 : 1})`,
                opacity: spr,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: 200,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span style={{ fontSize: 34 }}>{c.icon}</span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: c.color,
                      background: c.soft,
                      padding: "4px 10px",
                      borderRadius: 8,
                    }}
                  >
                    {c.level}
                  </span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.ink }}>{c.title}</div>
                <div style={{ fontSize: 15, color: C.sub, marginTop: 6, lineHeight: 1.45 }}>{c.desc}</div>
              </div>
            </GlowCard>
          );
        })}
      </div>

      {/* Level 5 Speed Mastery Banner */}
      <GlowCard
        active={activeCue === "lvl5"}
        accent={C.gold}
        style={{
          padding: "14px 26px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: activeCue === "lvl5" ? C.goldSoft : C.card,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 28 }}>⚡</span>
          <div>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>LEVEL 5 • FINAL STEP IN EVERY TOPIC</span>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.ink }}>
              Speed Without Losing Accuracy — Practical Shortcuts That Work Under Timer
            </div>
          </div>
        </div>
        <div style={{ fontSize: 15, fontWeight: 800, color: C.teal, background: C.tealSoft, padding: "8px 16px", borderRadius: 10 }}>
          Zero ⟶ Exam Topper
        </div>
      </GlowCard>

      {/* Bottom Area: "Your Journey" Timeline vs Today's 4 Goals */}
      {!showGoals ? (
        <GlowCard accent={C.teal} style={{ padding: "26px 28px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-evenly", gap: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>YOUR JOURNEY • PLAYLIST TIMELINE</span>
            <span style={{ fontSize: 14, color: C.sub, fontWeight: 600 }}>Follow every video in exact order</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 16 }}>
            {playlistPreview.map((v) => (
              <div
                key={v.num}
                style={{
                  background: v.active ? C.tealSoft : C.rowBg,
                  border: `1.5px solid ${v.active ? C.teal : C.border}`,
                  borderRadius: 16,
                  padding: "24px 14px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 900, color: v.active ? C.gold : C.teal }}>{v.num}</div>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: C.ink, lineHeight: 1.35 }}>{v.label}</div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 800, color: C.gold, marginBottom: 6 }}>
              <span>YOUR JOURNEY</span>
              <span>{Math.round(journeyProgress)}% COMPLETE ROADMAP</span>
            </div>
            <div style={{ width: "100%", height: 12, background: C.trackBg, borderRadius: 8, overflow: "hidden" }}>
              <div
                style={{
                  width: `${journeyProgress}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${C.teal}, ${C.goldFill})`,
                  borderRadius: 8,
                }}
              />
            </div>
          </div>
        </GlowCard>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, flex: 1 }}>
          {goals.map((g, i) => (
            <GlowCard key={g.num} active accent={i % 2 === 0 ? C.teal : C.gold} style={{ padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.gold }}>{g.num}</div>
              <div style={{ fontSize: 19, fontWeight: 800, color: C.ink, marginTop: 6 }}>{g.title}</div>
              <div style={{ fontSize: 14, color: C.sub, marginTop: 6, lineHeight: 1.4 }}>{g.desc}</div>
            </GlowCard>
          ))}
        </div>
      )}
    </div>
  );
};
