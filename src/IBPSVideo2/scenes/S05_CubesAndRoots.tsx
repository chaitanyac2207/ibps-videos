import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S05_CubesAndRoots: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 4);

  const inCubes = !reached("what_root");
  const inSqrtConcept = reached("what_root") && !reached("tr1369_s1");
  const inTrace1369 = reached("tr1369_s1") && !reached("cbrt_pairs");
  const inCubeRoot = reached("cbrt_pairs") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_q1");

  const cubes10 = Array.from({ length: 10 }, (_, i) => ({ n: i + 1, cu: (i + 1) ** 3 }));
  const cubes15 = Array.from({ length: 5 }, (_, i) => ({ n: i + 11, cu: (i + 11) ** 3 }));

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inCubes && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <GlowCard active={activeCue === "what_cube"} accent={C.teal} style={{ padding: "18px 26px" }}>
            <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>WHAT IS A CUBE? (n³ = n × n × n)</span>
            <div style={{ fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              Multiply a number 3 times — Essential for Number Series &amp; Roots (1³ to 15³)
            </div>
          </GlowCard>

          {reached("cubes_10") && (
            <GlowCard active={activeCue === "cubes_10"} accent={C.sky} style={{ padding: "16px 20px" }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.sky, marginBottom: 10 }}>GROUP 1 • 1³ TO 10³</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 8 }}>
                {cubes10.map((c) => (
                  <div key={c.n} style={{ padding: "12px 4px", borderRadius: 11, textAlign: "center", background: C.rowBg, border: `1.5px solid ${C.sky}55` }}>
                    <div style={{ fontSize: 12.5, fontWeight: 800, color: C.muted }}>{c.n}³</div>
                    <div style={{ fontFamily: MONO, fontSize: 18.5, fontWeight: 900, color: C.ink }}>{c.cu}</div>
                  </div>
                ))}
              </div>
            </GlowCard>
          )}

          {reached("cubes_15") && (
            <GlowCard active={activeCue === "cubes_15"} accent={C.gold} style={{ padding: "18px 24px" }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.gold, marginBottom: 10 }}>GROUP 2 • 11³ TO 15³ (MAINS &amp; SERIES VIPS!)</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
                {cubes15.map((c) => (
                  <div key={c.n} style={{ padding: "14px 10px", borderRadius: 12, textAlign: "center", background: C.goldSoft, border: `2px solid ${C.gold}` }}>
                    <div style={{ fontSize: 13.5, fontWeight: 900, color: C.gold }}>{c.n}³</div>
                    <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.ink }}>{c.cu.toLocaleString("en-IN")}</div>
                  </div>
                ))}
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {inSqrtConcept && (
        <ConceptStage
          badge="WHAT IS A SQUARE ROOT (√)?"
          title="Square Root Is the Exact Reverse of Squaring"
          meaning="If 7² = 49, then √49 = 7. For big squares, skip long division using the Ending-Digit Pair Rule!"
          accent={C.teal}
          points={[
            { badge: "PAIRS (SUM 10)", text: "Ends 1 ⟶ 1 / 9   |   Ends 4 ⟶ 2 / 8   |   Ends 9 ⟶ 3 / 7   |   Ends 6 ⟶ 4 / 6   |   5 ⟶ 5", visible: reached("sqrt_pairs"), active: activeCue === "sqrt_pairs", tone: "gold" },
          ]}
        />
      )}

      {inTrace1369 && (
        <MathTraceBoard
          tag="SQUARE ROOT • 3-STEP TRACE"
          question="√1,369 = ?"
          tagColor={C.teal}
          greenGlow={reached("tr1369_ans")}
          steps={[
            { label: "STEP 1 • RANGE", expr: "30² = 900  &  40² = 1,600   ⟹   Answer is between 30 and 40", visible: reached("tr1369_s1"), active: activeCue === "tr1369_s1", tone: "teal" },
            { label: "STEP 2 • ENDING", expr: "Ends in 9   ⟹   Must end in 3 or 7   ⟹   Only 33 or 37!", visible: reached("tr1369_s2"), active: activeCue === "tr1369_s2", tone: "gold" },
            { label: "FINAL DECIDER", expr: "Midpoint 35² = 1,225 < 1,369   ⟹   Larger pick: 37 ✓", visible: reached("tr1369_ans"), active: activeCue === "tr1369_ans", isAnswer: true },
          ]}
        />
      )}

      {inCubeRoot && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <GlowCard active={activeCue === "cbrt_pairs"} accent={C.sky} style={{ padding: "20px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.sky }}>WHY CUBE ROOTS (∛) ARE EVEN EASIER</span>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                Unique endings! Only <span style={{ color: C.gold }}>2 ⟷ 8</span> (2³=8, 8³=512) &amp; <span style={{ color: C.teal }}>3 ⟷ 7</span> (3³=27, 7³=343) swap — all others stay identical!
              </div>
            </div>
          </GlowCard>

          {reached("tr6859_s1") && (
            <MathTraceBoard
              tag="CUBE ROOT • 2-STEP TRACE"
              question="∛6,859 = ?"
              tagColor={C.gold}
              greenGlow={reached("tr6859_ans")}
              steps={[
                { label: "STEP 1 • COVER 3", expr: "Cover last 3 digits (859)  ⟶  Remaining 6 lies between 1³ (1) & 2³ (8)  ⟶  Tens = 1", visible: reached("tr6859_s1"), active: activeCue === "tr6859_s1", tone: "teal" },
                { label: "FINAL ANSWER", expr: "Ends in 9 (no swap!)  ⟶  Units = 9   ⟹   Answer: 19 ✓", visible: reached("tr6859_ans"), active: activeCue === "tr6859_ans", isAnswer: true },
              ]}
            />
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
            promptText="1) √2,704 = ?      |      2) ∛3,375 = ?"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_q1"} emeraldGlow={reached("ans_q1")} accent={reached("ans_q1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>√2,704 = ?</div>
              {reached("ans_q1") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  Between 50² &amp; 60², &lt; 55² (3,025), ends 4 ⟶ 52 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_q2"} emeraldGlow={reached("ans_q2")} accent={reached("ans_q2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>∛3,375 = ?</div>
              {reached("ans_q2") && (
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  Cover 375 ⟶ 3 (1³..2³ = 1), ends 5 ⟶ 15 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
