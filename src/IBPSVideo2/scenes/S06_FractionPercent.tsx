import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, PauseTryBar } from "../ui";

export const S06_FractionPercent: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 5);

  const inConcept = !reached("tbl_g1");
  const inTable = reached("tbl_g1") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  const groups = [
    {
      cue: "tbl_g1",
      title: "GROUP 1 • UNIT FRACTIONS (1/2 – 1/10)",
      c: C.teal,
      rows: [
        ["1/2", "50%"], ["1/3", "33.33%"], ["1/4", "25%"], ["1/5", "20%"], ["1/6", "16.67%"],
        ["1/7", "14.29%"], ["1/8", "12.5%"], ["1/9", "11.11%"], ["1/10", "10%"],
      ],
    },
    {
      cue: "tbl_g2",
      title: "GROUP 2 • EXTENDED BASE (1/11 – 1/20)",
      c: C.sky,
      rows: [
        ["1/11", "9.09%"], ["1/12", "8.33%"], ["1/13", "7.69%"], ["1/14", "7.14%"], ["1/15", "6.67%"],
        ["1/16", "6.25%"], ["1/17", "5.88%"], ["1/18", "5.55%"], ["1/19", "5.26%"], ["1/20", "5%"],
      ],
    },
    {
      cue: "tbl_mult",
      title: "GROUP 3 • EXAM FAVORITE MULTIPLES",
      c: C.gold,
      rows: [
        ["2/3", "66.67%"], ["3/4", "75%"], ["3/8", "37.5%"],
        ["5/8", "62.5%"], ["7/8", "87.5%"], ["5/6", "83.33%"],
      ],
    },
    {
      cue: "tbl_sev",
      title: "GROUP 4 • SEVENTHS CYCLIC PATTERN",
      c: C.emerald,
      rows: [
        ["2/7", "28.57%"], ["3/7", "42.86%"], ["4/7", "57.14%"],
        ["5/7", "71.43%"], ["6/7", "85.71%"], ["Base", "14.2857% × k"],
      ],
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="WHY CONVERT FRACTIONS ⟷ PERCENTAGES?"
          title="Turn Ugly Decimals Like 16.67% Into Instant Clean Fractions"
          meaning="Computing 16.67% of 360 takes 20s on paper. Recognizing 16.67% = 1/6 gives 360 ÷ 6 = 60 in 1 second!"
          accent={C.gold}
          points={[
            { badge: "WHERE FROM?", text: "Every percentage value = 100 ÷ Denominator   ⟶   Example: 1/8 = 100 ÷ 8 = 12.5%!", visible: reached("why_pct"), active: activeCue === "why_pct", tone: "teal" },
            { badge: "ZERO WORRY", text: "Ever forget a value during the exam? Just divide 100 by the bottom number!", visible: reached("why_pct"), tone: "gold" },
          ]}
        />
      )}

      {inTable && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {groups.map((grp) =>
            reached(grp.cue) ? (
              <GlowCard key={grp.title} active={activeCue === grp.cue} accent={grp.c} style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontSize: 12.5, fontWeight: 900, color: grp.c, letterSpacing: 1 }}>{grp.title}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                  {grp.rows.map(([fr, pct]) => (
                    <div key={fr} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: C.rowBg, border: `1px solid ${C.border}`, borderRadius: 9, padding: "7px 12px", fontFamily: MONO }}>
                      <span style={{ fontSize: 16, fontWeight: 900, color: C.ink }}>{fr}</span>
                      <span style={{ fontSize: 16, fontWeight: 900, color: grp.c }}>{pct}</span>
                    </div>
                  ))}
                </div>
              </GlowCard>
            ) : (
              <div key={grp.title} />
            )
          )}
        </div>
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="1) 7/16 as %      |      2) 3/8 of 640      |      3) Bigger: 5/9 vs 4/7"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>7/16 as % = ?</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  7 × 6.25% = 43.75% ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.sky} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>3/8 of 640 = ?</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  (640 ÷ 8) × 3 = 240 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_3"} emeraldGlow={reached("ans_3")} accent={reached("ans_3") ? C.emerald : C.gold} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>QUESTION 3</span>
              <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 8 }}>Bigger: 5/9 vs 4/7?</div>
              {reached("ans_3") && (
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  Cross: 5×7 (35) vs 4×9 (36) ⟶ 4/7 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
