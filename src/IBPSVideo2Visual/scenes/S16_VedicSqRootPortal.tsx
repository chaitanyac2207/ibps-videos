import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

const PAIRINGS = [
  { ends: "1", opts: "1 or 9" },
  { ends: "4", opts: "2 or 8" },
  { ends: "9", opts: "3 or 7" },
  { ends: "6", opts: "4 or 6" },
  { ends: "5", opts: "5 ONLY" },
  { ends: "0", opts: "0 ONLY" },
];

export const S16_VedicSqRootPortal: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 15);

  const phase = reached("pause_sr") ? "TRY" : reached("sr_ex1_a") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_sr", "ans_sr", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="VILOKANAM DECODER" />

      {/* Decoder Rule + Perfect Square Endings Filter */}
      {!reached("sr_ex1_a") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <GlowCard active glowColor={C.coral} style={{ background: C.coralSoft }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: C.coral }}>INSTANT FILTER • PERFECT SQUARES NEVER END IN 2, 3, 7 OR 8!</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 6 }}>
              Allowed Square Last Digits = &#123; 0, 1, 4, 5, 6, 9 &#125;
            </div>
          </GlowCard>

          {reached("sr_wheel") && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
              {PAIRINGS.map((p) => (
                <div key={p.ends} style={{ background: "#FFFFFF", border: `2px solid ${C.gold}`, borderRadius: 16, padding: "14px 10px", textAlign: "center" }}>
                  <div style={{ fontSize: 12, fontWeight: 900, color: C.muted }}>ENDS IN</div>
                  <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.gold }}>{p.ends}</div>
                  <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.ink, marginTop: 4 }}>→ {p.opts}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Traced Decoder 1,369 & Non-Perfect Linear Est √7,990 */}
      {reached("sr_ex1_a") && !reached("pause_sr") && (
        <MathTraceBoard
          badge="2-WINDOW VILOKANAM SQUARE ROOT DECODER"
          prompt={reached("sr_nonperf") ? "Non-Perfect Estimate: √7,990 ≈ ?" : "Decode Exact √1,369 in 3 Seconds"}
          accent={C.gold}
          greenGlow={reached("sr_ex1_b") || reached("sr_nonperf")}
          rows={[
            { id: "w1", tag: "WINDOW 1", expr: "Cover 69 → 13 lies between 3²(9) and 4²(16) ⇒ Tens = 3", tone: "sky", revealed: reached("sr_ex1_a") && !reached("sr_nonperf") },
            { id: "w2", tag: "WINDOW 2", expr: "Last 9 → 33 or 37 | Compare 35² = 1,225 (< 1,369) ⇒ Pick 37 ✓", tone: "green", revealed: reached("sr_ex1_b") && !reached("sr_nonperf"), active: !reached("sr_nonperf") },
            { id: "np", tag: "APPROX EST", expr: "90² = 8,100 (Gap −110) → Gap ÷ (2×90) = −110÷180 ≈ −0.6 ⇒ 89.4 ✓", note: "Works for any non-square!", tone: "green", revealed: reached("sr_nonperf"), active: reached("sr_nonperf") },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_sr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — SQUARE ROOT PORTALS" />
          <div style={{ display: "flex", gap: 18 }}>
            {[
              { q: "1) √2,704", a: "52 ✓ (5²..6², < 55²=3,025)" },
              { q: "2) √4,225", a: "65 ✓ (6 × 7 = 42 | 25)" },
              { q: "3) ≈√2,410", a: "49²=2,401 ⇒ ≈ 49.1 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_sr")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_sr") && <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
