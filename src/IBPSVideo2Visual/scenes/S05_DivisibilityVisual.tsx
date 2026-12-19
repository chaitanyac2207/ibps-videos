import React from "react";
import { useCurrentFrame } from "remotion";
import { AlternatingBridge11Diagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S05_DivisibilityVisual: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 4);

  const phase = reached("pause_div") ? "TRY" : reached("div11_odd") ? "VEDIC" : reached("div_tail_why") ? "WHY" : "WHAT";
  const ring = pauseRing("pause_div", "ans_div", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="VISUAL MACHINES" />

      {/* Machine 1: Power-of-2 Tail Loupe */}
      {!reached("div_bucket_why") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {reached("div_tail") && (
            <div style={{ display: "flex", gap: 14 }}>
              {[
                { n: "2 (2¹)", rule: "Last 1 digit even (0,2,4,6,8)", col: C.teal, soft: C.tealSoft },
                { n: "4 (2²)", rule: "Last 2 digits ÷ 4 (since 100 ÷ 4)", col: C.sky, soft: C.skySoft },
                { n: "8 (2³)", rule: "Last 3 digits ÷ 8 (since 1,000 ÷ 8)", col: C.gold, soft: C.goldSoft },
                { n: "5 & 10", rule: "Last digit 0 or 5 (÷5) / 0 (÷10)", col: C.purple, soft: C.purpleSoft },
              ].map((t) => (
                <GlowCard key={t.n} active glowColor={t.col} style={{ flex: 1, background: t.soft }}>
                  <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: t.col }}>{t.n}</div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: C.ink, marginTop: 8 }}>{t.rule}</div>
                </GlowCard>
              ))}
            </div>
          )}
          {reached("div_tail_why") && (
            <GlowCard glowColor={C.emerald} greenGlow>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, textAlign: "center" }}>
                Proof: 7,236 = 7,000 (divisible by 8!) + 236 → Check ONLY 236!
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {/* Machine 2: 100=99+1 Remainder Waterfall Bucket */}
      {reached("div_bucket_why") && !reached("div11_odd") && (
        <GlowCard active glowColor={C.teal}>
          <div style={{ fontSize: 13.5, fontWeight: 900, color: C.teal, letterSpacing: 1 }}>MACHINE 2 • WHY DIGIT SUM WORKS FOR 3 & 9 (342 EXAMPLE)</div>
          <div style={{ display: "flex", gap: 18, marginTop: 16 }}>
            <div style={{ flex: 1, background: C.skySoft, border: `2px solid ${C.sky}`, borderRadius: 16, padding: 18 }}>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>3 × 100 = 3 × (99 + 1)</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: C.sky, marginTop: 6 }}>99 drops away → +3 falls into Bucket</div>
            </div>
            <div style={{ flex: 1, background: C.goldSoft, border: `2px solid ${C.gold}`, borderRadius: 16, padding: 18 }}>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>4 × 10 = 4 × (9 + 1)</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: C.gold, marginTop: 6 }}>9 drops away → +4 falls into Bucket</div>
            </div>
            {reached("div_bucket_sum") && (
              <div style={{ flex: 1, background: C.emeraldSoft, border: `2.5px solid ${C.emerald}`, borderRadius: 16, padding: 18 }}>
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: "#065F46" }}>Bucket: 3 + 4 + 2 = 9 ✓</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, marginTop: 6 }}>Sum ÷ 9 (or ÷ 3) ⇒ Number divides! (6 needs 2 & 3)</div>
              </div>
            )}
          </div>
        </GlowCard>
      )}

      {/* Machine 3: Wave-11 + Composite/7 */}
      {reached("div11_odd") && !reached("div_comp7") && !reached("pause_div") && (
        <AlternatingBridge11Diagram digits={[9, 1, 5, 2]} stage={reached("div11_res") ? 3 : 1} />
      )}

      {reached("div_comp7") && !reached("pause_div") && (
        <MathTraceBoard
          badge="ZERO-GAP BONUS • COMPOSITE & 7 OSCULATOR"
          prompt="Divisibility by 7, 12, 15 & 18"
          accent={C.purple}
          greenGlow
          rows={[
            { id: "c1", tag: "COMPOSITE", expr: "÷12 ⇒ (3 & 4)  |  ÷15 ⇒ (3 & 5)  |  ÷18 ⇒ (2 & 9)", note: "Use co-prime factors!", tone: "sky", revealed: true },
            { id: "c2", tag: "VEDIC ÷7 CHECK", expr: "Double last digit & subtract: 343 → 34 − (2×3) = 28 (÷7 ✓)", note: "Osculator -2 rule", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_div") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — SPOT DIVISIBILITY BY SIGHT" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_div")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>QUESTION 1</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>Is 7,236 divisible by 8?</div>
              {reached("ans_div") && (
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.coral, marginTop: 10 }}>
                  236 ÷ 8 leaves remainder 4 → NO ✗
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_div")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>QUESTION 2</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>Test 5,412 for 9 and 11</div>
              {reached("ans_div") && (
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  Sum = 12 (÷9 NO ✗) | Waves: (5+1)−(4+2) = 0 (÷11 YES ✓)
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
