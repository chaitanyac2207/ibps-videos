import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, MathTraceBoard } from "../ui";

export const S19_LongChains: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 18);

  const inConcept = !reached("c1_q");
  const inC1 = reached("c1_q") && !reached("c2_q");
  const inC2 = reached("c2_q") && !reached("c3_q");
  const inC3 = reached("c3_q") && !reached("c4_ans");
  const inC4 = reached("c4_ans") && !reached("c5_ans");
  const inC5 = reached("c5_ans");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="MAINS SKILL • THE '+ AND − FENCE METHOD'"
          title="Every '+' and '−' Sign Is a Fence Dividing Long Chains Into Small Islands"
          meaning="Multiplication and Division NEVER jump over a + or − fence! Collapse each isolated pocket into 1 small number first."
          accent={C.teal}
          points={[
            { badge: "STEP 1 • SLICE", text: "Draw mental walls at every top-level + and − sign (outside brackets)", visible: reached("concept_fence"), active: true, tone: "teal" },
            { badge: "STEP 2 • COLLAPSE", text: "Solve each independent block down to a tiny single number, then add/subtract at the end!", visible: reached("concept_fence"), tone: "gold" },
          ]}
        />
      )}

      {inC1 && (
        <MathTraceBoard
          tag="CHAIN 1 • '+' FENCE SPLIT"
          question="2,430 ÷ 18 × 0.4   |+|   30% of 250 = ?"
          tagColor={C.teal}
          greenGlow={reached("c1_ans")}
          steps={[
            { label: "COLLAPSE BLOCKS", expr: "Block 1: (2,430 ÷ 18) × 0.4 = 135 × 0.4 = 54   |   Block 2: 30% of 250 = 75", visible: reached("c1_s1"), active: activeCue === "c1_s1", tone: "teal" },
            { label: "FINAL COMBINE", expr: "54 + 75 = 129  ✓", visible: reached("c1_ans"), active: activeCue === "c1_ans", isAnswer: true },
          ]}
        />
      )}

      {inC2 && (
        <MathTraceBoard
          tag="CHAIN 2 • '−' FENCE SPLIT"
          question="7/9 of 1,350   |−|   5/6 of 840 = ?"
          tagColor={C.sky}
          greenGlow={reached("c2_ans")}
          steps={[
            { label: "COLLAPSE & SUB", expr: "Left: (1,350÷9)×7 = 150×7 = 1,050   |   Right: (840÷6)×5 = 140×5 = 700   ⟹   350 ✓", visible: reached("c2_ans"), active: activeCue === "c2_ans", isAnswer: true },
          ]}
        />
      )}

      {inC3 && (
        <MathTraceBoard
          tag="CHAIN 3 • 'OF' INSIDE 'OF' (NEVER ADD %!)"
          question="20% of 50% of 400 = ?"
          tagColor={C.coral}
          greenGlow={reached("c3_ans")}
          note="TRAP GUARD: 20% of 50% is NEVER 20% + 50% = 70%! Step cleanly from right to left."
          steps={[
            { label: "STEP 1 & ANSWER", expr: "50% of 400 = 200   ⟹   20% of 200 = 40  ✓", visible: reached("c3_ans"), active: activeCue === "c3_ans", isAnswer: true },
          ]}
        />
      )}

      {inC4 && (
        <MathTraceBoard
          tag="CHAIN 4 • DENOMINATOR BRACKET FRACTIONS"
          question="1 ÷ (1/2 + 1/3) = ?"
          tagColor={C.gold}
          greenGlow={reached("c4_ans")}
          steps={[
            { label: "LCM & INVERT", expr: "1/2 + 1/3 = 5/6   ⟹   1 ÷ (5/6) flips to 6/5 = 1.2  ✓", visible: reached("c4_ans"), active: activeCue === "c4_ans", isAnswer: true },
          ]}
        />
      )}

      {inC5 && (
        <MathTraceBoard
          tag="CHAIN 5 • LEVEL 5 % MENTAL SPEED"
          question="24% of 850   |+|   18.5% of 400 = ?"
          tagColor={C.emerald}
          greenGlow={reached("c5_ans")}
          steps={[
            { label: "MENTAL BLOCKS", expr: "(8.5 × 24 = 204)  +  (18.5 × 4 = 74)   =   278  ✓", visible: reached("c5_ans"), active: activeCue === "c5_ans", isAnswer: true },
          ]}
        />
      )}
    </div>
  );
};
