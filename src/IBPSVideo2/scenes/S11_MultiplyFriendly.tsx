import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S11_MultiplyFriendly: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 10);

  const inConcept = !reached("tr_5");
  const inTricks = reached("tr_5") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  const pills = [
    { cue: "tr_5", t: "×5 = ×10 ÷ 2", c: C.teal },
    { cue: "tr_25", t: "×25 = ×100 ÷ 4", c: C.sky },
    { cue: "tr_125", t: "×125 = ×1,000 ÷ 8", c: C.gold },
    { cue: "tr_9", t: "×9 = ×10 − N", c: C.purple },
    { cue: "tr_99", t: "×99 = ×100 − N", c: C.emerald },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      {inConcept && (
        <ConceptStage
          badge="WHAT IS A FRIENDLY BASE SWAP?"
          title="Swap Awkward Multipliers For Clean 10, 100 & 1,000 Partners"
          meaning="Numbers like 5, 25, 125 and 9, 99 sit right next to 10, 100, and 1,000 — turn multiplying into effortless halving or subtracting!"
          accent={C.teal}
          points={[
            { badge: "ZEROES FAMILY", text: "5 = 10÷2   |   25 = 100÷4   |   125 = 1,000÷8", visible: true, active: true, tone: "teal" },
            { badge: "NINE FAMILY", text: "9 = 10 − 1   |   99 = 100 − 1   |   999 = 1,000 − 1", visible: true, tone: "gold" },
          ]}
        />
      )}

      {inTricks && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
            {pills.map((p) =>
              reached(p.cue) ? (
                <div key={p.cue} style={{ padding: "12px 10px", borderRadius: 12, textAlign: "center", fontFamily: MONO, fontSize: 15, fontWeight: 900, background: activeCue === p.cue ? p.c : "#FFFFFF", color: activeCue === p.cue ? "#FFFFFF" : p.c, border: `2px solid ${p.c}` }}>
                  {p.t}
                </div>
              ) : (
                <div key={p.cue} />
              )
            )}
          </div>

          {activeCue === "tr_5" && (
            <MathTraceBoard
              tag="TRICK 1 • MULTIPLY BY 5 (×10 ÷ 2)"
              question="64 × 5   &   72 × 5"
              tagColor={C.teal}
              greenGlow
              steps={[
                { label: "64 × 5", expr: "640 ÷ 2  =  320 ✓", visible: true, tone: "teal" },
                { label: "72 × 5", expr: "720 ÷ 2  =  360 ✓", visible: true, isAnswer: true },
              ]}
            />
          )}

          {activeCue === "tr_25" && (
            <MathTraceBoard
              tag="TRICK 2 • MULTIPLY BY 25 (×100 ÷ 4)"
              question="52 × 25   &   44 × 25"
              tagColor={C.sky}
              greenGlow
              steps={[
                { label: "52 × 25", expr: "5,200 ÷ 4  =  1,300 ✓", visible: true, tone: "sky" },
                { label: "44 × 25", expr: "4,400 ÷ 4  =  1,100 ✓", visible: true, isAnswer: true },
              ]}
            />
          )}

          {activeCue === "tr_125" && (
            <MathTraceBoard
              tag="TRICK 3 • MULTIPLY BY 125 (×1,000 ÷ 8)"
              question="88 × 125 = ?"
              tagColor={C.gold}
              greenGlow
              note="Zero pen needed because 125 × 8 = 1,000!"
              steps={[
                { label: "DIV BY 8", expr: "88,000 ÷ 8  =  11,000 ✓", visible: true, isAnswer: true },
              ]}
            />
          )}

          {activeCue === "tr_9" && (
            <MathTraceBoard
              tag="TRICK 4 • MULTIPLY BY 9 (×10 − N)"
              question="73 × 9   &   48 × 9"
              tagColor={C.purple}
              greenGlow
              steps={[
                { label: "73 × 9", expr: "730 − 73  =  657 ✓", visible: true, tone: "teal" },
                { label: "48 × 9", expr: "480 − 48  =  432 ✓", visible: true, isAnswer: true },
              ]}
            />
          )}

          {activeCue === "tr_99" && (
            <MathTraceBoard
              tag="TRICK 5 • ×99 & ×999"
              question="67 × 99   &   999 × 17"
              tagColor={C.emerald}
              greenGlow
              steps={[
                { label: "67 × 99", expr: "6,700 − 67  =  6,633 ✓", visible: true, tone: "gold" },
                { label: "999 × 17", expr: "17,000 − 17  =  16,983 ✓  (Mains Speed!)", visible: true, isAnswer: true },
              ]}
            />
          )}
        </>
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="1) 88 × 125 = ?      |      2) 73 × 9 = ?      |      3) 67 × 99 = ?"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.gold} style={{ padding: "22px 24px" }}>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>88 × 125 = ?</div>
              {reached("ans_1") && <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>88,000 ÷ 8 = 11,000 ✓</div>}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.teal} style={{ padding: "22px 24px" }}>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>73 × 9 = ?</div>
              {reached("ans_2") && <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>730 − 73 = 657 ✓</div>}
            </GlowCard>

            <GlowCard active={activeCue === "ans_3"} emeraldGlow={reached("ans_3")} accent={reached("ans_3") ? C.emerald : C.sky} style={{ padding: "22px 24px" }}>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>67 × 99 = ?</div>
              {reached("ans_3") && <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>6,700 − 67 = 6,633 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
