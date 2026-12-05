import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard } from "../ui";

export const S18_EstimationChecking: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 17);

  const inEst = !reached("what_verify");
  const inVerify = reached("what_verify") && !reached("series_q");
  const inSeries = reached("series_q");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      {inEst && (
        <>
          <GlowCard active={activeCue === "what_est"} accent={C.gold} style={{ padding: "20px 26px" }}>
            <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>WHAT IS ESTIMATION / APPROXIMATION?</span>
            <div style={{ fontSize: 23, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              When asked "approximate value" with spaced options, snap ugly decimals to clean neighbors!
            </div>
          </GlowCard>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {reached("approx_1") ? (
              <MathTraceBoard
                tag="APPROX TRACE 1 • CLEAN ROUND"
                question="14.98 × 25.1 − 98.7 ≈ ?"
                tagColor={C.teal}
                greenGlow
                steps={[
                  { label: "ROUND", expr: "15 × 25 − 99  =  375 − 99", visible: true, tone: "teal" },
                  { label: "ESTIMATE", expr: "276 ✓   (Actual ≈ 277 — right on target!)", visible: true, isAnswer: true },
                ]}
              />
            ) : (
              <div />
            )}

            {reached("approx_2") ? (
              <MathTraceBoard
                tag="APPROX TRACE 2 • WIDE OPTIONS RULE"
                question="7,985 ÷ 39.8 + 24.9 × 7.1 ≈ ?"
                tagColor={C.gold}
                greenGlow
                note="Tight options (1–2 apart)? Avoid rough rounding!"
                steps={[
                  { label: "ROUND", expr: "8,000 ÷ 40  +  25 × 7  =  200 + 175", visible: true, tone: "gold" },
                  { label: "ESTIMATE", expr: "375 ✓   (Actual ≈ 377)", visible: true, isAnswer: true },
                ]}
              />
            ) : (
              <div />
            )}
          </div>
        </>
      )}

      {inVerify && (
        <>
          <GlowCard active={activeCue === "what_verify"} accent={C.teal} style={{ padding: "18px 26px" }}>
            <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>2-SECOND ANSWER VERIFICATION POWERS</span>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              Catch silly arithmetic slips BEFORE clicking Submit!
            </div>
          </GlowCard>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {reached("digit_sum") ? (
              <MathTraceBoard
                tag="CHECK 1 • DIGIT-SUM (CASTING OUT 9s)"
                question="Check: 23 × 47 = 1,081?"
                tagColor={C.sky}
                greenGlow
                steps={[
                  { label: "LEFT SUMS", expr: "23 (2+3 = 5)   ×   47 (4+7=11 ⟶ 2)  =  10 ⟶ 1", visible: true, tone: "sky" },
                  { label: "ANSWER SUM", expr: "1 + 0 + 8 + 1 = 10 ⟶ 1   ⟹   1 = 1 CONFIRMED ✓", visible: true, isAnswer: true },
                ]}
              />
            ) : (
              <div />
            )}

            {reached("last_digit") ? (
              <MathTraceBoard
                tag="CHECK 2 • LAST-DIGIT ELIMINATION"
                question="37 × 43 = ?    Options: 1,590 | 1,591 | 1,622"
                tagColor={C.emerald}
                greenGlow
                steps={[
                  { label: "UNITS ONLY", expr: "7 × 3 = 21   ⟹   Answer MUST end in 1!", visible: true, tone: "teal" },
                  { label: "INSTANT PICK", expr: "Option B: 1,591 ✓  (Zero full multiplication!)", visible: true, isAnswer: true },
                ]}
              />
            ) : (
              <div />
            )}
          </div>
        </>
      )}

      {inSeries && (
        <MathTraceBoard
          tag="BONUS MAINS NUMBER SERIES • MULTIPLY + ADD"
          question="5,   6,   14,   45,   184,   ?"
          tagColor={C.gold}
          greenGlow={reached("series_ans")}
          note="Rapid jump from 5 to 184 always signals Multiply + Add growth!"
          steps={[
            { label: "PATTERN", expr: "(5×1)+1 = 6  ⟶  (6×2)+2 = 14  ⟶  (14×3)+3 = 45  ⟶  (45×4)+4 = 184", visible: reached("series_q"), active: activeCue === "series_q", tone: "gold" },
            { label: "NEXT TERM", expr: "(184 × 5) + 5 = 920 + 5 = 925 ✓", visible: reached("series_ans"), active: activeCue === "series_ans", isAnswer: true },
          ]}
        />
      )}
    </div>
  );
};
