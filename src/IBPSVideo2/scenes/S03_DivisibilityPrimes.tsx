import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S03_DivisibilityPrimes: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 2);

  const inRules = !reached("r11_rule");
  const inRule11 = reached("r11_rule") && !reached("what_prime");
  const inPrimes = reached("what_prime") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_q1");

  const primes1 = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  const primes2 = [53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inRules && (
        <ConceptStage
          badge="WHAT IS DIVISIBILITY? (ZERO REMAINDER)"
          title="Test If Any Big Number Divides Cleanly Without Long Division"
          meaning="A number is divisible when the remainder = 0. Essential for canceling fractions fast!"
          accent={C.teal}
          points={[
            { badge: "2, 3, 4, 5", text: "2: Last digit even | 3: Digit sum ÷3 | 4: Last 2 digits ÷4 | 5: Ends 0 or 5", visible: reached("r_2345"), active: activeCue === "r_2345", tone: "teal" },
            { badge: "6, 8, 9", text: "6: Both 2 & 3 | 8: Last 3 digits ÷8 (1000=8×125) | 9: Digit sum ÷9", visible: reached("r_689"), active: activeCue === "r_689", tone: "sky" },
            { badge: "WHY 3 & 9?", text: "10 = 9+1, 100 = 99+1 — every place leaves remainder 1, so sum = remainder!", visible: reached("why_3_9"), active: activeCue === "why_3_9", tone: "gold" },
          ]}
        />
      )}

      {inRule11 && (
        <MathTraceBoard
          tag="RULE 11 • ALTERNATING DIGIT DIFFERENCE"
          question="Test: Is 9,152 divisible by 11?"
          tagColor={C.teal}
          greenGlow={reached("r11_ans")}
          note="Rule 11: Subtract Odd-position sum and Even-position sum ⟶ result must be 0 or 11 multiple."
          steps={[
            { label: "STEP 1 • SUMS", expr: "Odd places (9 + 5) = 14     |     Even places (1 + 2) = 3", visible: reached("r11_trace"), active: activeCue === "r11_trace", tone: "teal" },
            { label: "FINAL CHECK", expr: "14 − 3 = 11  (Multiple of 11)   ⟹   YES, divisible by 11 ✓", visible: reached("r11_ans"), active: activeCue === "r11_ans", isAnswer: true },
          ]}
        />
      )}

      {inPrimes && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <GlowCard active={activeCue === "what_prime"} accent={C.gold} style={{ padding: "20px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>WHAT IS A PRIME NUMBER?</span>
              <div style={{ fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 4 }}>
                Exactly 2 Factors Only: <span style={{ color: C.teal }}>1 &amp; Itself</span> (So '1' is NOT Prime!)
              </div>
            </div>
            <span style={{ fontFamily: MONO, fontSize: 15, fontWeight: 900, color: C.coral, background: C.coralSoft, padding: "8px 14px", borderRadius: 10 }}>
              Watch out: 91 = 7 × 13 (NOT Prime!)
            </span>
          </GlowCard>

          {reached("primes_1") && (
            <GlowCard active={activeCue === "primes_1"} accent={C.teal} style={{ padding: "18px 24px" }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.teal, marginBottom: 10 }}>GROUP 1 • FIRST 15 PRIMES (2 – 47)</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(15, 1fr)", gap: 8 }}>
                {primes1.map((p) => (
                  <div key={p} style={{ background: p === 2 ? C.goldSoft : C.tealSoft, border: `1.5px solid ${p === 2 ? C.gold : C.teal}`, borderRadius: 10, padding: "10px 4px", textAlign: "center", fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>
                    {p}
                  </div>
                ))}
              </div>
            </GlowCard>
          )}

          {reached("primes_2") && (
            <GlowCard active={activeCue === "primes_2"} accent={C.sky} style={{ padding: "18px 24px" }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: C.sky, marginBottom: 10 }}>GROUP 2 • NEXT 10 PRIMES (53 – 97)   —   TOTAL = 25 PRIMES BELOW 100</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 10 }}>
                {primes2.map((p) => (
                  <div key={p} style={{ background: C.skySoft, border: `1.5px solid ${C.sky}`, borderRadius: 10, padding: "12px 4px", textAlign: "center", fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
                    {p}
                  </div>
                ))}
              </div>
            </GlowCard>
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
            promptText="Q1: Does 8 divide 7,236?      |      Q2: Smallest prime > 90?"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <GlowCard active={activeCue === "ans_q1"} emeraldGlow={reached("ans_q1")} accent={reached("ans_q1") ? C.emerald : C.teal} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 8 }}>Is 7,236 divisible by 8?</div>
              {reached("ans_q1") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.coral, background: C.coralSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  NO ❌ — Last 3 digits 236 ÷ 8 leaves remainder 4!
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_q2"} emeraldGlow={reached("ans_q2")} accent={reached("ans_q2") ? C.emerald : C.gold} style={{ padding: "24px 28px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 8 }}>Smallest prime after 90?</div>
              {reached("ans_q2") && (
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
                  97 ✓  (91 = 7×13, 93 = 3×31, 95 = 5×19!)
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
