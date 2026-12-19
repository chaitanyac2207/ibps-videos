import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

const TRAPS = [
  { cue: "tr_1", num: "TRAP 01", title: "60 ÷ 6 ÷ 2", wrong: "20 ✗ (Right first 6÷2=3)", right: "(60 ÷ 6) ÷ 2 = 5 ✓", why: "Equal-tier ÷ always flows Left → Right!" },
  { cue: "tr_2", num: "TRAP 02", title: "−4² vs (−4)²", wrong: "Saying −4² = +16 ✗", right: "−(4²) = −16 ✓ | (−4)² = +16 ✓", why: "Exponent binds ONLY to 4 unless brackets hold the minus!" },
  { cue: "tr_3", num: "TRAP 03", title: "100 ÷ 0.5", wrong: "50 ✗ (Thinking divide shrinks)", right: "100 ÷ (1/2) = 200 ✓", why: "Dividing by a number < 1 AMPLIFIES the value!" },
  { cue: "tr_4", num: "TRAP 04", title: "0.5 × 0.5", wrong: "2.5 ✗ (Missing decimal count)", right: "1 + 1 = 2 decimals → 0.25 ✓", why: "Always add total decimal places of both factors!" },
  { cue: "tr_5", num: "TRAP 05", title: "√(16 + 9)", wrong: "4 + 3 = 7 ✗ (Splitting roof)", right: "√25 = 5 ✓", why: "Single root roof binds the inside sum first!" },
  { cue: "tr_6", num: "TRAP 06", title: "+25% then −25%", wrong: "Back to 100 ✗", right: "100 → 125 → 93.75 (−6.25%) ✓", why: "Second % drops off a larger 125 base!" },
  { cue: "tr_7", num: "TRAP 07", title: "2³ × 2²", wrong: "4⁶ ✗ (Multiplying bases)", right: "2^(3+2) = 2⁵ = 32 ✓", why: "Keep same base, glue exponents together!" },
  { cue: "tr_8", num: "TRAP 08", title: "99 × 99", wrong: "100² − 1² = 9,999 ✗", right: "99² = 9,801 ✓", why: "Difference of squares needs OPPOSITE sides of 100!" },
  { cue: "tr_9", num: "TRAP 09", title: "1/2 + 1/3", wrong: "2/5 ✗ (Adding tops+bottoms)", right: "(3 + 2)/6 = 5/6 ✓", why: "Cross-multiply numerator, multiply denominators!" },
];

export const S22_ExamTrapsShield: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 21);

  const phase = reached("pause_tr") ? "TRY" : "EXAM";
  const ring = pauseRing("pause_tr", "ans_tr", 12);

  const activeTrap = [...TRAPS].reverse().find((t) => reached(t.cue));

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="-0.25 TRAP SHIELD" />

      {!reached("pause_tr") && !activeTrap && (
        <GlowCard active glowColor={C.coral} style={{ background: C.coralSoft, textAlign: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: C.coral }}>ZERO NEGATIVE MARKS • PROTECT EVERY EASY QUESTION</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
            Revealing 10 Classic Traps One at a Time: Mistake First → Visual Fix!
          </div>
        </GlowCard>
      )}

      {!reached("pause_tr") && activeTrap && (
        <GlowCard active glowColor={C.teal} style={{ padding: "26px 34px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ background: C.coral, color: "#FFFFFF", fontSize: 14, fontWeight: 900, padding: "6px 16px", borderRadius: 12 }}>
              {activeTrap.num} OF 10
            </span>
            <span style={{ fontSize: 18, fontWeight: 800, color: C.sub }}>{activeTrap.why}</span>
          </div>

          <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.ink, textAlign: "center", marginTop: 18, marginBottom: 20 }}>
            {activeTrap.title}
          </div>

          <div style={{ display: "flex", gap: 20 }}>
            <div style={{ flex: 1, background: C.coralSoft, border: `2.5px solid ${C.coral}`, borderRadius: 18, padding: "18px 22px", textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.coral }}>TEMPTING TRAP (-0.25!)</div>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: "#9F1239", marginTop: 6 }}>{activeTrap.wrong}</div>
            </div>
            <div style={{ flex: 1, background: C.emeraldSoft, border: `2.5px solid ${C.emerald}`, borderRadius: 18, padding: "18px 22px", textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>EXACT VISUAL FIX ✓</div>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: "#065F46", marginTop: 6 }}>{activeTrap.right}</div>
            </div>
          </div>
        </GlowCard>
      )}

      {reached("pause_tr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="TRAP 10 RULE: SKIP PAST 45s! + 12s MINI TRAP TEST" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_tr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.coral }}>MINI CHECK 1</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>−5² = ?</div>
              {reached("ans_tr") && <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 10 }}>−(5²) = −25 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_tr")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>MINI CHECK 2</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>80 ÷ 0.4 = ?</div>
              {reached("ans_tr") && <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 10 }}>800 ÷ 4 = 200 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
