import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S15_ApproxTrapsTime: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 14);

  const traps = [
    { cue: "trap_1", n: "TRAP 1", title: "Never Re-Round Mid-Chain", wrong: "Rounding at Step 1 + Step 2 + Step 3", fix: "Round original inputs ONCE at the very start ✓", c: C.coral },
    { cue: "trap_2", n: "TRAP 2", title: "Never Drop BODMAS After Rounding", wrong: "Adding + before solving ÷ or ×", fix: "Round first ⟶ still keep () ⟶ ÷/× ⟶ +/− order ✓", c: C.gold },
    { cue: "trap_3", n: "TRAP 3", title: "Never Push Both Factors One Way", wrong: "14.6 × 19.6 ⟶ 15 × 20 (+5% drift!)", fix: "Balance directions: 1 UP and 1 DOWN ✓", c: C.sky },
    { cue: "trap_4", n: "TRAP 4", title: "Never Forget '%' Means ÷ 100", wrong: "24.9% of 640 ⟶ 25 × 640 ❌", fix: "25% of 640 = 640 ÷ 4 = 160 ✓", c: C.purple },
  ];

  const inTime = reached("time_box");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      {!inTime ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {traps.map((t) =>
            reached(t.cue) ? (
              <GlowCard key={t.n} active={activeCue === t.cue} accent={t.c} style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: t.c, padding: "4px 12px", borderRadius: 8 }}>{t.n}</span>
                  <span style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>{t.title}</span>
                </div>
                <div style={{ fontFamily: MONO, fontSize: 16, fontWeight: 800, color: C.coral, background: C.coralSoft, padding: "10px 14px", borderRadius: 10 }}>
                  ❌ {t.wrong}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 16, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10 }}>
                  ✓ {t.fix}
                </div>
              </GlowCard>
            ) : (
              <div key={t.n} />
            )
          )}
        </div>
      ) : (
        <GlowCard active emeraldGlow accent={C.emerald} style={{ padding: "36px 42px", textAlign: "center", display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ alignSelf: "center", fontSize: 13.5, fontWeight: 900, color: "#FFFFFF", background: C.teal, padding: "6px 16px", borderRadius: 10 }}>
            APPROXIMATION TIME DISCIPLINE
          </span>
          <div style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>
            25 – 30 Seconds Target   |   45 Seconds Hard Skip
          </div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 800, color: C.emerald }}>
            Practice Companion Worksheet Level 5 (8 Approximation Qs) right after this video!
          </div>
        </GlowCard>
      )}
    </div>
  );
};
