import React from "react";
import { useCurrentFrame } from "remotion";
import { ExponentBlocksDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S07_PowersIndices: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 6);

  const phase = reached("pause_pw") ? "TRY" : reached("pw_unifier") ? "EXAM" : reached("pw_law3") ? "VEDIC" : "WHY";
  const ring = pauseRing("pause_pw", "ans_pw", 12);

  const mode = reached("pw_unifier")
    ? "unifier"
    : reached("pw_neg_base")
    ? "neg"
    : reached("pw_law4")
    ? "law4"
    : reached("pw_law3")
    ? "law3"
    : reached("pw_law2")
    ? "law2"
    : reached("pw_law1")
    ? "law1"
    : "intro";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="5 INDEX LAWS" />

      {!reached("pause_pw") && <ExponentBlocksDiagram mode={mode} />}

      {reached("pause_pw") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — POWERS & INDICES" />
          <div style={{ display: "flex", gap: 16 }}>
            {[
              { q: "1) 7⁰ + 3²", a: "1 + 9 = 10 ✓" },
              { q: "2) 4³ × 5²", a: "64 × 25 = 1,600 ✓" },
              { q: "3) (2⁵ × 2³) ÷ 2⁶", a: "2^(8−6) = 2² = 4 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_pw")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_pw") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
