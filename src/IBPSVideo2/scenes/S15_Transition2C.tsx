import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S15_Transition2C: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 14);

  const cards = [
    { cue: "done_2b", tag: "COMPLETED • PART 2B", title: "Speed Already Doubled", desc: "Left-to-right add, Base swaps (5/25/125/9/99), ×11, Fast Div & % Hacks locked.", c: C.emerald },
    { cue: "homework", tag: "ACTION ITEM • WORKSHEET", title: "Practice Level 2 (30 Qs)", desc: "Solve 10 questions per day & record every slip in your Mistake Notebook.", c: C.sky },
    { cue: "next_2c", tag: "ENTERING • MODULE 2C", title: "Fast Squares, Cross Multiply & 10 Traps", desc: "Unlock 3s squaring above 30, 1-line products, Digit-Sum checks & Trap Guard!", c: C.gold },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
        {cards.map((cd) =>
          reached(cd.cue) ? (
            <GlowCard key={cd.tag} active={activeCue === cd.cue} emeraldGlow={cd.cue === "next_2c"} accent={cd.c} style={{ padding: "30px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ alignSelf: "flex-start", fontFamily: MONO, fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: cd.c, padding: "5px 12px", borderRadius: 9 }}>
                {cd.tag}
              </span>
              <div style={{ fontSize: 27, fontWeight: 900, color: C.ink, lineHeight: 1.25 }}>{cd.title}</div>
              <div style={{ fontSize: 17.5, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>{cd.desc}</div>
            </GlowCard>
          ) : (
            <div key={cd.tag} />
          )
        )}
      </div>
    </div>
  );
};
