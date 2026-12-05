import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S17_SpecialProducts: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 16);

  const inIntro = !reached("tool1_diff");
  const inTool1 = reached("tool1_diff") && !reached("tool2_concept");
  const inTool2 = reached("tool2_concept") && !reached("tool3_base");
  const inTool3 = reached("tool3_base") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inIntro && (
        <ConceptStage
          badge="3 ONE-LINE MULTIPLICATION TOOLS"
          title="Finish Large 2-Digit Products in 1 Line Instead of 3 Rows"
          meaning="Depending on the pair, pick Difference of Squares, Universal 2-Digit Cross, or Base-100 Gaps!"
          accent={C.teal}
          points={[
            { badge: "ONE BY ONE", text: "Each tool takes center stage with its own algebra proof & clean trace", visible: true, active: true, tone: "teal" },
          ]}
        />
      )}

      {inTool1 && (
        <MathTraceBoard
          tag="TOOL 1 • DIFFERENCE OF SQUARES: (a − b)(a + b) = a² − b²"
          question="46 × 54   |   38 × 42   |   (48² − 42²) ÷ 18"
          tagColor={C.teal}
          greenGlow={reached("tool1_tough")}
          note="Use whenever both numbers sit equal distance around a clean round number!"
          steps={[
            { label: "46 × 54 (mid 50)", expr: "(50 − 4)(50 + 4) = 50² − 4² = 2,500 − 16 = 2,484 ✓", visible: true, active: activeCue === "tool1_diff", tone: "teal" },
            { label: "38 × 42 & TOUGH", expr: "38×42 = 40²−2² = 1,596 ✓     |     (48²−42²)÷18 = 90×6÷18 = 30 ✓", visible: reached("tool1_tough"), active: activeCue === "tool1_tough", isAnswer: true },
          ]}
        />
      )}

      {inTool2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <GlowCard active={activeCue === "tool2_concept"} accent={C.gold} style={{ padding: "18px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>TOOL 2 • UNIVERSAL 2-DIGIT CROSS METHOD</span>
              <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                (10a + b)(10c + d)   ⟹   1. Vertical Units (bd)  ⟶  2. Cross Sum (ad+bc)  ⟶  3. Vertical Tens (ac)
              </div>
            </div>
          </GlowCard>

          {reached("cross_23_s1") && !reached("cross_34") && (
            <MathTraceBoard
              tag="TRACE • 23 × 47 STEP-BY-STEP"
              question="23 × 47 = ?"
              tagColor={C.gold}
              greenGlow={reached("cross_23_ans")}
              steps={[
                { label: "STEP 1 • UNITS", expr: "3 × 7 = 21   ⟶   Write 1, carry 2", visible: reached("cross_23_s1"), active: activeCue === "cross_23_s1", tone: "teal" },
                { label: "STEP 2 • CROSS", expr: "(2×7) + (3×4) = 14 + 12 = 26  + carry 2 = 28   ⟶   Write 8, carry 2", visible: reached("cross_23_s2"), active: activeCue === "cross_23_s2", tone: "gold" },
                { label: "STEP 3 • TENS", expr: "2 × 4 = 8  + carry 2 = 10   ⟹   1,081 ✓", visible: reached("cross_23_ans"), active: activeCue === "cross_23_ans", isAnswer: true },
              ]}
            />
          )}

          {reached("cross_34") && (
            <MathTraceBoard
              tag="FAST CROSS PRACTICE • 34 × 56"
              question="34 × 56 = ?"
              tagColor={C.teal}
              greenGlow
              steps={[
                { label: "UNITS ⟶ CROSS", expr: "4×6 = 24 (write 4, c=2)   ⟶   (18 + 20) + 2 = 40 (write 0, c=4)", visible: true, tone: "teal" },
                { label: "TENS & FINAL", expr: "(3 × 5) + 4 = 19   ⟹   1,904 ✓", visible: true, isAnswer: true },
              ]}
            />
          )}
        </div>
      )}

      {inTool3 && (
        <MathTraceBoard
          tag="TOOL 3 • BASE-100 METHOD (GAPS FROM 100)"
          question="97 × 94   &   104 × 107"
          tagColor={C.sky}
          greenGlow
          note="Proof: (100−a)(100−b) = 100(100−a−b) + ab  ⟶  Cross add/subtract | Multiply gaps!"
          steps={[
            { label: "97 × 94 (−3,−6)", expr: "Cross sub: 97 − 6 = 91   |   Gaps: (−3)×(−6) = 18   ⟹   9,118 ✓", visible: true, tone: "sky" },
            { label: "104 × 107 (+4,+7)", expr: "Cross add: 104 + 7 = 111   |   Gaps: 4 × 7 = 28   ⟹   11,128 ✓", visible: true, isAnswer: true },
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
            promptText="1) 46×54     |     2) 72×46     |     3) 98×96     |     4) 107×109"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {[
              { q: "46 × 54", a: "50²−4² = 2,484 ✓", show: reached("ans_1"), c: C.teal },
              { q: "72 × 46", a: "Cross = 3,312 ✓", show: reached("ans_1"), c: C.gold },
              { q: "98 × 96", a: "94 | 08 = 9,408 ✓", show: reached("ans_4"), c: C.sky },
              { q: "107 × 109", a: "116 | 63 = 11,663 ✓", show: reached("ans_4"), c: C.emerald },
            ].map((it) => (
              <GlowCard key={it.q} active={it.show} emeraldGlow={it.show} accent={it.show ? C.emerald : it.c} style={{ padding: "22px 18px" }}>
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>{it.q}</div>
                {it.show && (
                  <div style={{ fontFamily: MONO, fontSize: 17.5, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 12px", borderRadius: 10, marginTop: 12 }}>
                    {it.a}
                  </div>
                )}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
