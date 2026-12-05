import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S16_Bridge3C: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 15);

  const cards = [
    {
      cue: "done_1",
      tag: "COMPLETED • PART 3B",
      title: "Approximation Toolkit Unlocked",
      body: "Friendly rounding, Root gap shortcut, Error balance & Option-gap scan.",
      c: C.emerald,
    },
    {
      cue: "done_2",
      tag: "ACTION ITEM • WORKSHEET",
      title: "Timed Level 5 Drill",
      body: "Solve the 8 Approximation problems in Companion Worksheet Level 5 under 4 mins.",
      c: C.sky,
    },
    {
      cue: "next_3c",
      tag: "ENTERING • MODULE 3C (MAINS)",
      title: "Advanced Chains & Full Trap Shield",
      body: "Fractional powers, Surds, '+/−' Fence Long Chains, 2-step '?' & 10 Traps.",
      c: C.gold,
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
        {cards.map((cd) =>
          reached(cd.cue) ? (
            <GlowCard key={cd.tag} active={activeCue === cd.cue} emeraldGlow={cd.cue === "next_3c"} accent={cd.c} style={{ padding: "30px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ alignSelf: "flex-start", fontFamily: MONO, fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: cd.c, padding: "5px 12px", borderRadius: 9 }}>
                {cd.tag}
              </span>
              <div style={{ fontSize: 27, fontWeight: 900, color: C.ink, lineHeight: 1.25 }}>{cd.title}</div>
              <div style={{ fontSize: 17.5, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>{cd.body}</div>
            </GlowCard>
          ) : (
            <div key={cd.tag} />
          )
        )}
      </div>
    </div>
  );
};
