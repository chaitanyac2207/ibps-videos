import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard } from "../ui";

export const S13_OptionGapLastDigit: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 12);

  const inGapConcept = !reached("ld_q");
  const inLastDigit = reached("ld_q");

  const ldOptions = [
    { l: "A", v: "1,590", end: "0", ok: false },
    { l: "B", v: "1,591", end: "1", ok: true },
    { l: "C", v: "1,622", end: "2", ok: false },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inGapConcept && (
        <ConceptStage
          badge="RULE 4 • OPTION GAP INTELLIGENCE"
          title="Always Scan the 4 Options for 1 Second BEFORE Calculating"
          meaning="The distance between options decides whether you can round roughly (for speed) or tightly (for safety)."
          accent={C.teal}
          points={[
            { badge: "WIDE GAP (≥10)", text: "365, 375, 385, 395  ⟶  Standard whole rounding locks the winner in 15s!", visible: reached("wide"), active: activeCue === "wide", tone: "emerald" },
            { badge: "TIGHT GAP (1–2)", text: "387, 388, 389, 391  ⟶  NEVER rough-round! Use 0.5 accuracy or UP/DOWN balance.", visible: reached("tight"), active: activeCue === "tight", tone: "coral" },
          ]}
        />
      )}

      {inLastDigit && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <GlowCard active accent={C.gold} style={{ padding: "18px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.gold, padding: "4px 12px", borderRadius: 8 }}>
                RULE 5 • LAST-DIGIT CHECK (EXACT SIMPLIFICATION ONLY!)
              </span>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                Never use Last-Digit on Approximation! Use it on Exact sums with distinct ending digits.
              </div>
            </div>
          </GlowCard>

          <MathTraceBoard
            tag="EXAMPLE • 2-SECOND UNIT DIGIT WIN"
            question="37 × 43 = ?     Options: A) 1,590   |   B) 1,591   |   C) 1,622"
            tagColor={C.teal}
            greenGlow={reached("ld_ans")}
            steps={[
              { label: "STEP 1 • ENDINGS", expr: "Last digits only:  7 × 3 = 21   ⟹   Exact answer MUST end in 1!", visible: reached("ld_s1"), active: activeCue === "ld_s1", tone: "teal" },
              { label: "FINAL PICK", expr: "Only Option B (1,591) ends in 1   ⟹   1,591 ✓  (2 seconds!)", visible: reached("ld_ans"), active: activeCue === "ld_ans", isAnswer: true },
            ]}
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {ldOptions.map((opt) => {
              const win = reached("ld_ans") && opt.ok;
              return (
                <div
                  key={opt.l}
                  style={{
                    background: win ? C.emeraldSoft : "#FFFFFF",
                    border: `2px solid ${win ? C.emerald : C.border}`,
                    borderRadius: 14,
                    padding: "14px 20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    boxShadow: win ? `0 0 14px ${C.emeraldGlow}` : undefined,
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 900, color: win ? C.emerald : C.muted }}>OPT {opt.l}</span>
                  <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: win ? C.emerald : C.ink }}>
                    {opt.v}{win ? " ✓" : ""}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
