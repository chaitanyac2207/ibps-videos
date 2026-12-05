import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S03_PercentFractions: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 2);

  const inConcept = !reached("tbl_1");
  const inTable = reached("tbl_1") && !reached("ex1_q");
  const inEx1 = reached("ex1_q") && !reached("ex2_q");
  const inEx2 = reached("ex2_q") && !reached("ex3_q");
  const inEx3 = reached("ex3_q") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  const families = [
    {
      cue: "tbl_1",
      show: reached("tbl_1"),
      title: "GROUP 1 • HALVES & QUARTERS",
      c: C.teal,
      rows: [
        ["50%", "1 / 2"],
        ["25%", "1 / 4"],
        ["75%", "3 / 4"],
        ["125%", "5 / 4  (1 + 1/4)"],
      ],
    },
    {
      cue: "tbl_2",
      show: reached("tbl_2"),
      title: "GROUP 2 • THIRDS & SIXTHS",
      c: C.sky,
      rows: [
        ["33⅓%", "1 / 3"],
        ["66⅔%", "2 / 3"],
        ["16⅔%", "1 / 6"],
        ["8⅓%", "1 / 12"],
      ],
    },
    {
      cue: "tbl_3",
      show: reached("tbl_3"),
      title: "GROUP 3 • EIGHTHS (12.5% BASE)",
      c: C.gold,
      rows: [
        ["12.5%", "1 / 8"],
        ["37.5%", "3 / 8"],
        ["62.5%", "5 / 8"],
        ["87.5%", "7 / 8"],
      ],
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="WHAT IS PERCENTAGE & 'OF'?"
          title="Percentage Literally Means Divide By 100 ('per cent')"
          meaning="X% = X ÷ 100, and the word 'of' always means Multiply (×). Inside fractions, Divide First!"
          accent={C.teal}
          points={[
            { badge: "% = ÷ 100", text: "12.5% = 12.5 / 100  ⟶  100 ÷ 12.5 = 8  ⟶  exactly 1/8!", visible: reached("concept_pct"), active: activeCue === "concept_pct", tone: "teal" },
            { badge: "'of' = ×", text: "12.5% of 640 simply translates to (1 / 8) × 640 = 80", visible: reached("concept_rule"), active: activeCue === "concept_rule", tone: "gold" },
            { badge: "DIVIDE 1ST", text: "Divide by the denominator BEFORE multiplying by the numerator", visible: reached("concept_rule"), active: activeCue === "concept_rule", tone: "emerald" },
          ]}
        />
      )}

      {inTable && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: C.teal, letterSpacing: 1.3 }}>
            NEVER MEMORIZE BLINDLY — LEARN IN 3 CONNECTED FAMILIES
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {families.map((fam) =>
              fam.show ? (
                <GlowCard key={fam.title} active={activeCue === fam.cue} accent={fam.c} style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
                  <span style={{ fontSize: 13, fontWeight: 900, color: fam.c, letterSpacing: 1 }}>{fam.title}</span>
                  <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                    {fam.rows.map(([p, fr]) => (
                      <div key={p} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: C.rowBg, border: `1px solid ${C.border}`, borderRadius: 10, padding: "11px 16px" }}>
                        <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>{p}</span>
                        <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: fam.c }}>= {fr}</span>
                      </div>
                    ))}
                  </div>
                </GlowCard>
              ) : (
                <div key={fam.title} />
              )
            )}
          </div>
        </div>
      )}

      {inEx1 && (
        <MathTraceBoard
          tag="EXAMPLE 1 • FRACTION SWAP"
          question="45% of 360 + 25% of 880 = ?"
          tagColor={C.teal}
          greenGlow={reached("ex1_ans")}
          steps={[
            { label: "STEP 1 • SWAP", expr: "45% = 9/20,  25% = 1/4   ⟶   (9/20 × 360) + (1/4 × 880)", visible: reached("ex1_s1"), active: activeCue === "ex1_s1", tone: "teal" },
            { label: "STEP 2 • DIV 1ST", expr: "(360÷20)×9 = 18×9 = 162   |   880÷4 = 220", visible: reached("ex1_s2"), active: activeCue === "ex1_s2", tone: "gold" },
            { label: "FINAL ANSWER", expr: "162 + 220 = 382  ✓", visible: reached("ex1_ans"), active: activeCue === "ex1_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx2 && (
        <MathTraceBoard
          tag="EXAMPLE 2 • LARGE PERCENTAGES (>100%)"
          question="125% of 640 − 87.5% of 480 = ?"
          tagColor={C.gold}
          greenGlow={reached("ex2_ans")}
          steps={[
            { label: "STEP 1 • SWAP", expr: "125% = 5/4,  87.5% = 7/8   ⟶   (5/4 × 640) − (7/8 × 480)", visible: reached("ex2_s1"), active: activeCue === "ex2_s1", tone: "gold" },
            { label: "STEP 2 • DIV 1ST", expr: "(640÷4)×5 = 160×5 = 800   |   (480÷8)×7 = 60×7 = 420", visible: reached("ex2_s2"), active: activeCue === "ex2_s2", tone: "sky" },
            { label: "FINAL ANSWER", expr: "800 − 420 = 380  ✓", visible: reached("ex2_ans"), active: activeCue === "ex2_ans", isAnswer: true },
          ]}
        />
      )}

      {inEx3 && (
        <MathTraceBoard
          tag="EXAMPLE 3 • EXAM FRACTION SUBTRACTION"
          question="7/8 of 1,200 − 3/8 of 640 = ?"
          tagColor={C.sky}
          greenGlow={reached("ex3_ans")}
          steps={[
            { label: "STEP 1 • DIV 1ST", expr: "(1,200÷8)×7 = 150×7 = 1,050   |   (640÷8)×3 = 80×3 = 240", visible: reached("ex3_s1"), active: activeCue === "ex3_s1", tone: "sky" },
            { label: "FINAL ANSWER", expr: "1,050 − 240 = 810  ✓", visible: reached("ex3_ans"), active: activeCue === "ex3_ans", isAnswer: true },
          ]}
        />
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="Q1: 3/5 of 450 − 2/9 of 360      |      Q2: 16⅔% of 1,200 + 33⅓% of 450"
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>3/5 of 450 − 2/9 of 360</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  270 − 80 = 190 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 8 }}>16⅔% of 1,200 + 33⅓% of 450</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  (1/6 × 1,200) + (1/3 × 450) = 200 + 150 = 350 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
