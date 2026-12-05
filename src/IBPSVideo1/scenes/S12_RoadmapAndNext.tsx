import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S12_RoadmapAndNext: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue } = useSceneTiming(f, 11);

  const months = [
    { m: "MONTH 1", title: "Maths Base + Daily English Habit", desc: "Speed calculation foundation & daily reading", cue: "m123", color: C.teal },
    { m: "MONTH 2", title: "Reasoning Begins", desc: "Mainly puzzles & syllogism", cue: "m123", color: C.sky },
    { m: "MONTH 3", title: "Prelims Mock Tests & Mistake Study", desc: "Take Prelims mocks and analyse every mistake", cue: "m123", color: C.gold },
    { m: "MONTH 4", title: "Mains Topics & Banking Awareness", desc: "DI, advanced reasoning & banking awareness", cue: "m456", color: C.teal },
    { m: "MONTH 5", title: "Mains Mocks + Descriptive Writing", desc: "Mains mock tests & descriptive writing practice", cue: "m456", color: C.sky },
    { m: "MONTH 6", title: "Revision + Current Affairs + Interview", desc: "Full revision, current affairs & interview preparation", cue: "m456", color: C.emerald },
  ];

  const habits = [
    { num: "01", title: "Practice Every Day", desc: "Practice consistently, even for 1 hour daily" },
    { num: "02", title: "Keep a Mistake Notebook", desc: "Write down why you got each question wrong" },
    { num: "03", title: "Take a Weekly Mock Test", desc: "Attempt one mock test every week once basics are ready" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 24, height: "100%", alignItems: "stretch" }}>
      {/* Left: 6-Month Milestone Roadmap */}
      <GlowCard accent={C.teal} style={{ padding: "22px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>6-MONTH PREPARATION PLAN</span>
              <div style={{ fontSize: 25, fontWeight: 900, color: C.ink }}>Step-by-Step Milestone Roadmap</div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 800, color: C.gold, background: C.goldSoft, padding: "5px 12px", borderRadius: 8 }}>
              Adjust as per notification date
            </span>
          </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {months.map((it, idx) => {
                const spr = spring({ frame: f - idx * 6, fps, config: { damping: 14 } });
                const isActive = activeCue === it.cue;
                return (
                  <div
                    key={it.m}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "14px 18px",
                      borderRadius: 12,
                      background: isActive ? C.tealSoft : C.rowBg,
                      border: `1.5px solid ${isActive ? it.color : C.border}`,
                      opacity: spr,
                      transform: `translateY(${(1 - spr) * 18}px)`,
                    }}
                  >
                    <div style={{ minWidth: 88, fontSize: 13, fontWeight: 900, color: it.color, background: `${it.color}18`, padding: "5px 10px", borderRadius: 8, textAlign: "center" }}>
                      {it.m}
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>{it.title}</div>
                      <div style={{ fontSize: 13.5, color: C.sub }}>{it.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
        </div>
      </GlowCard>

      {/* Right Column: 3 Habits + Notebook Task + Video 2 Preview */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, justifyContent: "space-between" }}>
        <GlowCard active={activeCue === "habits_3"} accent={C.gold} style={{ padding: "18px 22px" }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.gold, letterSpacing: 1.2 }}>3 HABITS THAT DECIDE YOUR RESULT</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10 }}>
            {habits.map((h) => (
              <div key={h.num} style={{ display: "flex", alignItems: "center", gap: 12, background: C.rowBg, border: `1px solid ${C.border}`, padding: "10px 14px", borderRadius: 10 }}>
                <span style={{ fontSize: 18, fontWeight: 900, color: C.teal }}>{h.num}</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: C.ink }}>{h.title}</div>
                  <div style={{ fontSize: 13, color: C.sub }}>{h.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </GlowCard>

        {/* Notebook Action Task */}
        <div style={{ background: C.goldSoft, border: `1.5px solid ${C.gold}60`, borderRadius: 16, padding: "14px 20px" }}>
          <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>📝 YOUR FIRST ACTION TASK TODAY</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginTop: 4 }}>
            Write your <span style={{ color: C.gold }}>Target Prelims Score</span> and <span style={{ color: C.teal }}>Start Date</span> on page 1 of your notebook!
          </div>
        </div>

        {/* Video 2 Preview Card */}
        <GlowCard active={activeCue === "v2_preview"} accent={C.teal} style={{ padding: "22px 24px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, background: `linear-gradient(135deg, ${C.tealSoft}, #FFFFFF)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>UP NEXT IN PLAYLIST</span>
            <span style={{ fontSize: 12, fontWeight: 900, color: C.white, background: C.gold, padding: "4px 12px", borderRadius: 6 }}>VIDEO 2</span>
          </div>
          <div style={{ fontSize: 23, fontWeight: 900, color: C.ink, lineHeight: 1.28 }}>
            Calculation Speed: The Secret Foundation of Every Bank Exam
          </div>
          <div style={{ fontSize: 14.5, color: C.sub }}>
            Watch your speed grow step by step across every core topic:
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 2 }}>
            {["Tables", "Squares", "Cubes", "Fractions", "% Shortcuts"].map((tag) => (
              <span key={tag} style={{ fontSize: 13, fontWeight: 800, color: C.ink, background: "#FFFFFF", border: `1.5px solid ${C.teal}55`, padding: "5px 12px", borderRadius: 8 }}>
                {tag}
              </span>
            ))}
          </div>
        </GlowCard>
      </div>
    </div>
  );
};
