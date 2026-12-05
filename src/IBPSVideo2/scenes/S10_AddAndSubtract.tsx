import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S10_AddAndSubtract: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 9);

  const inAddConcept = !reached("add_q");
  const inAddTrace = reached("add_q") && !reached("what_jump");
  const inSubStage = reached("what_jump") && !reached("rule_9_10");
  const in910 = reached("rule_9_10") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_all");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inAddConcept && (
        <ConceptStage
          badge="WHAT IS LEFT-TO-RIGHT ADDITION?"
          title="Why Should We Stop Adding From Right-to-Left?"
          meaning="Your brain naturally speaks numbers from Left to Right ('Four thousand five hundred...'). Adding Big-to-Small stops slow paper carrying!"
          accent={C.gold}
          points={[
            { badge: "STEP ORDER", text: "Add Thousands ⟶ Hundreds ⟶ Tens ⟶ Units cleanly in your head", visible: reached("what_l2r"), active: true, tone: "gold" },
          ]}
        />
      )}

      {inAddTrace && (
        <MathTraceBoard
          tag="TRACE 1 • LEFT-TO-RIGHT ADDITION"
          question="4,536 + 2,789 = ?"
          tagColor={C.gold}
          greenGlow={reached("add_ans")}
          steps={[
            { label: "THOUS & HUND", expr: "4,000 + 2,000 = 6,000   |   500 + 700 = 1,200   ⟹   7,200", visible: reached("add_s1"), active: activeCue === "add_s1", tone: "teal" },
            { label: "TENS & FINAL", expr: "30 + 80 = 110 (7,310)   |   6 + 9 = 15   ⟹   7,325 ✓", visible: reached("add_ans"), active: activeCue === "add_ans", isAnswer: true },
          ]}
        />
      )}

      {inSubStage && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <GlowCard active={activeCue === "what_jump"} accent={C.teal} style={{ padding: "20px 26px" }}>
            <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>WHAT IS JUMP-BACK SUBTRACTION?</span>
            <div style={{ fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              Never borrow! Subtract the closest clean zero number first, then add back the tiny extra subtracted!
            </div>
          </GlowCard>

          {reached("sub_q") && (
            <MathTraceBoard
              tag="TRACE 2 • ROUND-NUMBER SUBTRACTION"
              question="6,418 − 2,997 = ?   (Note: 2,997 = 3,000 − 3)"
              tagColor={C.teal}
              greenGlow={reached("sub_ans")}
              steps={[
                { label: "STEP 1 • JUMP", expr: "6,418 − 3,000 = 3,418", visible: reached("sub_ans"), active: true, tone: "teal" },
                { label: "FINAL RESTORE", expr: "3,418 + 3 = 3,421 ✓  (Zero borrowing!)", visible: reached("sub_ans"), active: activeCue === "sub_ans", isAnswer: true },
              ]}
            />
          )}
        </div>
      )}

      {in910 && (
        <MathTraceBoard
          tag="BONUS RULE • 9 & 10 COMPLEMENT TRICK"
          question="9,000 − 4,386 = ?"
          tagColor={C.sky}
          greenGlow
          note="Shortcut (All from 9, Last from 10): Use 10,000 − 4,386 first (5,614), then drop 1,000 ⟶ 4,614!"
          steps={[
            { label: "FROM 10,000", expr: "9−4=5  |  9−3=6  |  9−8=1  |  10−6=4   ⟶   5,614", visible: true, tone: "sky" },
            { label: "FINAL ADJUST", expr: "5,614 − 1,000 = 4,614 ✓   (or (8−4)(9−3)(9−8)(10−6))", visible: true, isAnswer: true },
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
            promptText="1) 4,536 + 2,789   |   2) 9,000 − 4,386   |   3) 6,418 − 2,997"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { q: "4,536 + 2,789", a: "7,325 ✓", c: C.gold },
              { q: "9,000 − 4,386", a: "4,614 ✓", c: C.sky },
              { q: "6,418 − 2,997", a: "3,421 ✓", c: C.teal },
            ].map((it) => (
              <GlowCard key={it.q} active={reached("ans_all")} emeraldGlow={reached("ans_all")} accent={reached("ans_all") ? C.emerald : it.c} style={{ padding: "24px 26px" }}>
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>{it.q}</div>
                {reached("ans_all") && (
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                    = {it.a}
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
