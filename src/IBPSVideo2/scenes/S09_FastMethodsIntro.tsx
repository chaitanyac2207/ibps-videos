import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S09_FastMethodsIntro: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 8);

  const inRecall = !reached("m_12");
  const inPowers = reached("m_12");

  const recalls = [
    { q: "17² = ?", a: "289 ✓", c: C.teal },
    { q: "∛1,728 = ?", a: "12 ✓", c: C.sky },
    { q: "1/8 as % = ?", a: "12.5% ✓", c: C.gold },
  ];

  const powers = [
    { cue: "m_12", t: "POWERS 1 & 2", title: "Left-to-Right Add/Sub & Friendly Multiply", desc: "Break paper carry habits; turn 5, 25, 125, 9 & 99 into zero-math!", c: C.teal },
    { cue: "m_34", t: "POWERS 3 & 4", title: "2-Second Multiply by 11 & Reverse Division", desc: "Neighbor-sum rule + instant ÷5, ÷25, and ÷0.75 flips.", c: C.sky },
    { cue: "m_5", t: "POWER 5 • LOGIC FIRST", title: "3 Golden Percentage Hacks", desc: "A% of B = B% of A swap, 10%+1% blocks & fraction cuts — every reason explained!", c: C.gold },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      {inRecall && (
        <GlowCard active accent={C.teal} style={{ padding: "28px 34px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13.5, fontWeight: 900, color: C.teal, letterSpacing: 1.3 }}>MODULE 2B • 3-SECOND 2A WARM-UP RECALL</span>
            <span style={{ fontSize: 15, fontWeight: 800, color: C.sub }}>Test your flashcards silently</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {recalls.map((rc) => (
              <GlowCard key={rc.q} active={!reached("recall_a")} emeraldGlow={reached("recall_a")} accent={reached("recall_a") ? C.emerald : rc.c} style={{ padding: "24px 26px" }}>
                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>{rc.q}</div>
                {reached("recall_a") ? (
                  <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{rc.a}</div>
                ) : (
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.muted, marginTop: 10 }}>Recall in &lt; 2 seconds...</div>
                )}
              </GlowCard>
            ))}
          </div>
        </GlowCard>
      )}

      {inPowers && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
          {powers.map((pw) =>
            reached(pw.cue) ? (
              <GlowCard key={pw.t} active={activeCue === pw.cue} accent={pw.c} style={{ padding: "28px 28px", display: "flex", flexDirection: "column", gap: 12 }}>
                <span style={{ alignSelf: "flex-start", fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: pw.c, padding: "5px 12px", borderRadius: 8 }}>{pw.t}</span>
                <div style={{ fontSize: 25, fontWeight: 900, color: C.ink, lineHeight: 1.25 }}>{pw.title}</div>
                <div style={{ fontSize: 17, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>{pw.desc}</div>
              </GlowCard>
            ) : (
              <div key={pw.t} />
            )
          )}
        </div>
      )}
    </div>
  );
};
