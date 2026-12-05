import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S23_MasteryGates: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 22);

  const gates = [
    { g: "GATE 1", lvl: "Level 1 Basics (20 Qs)", req: "≥ 18 / 20", show: reached("g2"), act: activeCue === "g2", c: C.teal },
    { g: "GATE 2", lvl: "Level 2 Exam Methods (30 Qs)", req: "≥ 26 / 30", show: reached("g2"), act: activeCue === "g2", c: C.sky },
    { g: "GATE 3", lvl: "Level 3 Tough & '?' (20 Qs)", req: "≥ 16 / 20", show: reached("g3"), act: activeCue === "g3", c: C.gold },
    { g: "GATE 4", lvl: "Level 4 Traps Drill (10 Qs)", req: "≥ 9 / 10", show: reached("g3"), act: activeCue === "g3", c: C.purple },
    { g: "GATE 5", lvl: "15-Min Timed Gate (20 Qs)", req: "≥ 17 / 20", show: reached("g3"), act: activeCue === "g3", c: C.emerald },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      <GlowCard active={activeCue === "g1"} accent={C.teal} style={{ padding: "18px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span style={{ fontSize: 12, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>WORKSHEET GATEKEEPING BEFORE VIDEO 4</span>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 2 }}>
            Pass All 5 Mastery Gates in Your 100-Question Companion Worksheet
          </div>
        </div>
        <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 900, color: "#FFFFFF", background: C.teal, padding: "8px 16px", borderRadius: 10 }}>
          100 VERIFIED Qs
        </span>
      </GlowCard>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
        {gates.map((gt) =>
          gt.show ? (
            <GlowCard key={gt.g} active={gt.act} accent={gt.c} style={{ padding: "18px 16px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}>
              <span style={{ alignSelf: "flex-start", fontSize: 11.5, fontWeight: 900, color: "#FFFFFF", background: gt.c, padding: "4px 10px", borderRadius: 8 }}>{gt.g}</span>
              <div style={{ fontSize: 16, fontWeight: 900, color: C.ink, lineHeight: 1.35 }}>{gt.lvl}</div>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: gt.c, background: C.rowBg, padding: "10px 8px", borderRadius: 10, textAlign: "center", border: `1px solid ${C.border}` }}>
                {gt.req}
              </div>
            </GlowCard>
          ) : (
            <div key={gt.g} />
          )
        )}
      </div>

      {reached("honest_1") && (
        <div style={{ display: "grid", gridTemplateColumns: reached("honest_2") ? "1fr 1fr" : "1fr", gap: 16 }}>
          <GlowCard active={activeCue === "honest_1"} accent={C.gold} style={{ padding: "18px 24px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>MISS A GATE? ZERO PANIC</div>
            <div style={{ fontSize: 17.5, fontWeight: 800, color: C.ink, marginTop: 4 }}>
              Re-watch that exact concept section, practice 2 extra days, and clear the gate cleanly!
            </div>
          </GlowCard>

          {reached("honest_2") && (
            <GlowCard active={activeCue === "honest_2"} emeraldGlow accent={C.emerald} style={{ padding: "18px 24px" }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.emerald }}>COMPLETE EXAM READINESS</div>
              <div style={{ fontSize: 17.5, fontWeight: 800, color: C.ink, marginTop: 4 }}>
              Pair all 5 levels with daily 15-min speed drills + sectional mocks!
              </div>
            </GlowCard>
          )}
        </div>
      )}
    </div>
  );
};
