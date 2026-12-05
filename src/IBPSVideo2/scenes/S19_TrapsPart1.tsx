import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard } from "../ui";

type SingleTrap = {
  num: string;
  expr: string;
  wrong: string;
  fix: string;
  why: string;
  showFix: boolean;
};

export const S19_TrapsPart1: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached } = useSceneTiming(f, 18);

  const inIntro = !reached("t1_w");

  let current: SingleTrap | null = null;
  if (reached("t5_w")) {
    current = {
      num: "TRAP 05 OF 10",
      expr: "1/2 + 1/3 = ?",
      wrong: "(1+1) / (2+3) = 2/5 ❌",
      fix: "LCM = 6   ⟶   (3 + 2) / 6 = 5/6 ✓",
      why: "Never add denominators directly when bottoms differ!",
      showFix: reached("t5_r"),
    };
  } else if (reached("t4_w")) {
    current = {
      num: "TRAP 04 OF 10",
      expr: "0.5 × 0.5 = ?",
      wrong: "2.5  or  0.025 ❌",
      fix: "5×5 = 25 with (1+1 = 2 places) ⟶ 0.25 ✓",
      why: "Always count TOTAL digits after decimal points!",
      showFix: reached("t4_r"),
    };
  } else if (reached("t3_w")) {
    current = {
      num: "TRAP 03 OF 10",
      expr: "60 ÷ 6 ÷ 2 = ?",
      wrong: "60 ÷ (6÷2) = 60 ÷ 3 = 20 ❌",
      fix: "Left ⟶ Right: (60 ÷ 6) ÷ 2 = 10 ÷ 2 = 5 ✓",
      why: "Chain division never runs right-to-left!",
      showFix: reached("t3_r"),
    };
  } else if (reached("t2_w")) {
    current = {
      num: "TRAP 02 OF 10",
      expr: "−4²   vs   (−4)²",
      wrong: "Saying −4² = +16 ❌",
      fix: "No bracket: −(4²) = −16 ✓   |   Bracket: (−4)² = +16 ✓",
      why: "Power binds only to 4 unless brackets hold the minus inside!",
      showFix: reached("t2_r"),
    };
  } else if (reached("t1_w")) {
    current = {
      num: "TRAP 01 OF 10",
      expr: "24 ÷ 4 × 3 = ?",
      wrong: "24 ÷ (4×3) = 24 ÷ 12 = 2 ❌",
      fix: "Left ⟶ Right: (24 ÷ 4) × 3 = 6 × 3 = 18 ✓",
      why: "÷ and × have EQUAL power — go left to right!",
      showFix: reached("t1_r"),
    };
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inIntro && (
        <ConceptStage
          badge="MODULE 2C • TRAP SHIELD (TRAPS 1–5)"
          title="Even Prepared Students Lose −0.25 Marks Here — Studied 1 by 1"
          meaning="See ONE trap clearly at a time: first inspect the tempting mistake ❌, then lock in the exact fix ✓!"
          accent={C.teal}
          points={[
            { badge: "ZERO CLUTTER", text: "1 centered focus card per trap so every detail is unmistakable", visible: true, active: true, tone: "teal" },
          ]}
        />
      )}

      {current && (
        <GlowCard
          active
          emeraldGlow={current.showFix}
          accent={current.showFix ? C.emerald : C.coral}
          style={{ padding: "34px 40px", display: "flex", flexDirection: "column", gap: 20 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: MONO, fontSize: 13.5, fontWeight: 900, color: "#FFFFFF", background: current.showFix ? C.emerald : C.coral, padding: "6px 14px", borderRadius: 9 }}>
              {current.num}
            </span>
            <span style={{ fontSize: 16, fontWeight: 800, color: C.sub }}>{current.why}</span>
          </div>

          <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, color: C.ink, textAlign: "center", padding: "6px 0" }}>
            {current.expr}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: current.showFix ? "1fr 1fr" : "1fr", gap: 20 }}>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.coral, background: C.coralSoft, border: `2px solid ${C.coral}55`, padding: "18px 22px", borderRadius: 14, textAlign: "center" }}>
              TEMPTING TRAP: {current.wrong}
            </div>

            {current.showFix && (
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, border: `2px solid ${C.emerald}`, padding: "18px 22px", borderRadius: 14, textAlign: "center" }}>
                EXACT FIX: {current.fix}
              </div>
            )}
          </div>
        </GlowCard>
      )}
    </div>
  );
};
