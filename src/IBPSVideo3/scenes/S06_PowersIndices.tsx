import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, PauseTryBar } from "../ui";

export const S06_PowersIndices: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 5);

  const inConcept = !reached("law_1");
  const inLaws = reached("law_1") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  const laws = [
    { name: "1. MULTIPLY", f: "aᵐ × aⁿ = aᵐ⁺ⁿ", ex: "2³ × 2⁴ = 2⁷ = 128", cue: "law_1", c: C.teal },
    { name: "2. DIVIDE", f: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ", ex: "2⁸ ÷ 2⁶ = 2² = 4", cue: "law_2", c: C.sky },
    { name: "3. POWER^POWER", f: "(aᵐ)ⁿ = aᵐˣⁿ", ex: "(3²)³ = 3⁶ = 729", cue: "law_3", c: C.gold },
    { name: "4. ZERO POWER", f: "a⁰ = 1  (a ≠ 0)", ex: "5³ ÷ 5³ = 5⁰ = 1", cue: "law_4", c: C.emerald },
    { name: "5. NEGATIVE", f: "a⁻ⁿ = 1 / aⁿ", ex: "2⁻³ = 1/8  |  (2/3)⁻² = 9/4", cue: "law_5", c: C.purple },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="WHAT IS A POWER / EXPONENT?"
          title="In 2³, 2 Is the Base and 3 Is the Exponent"
          meaning="2³ means multiply the Base (2) by itself 3 times: 2 × 2 × 2 = 8  (NEVER 2 + 2 + 2)!"
          accent={C.gold}
          points={[
            { badge: "BASE = 2", text: "The bottom number being multiplied repeatedly", visible: reached("concept_pow"), active: true, tone: "teal" },
            { badge: "POWER = 3", text: "The top tiny number counting HOW MANY times to multiply", visible: reached("concept_pow"), tone: "gold" },
          ]}
          rightVisual={
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={{ fontFamily: MONO, fontSize: 64, fontWeight: 900, color: C.ink }}>
                2<sup style={{ color: C.gold }}>3</sup> = 8
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[1, 2, 3].map((k) => (
                  <div key={k} style={{ width: 64, height: 54, borderRadius: 12, background: C.teal, color: "#FFFFFF", fontFamily: MONO, fontSize: 20, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    ×2
                  </div>
                ))}
              </div>
            </div>
          }
        />
      )}

      {inLaws && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Progressive Law Cards (reveal 1 by 1) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
            {laws.map((lw) =>
              reached(lw.cue) ? (
                <GlowCard key={lw.name} active={activeCue === lw.cue} accent={lw.c} style={{ padding: "14px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 900, color: lw.c, letterSpacing: 0.9 }}>{lw.name}</div>
                    <div style={{ fontFamily: MONO, fontSize: 16, fontWeight: 900, color: C.ink, background: C.rowBg, padding: "9px 6px", borderRadius: 10, border: `1px solid ${C.border}`, marginTop: 8, textAlign: "center" }}>
                      {lw.f}
                    </div>
                  </div>
                  <div style={{ fontFamily: MONO, fontSize: 12.5, fontWeight: 800, color: C.sub, marginTop: 10, textAlign: "center" }}>{lw.ex}</div>
                </GlowCard>
              ) : (
                <div key={lw.name} />
              )
            )}
          </div>

          {/* Focused Proof Panel ONLY for Current Active Law */}
          <GlowCard active accent={C.teal} style={{ padding: "26px 32px", display: "flex", flexDirection: "column", gap: 18 }}>
            {activeCue === "law_1" && (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>PROOF • LAW 1 (MULTIPLY ⟶ ADD POWERS)</span>
                    <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 4 }}>2³ × 2⁴ = Seven 2s Multiplied Together = 2⁷</div>
                  </div>
                  <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "8px 18px", borderRadius: 12 }}>
                    = 128 ✓
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                  {[1, 2, 3].map((k) => (
                    <div key={`a${k}`} style={{ width: 68, height: 60, borderRadius: 14, background: C.teal, color: "#FFFFFF", fontFamily: MONO, fontSize: 21, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      ×2
                    </div>
                  ))}
                  <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.gold, margin: "0 8px" }}>+</span>
                  {[1, 2, 3, 4].map((k) => (
                    <div key={`b${k}`} style={{ width: 68, height: 60, borderRadius: 14, background: C.goldFill, color: "#FFFFFF", fontFamily: MONO, fontSize: 21, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      ×2
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeCue === "law_2" && (
              <div>
                <span style={{ fontSize: 12.5, fontWeight: 900, color: C.sky, letterSpacing: 1.2 }}>PROOF • LAW 2 (DIVIDE ⟶ SUBTRACT POWERS)</span>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 6 }}>(2⁵ × 2³) ÷ 2⁶ = 2⁸ ÷ 2⁶</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.sky, marginTop: 12 }}>
                  Eight 2s on top cancel Six 2s below  ⟶  Two 2s left = 2^(8−6) = 2² = 4 ✓
                </div>
              </div>
            )}

            {activeCue === "law_3" && (
              <div>
                <span style={{ fontSize: 12.5, fontWeight: 900, color: C.gold, letterSpacing: 1.2 }}>PROOF • LAW 3 (POWER OF A POWER ⟶ MULTIPLY)</span>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 6 }}>(3²)³ = 3² × 3² × 3²  (Three copies of 3²)</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.gold, marginTop: 12 }}>
                  Total powers = 2 + 2 + 2 = 2 × 3 = 6  ⟶  3⁶ = 729 ✓  (Never add 2+3!)
                </div>
              </div>
            )}

            {activeCue === "law_4" && (
              <div>
                <span style={{ fontSize: 12.5, fontWeight: 900, color: C.emerald, letterSpacing: 1.2 }}>PROOF • LAW 4 (ANY NON-ZERO NUMBER POWER ZERO = 1)</span>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 6 }}>5³ ÷ 5³ = 125 ÷ 125 = 1</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 12 }}>
                  By Law 2: 5³ ÷ 5³ = 5^(3−3) = 5⁰   ⟶   Therefore a⁰ = 1 (Never 0!) ✓
                </div>
              </div>
            )}

            {activeCue === "law_5" && (
              <div>
                <span style={{ fontSize: 12.5, fontWeight: 900, color: C.purple, letterSpacing: 1.2 }}>PROOF • LAW 5 (NEGATIVE POWER = FLIP / RECIPROCAL)</span>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 6 }}>Minus in the exponent means upside-down — NEVER a minus answer!</div>
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.purple, marginTop: 12 }}>
                  2⁻³ = 1 / 2³ = 1/8  ✓     |     Fraction Flip: (2/3)⁻² = (3/2)² = 9/4  ✓
                </div>
              </div>
            )}
          </GlowCard>
        </div>
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="1) 7⁰ + 3²      |      2) 4³ × 5²      |      3) (2⁵ × 2³) ÷ 2⁶"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>QUESTION 1</span>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 8 }}>7⁰ + 3² = ?</div>
              {reached("ans_1") && (
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  1 + 9 = 10 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.gold} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>QUESTION 2</span>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 8 }}>4³ × 5² = ?</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  64 × 25 = 1,600 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.sky} style={{ padding: "22px 24px" }}>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>QUESTION 3</span>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 8 }}>(2⁵ × 2³) ÷ 2⁶ = ?</div>
              {reached("ans_2") && (
                <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>
                  2^(5+3−6) = 2² = 4 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
