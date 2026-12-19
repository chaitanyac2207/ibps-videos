import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

const PRIMES = new Set([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]);

export const S06_PrimesSieve: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 5);

  const phase = reached("pause_pr") ? "TRY" : reached("tree_1") ? "VEDIC" : reached("pr_w2") ? "WHY" : "WHAT";
  const ring = pauseRing("pause_pr", "ans_pr", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="PRIME ATOMS" />

      {/* Live 10x10 Visual Sieve Grid */}
      {!reached("tree_1") && (
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <div style={{ flex: 1.25, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 22, padding: "14px 18px" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.teal, marginBottom: 8 }}>
              VISUAL SIEVE OF ERATOSTHENES (1 TO 100 → 25 GLOWING PRIMES)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 4 }}>
              {Array.from({ length: 100 }).map((_, idx) => {
                const n = idx + 1;
                const isPrime = PRIMES.has(n);
                const crossed2 = reached("pr_w2") && n > 2 && n % 2 === 0;
                const crossed357 = reached("pr_w357") && n !== 1 && !isPrime;
                const faded = n === 1 || crossed2 || crossed357;
                const hiPrime = reached("pr_w357") && isPrime;

                return (
                  <div
                    key={n}
                    style={{
                      height: 36,
                      borderRadius: 7,
                      background: hiPrime ? C.goldSoft : faded ? "#F1F5F9" : "#FFFFFF",
                      border: `1.5px solid ${hiPrime ? C.gold : C.border}`,
                      color: hiPrime ? C.gold : faded ? "#CBD5E1" : C.ink,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: MONO,
                      fontSize: 14,
                      fontWeight: hiPrime ? 900 : 700,
                      textDecoration: faded && n > 1 ? "line-through" : "none",
                    }}
                  >
                    {n}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ flex: 0.75, display: "flex", flexDirection: "column", gap: 12 }}>
            <GlowCard active glowColor={C.teal}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>WHAT IS A PRIME?</div>
              <div style={{ fontSize: 19, fontWeight: 800, color: C.ink, marginTop: 6 }}>
                Exactly 2 factors: 1 and Itself.
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.coral, marginTop: 6 }}>
                Trap Note: 1 is NOT prime! Only Even Prime = 2.
              </div>
            </GlowCard>

            {reached("pr_w357") && (
              <GlowCard greenGlow>
                <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>TRAP ALERT ABOVE 90</div>
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                  91 = 7 × 13 (NOT Prime!)
                </div>
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, marginTop: 4 }}>
                  Only 97 is Prime in 91–100 ✓
                </div>
              </GlowCard>
            )}
          </div>
        </div>
      )}

      {/* Prime Atom Factor Tree */}
      {reached("tree_1") && !reached("pause_pr") && (
        <MathTraceBoard
          badge="PRIME ATOM FACTOR TREE"
          prompt="Break 360 Down to Prime Building Blocks"
          accent={C.teal}
          greenGlow={reached("tree_2")}
          rows={[
            { id: "tr1", tag: "SPLIT EASY", expr: "360 = 36 × 10", note: "Spot obvious zero/10 first", tone: "sky", revealed: reached("tree_1") },
            { id: "tr2", tag: "PRIME ATOMS", expr: "(4 × 9) × (2 × 5) = 2³ × 3² × 5 ✓", note: "Unlocks HCF, LCM & Roots instantly", tone: "green", revealed: reached("tree_2"), active: reached("tree_2") },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_pr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — PRIMES & ATOM TREE" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_pr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>QUESTION 1</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>Only Prime between 90 and 100?</div>
              {reached("ans_pr") && <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 10 }}>97 ✓ (91 = 7 × 13)</div>}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_pr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>QUESTION 2</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>Prime Atom Tree for 180?</div>
              {reached("ans_pr") && <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 10 }}>18×10 = 2² × 3² × 5 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
