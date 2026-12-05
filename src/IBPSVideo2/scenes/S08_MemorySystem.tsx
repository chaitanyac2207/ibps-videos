import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S08_MemorySystem: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 7);

  const cards = [
    { cue: "make_cards", step: "STEP 01 • MAKE CARDS", title: "Question Front, Answer Back", desc: "Write 19², 3/8, 13³ on paper cards and shuffle randomly — never read lists top-to-bottom.", c: C.teal },
    { cue: "two_piles", step: "STEP 02 • 2-SEC RULE", title: "Done Pile vs Practice Pile", desc: "Answer in < 2 seconds ⟶ Done Pile. Any delay? Keep in Practice Pile until instant!", c: C.gold },
    { cue: "revise_days", step: "STEP 03 • DAY 3 & 7", title: "Spaced Repetition Lock", desc: "Re-test Done Pile on Day 3 and Day 7 to defeat the Forgetting Curve forever.", c: C.sky },
    { cue: "homework", step: "STEP 04 • ACTION", title: "Solve Level 1 (20 Verified Qs)", desc: "Finish Companion Worksheet Level 1 cleanly, then enter Module 2B Fast Methods!", c: C.emerald },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      <GlowCard active={activeCue === "why_forget"} accent={C.coral} style={{ padding: "20px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span style={{ fontSize: 12.5, fontWeight: 900, color: C.coral }}>THE FORGETTING CURVE REALITY</span>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            Read once and forget in 7 days — Lock memory permanently with <span style={{ color: C.teal }}>10 Mins Daily Flashcards!</span>
          </div>
        </div>
        <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 900, color: "#FFFFFF", background: C.teal, padding: "8px 16px", borderRadius: 10 }}>
          10 MIN / DAY
        </span>
      </GlowCard>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {cards.map((cd) =>
          reached(cd.cue) ? (
            <GlowCard key={cd.step} active={activeCue === cd.cue} accent={cd.c} style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: cd.c, padding: "4px 12px", borderRadius: 8 }}>
                {cd.step}
              </span>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>{cd.title}</div>
              <div style={{ fontSize: 16.5, fontWeight: 700, color: C.sub, lineHeight: 1.45 }}>{cd.desc}</div>
            </GlowCard>
          ) : (
            <div key={cd.step} />
          )
        )}
      </div>
    </div>
  );
};
