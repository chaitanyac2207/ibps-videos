import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S22_TimePlan: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 21);

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
        {reached("pace_1") && (
          <GlowCard active={activeCue === "pace_1"} accent={C.sky} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>PRELIMS PACE REALITY</span>
            <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>35 Qs / 20 Mins</div>
            <div style={{ fontSize: 16.5, fontWeight: 700, color: C.sub }}>Average pace = only 34s per question! Pick fast scoring blocks first.</div>
          </GlowCard>
        )}

        {reached("pace_2") ? (
          <GlowCard active={activeCue === "pace_2"} accent={C.teal} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>TARGET CLOCK</span>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.teal }}>Approx: 25–30s</div>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.gold }}>Simp: 30–40s</div>
            <div style={{ fontSize: 15.5, fontWeight: 700, color: C.sub }}>Attempt these FIRST when Prelims Quant opens!</div>
          </GlowCard>
        ) : (
          <div />
        )}

        {reached("pace_3") ? (
          <GlowCard active={activeCue === "pace_3"} accent={C.gold} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>SMART ORDER</span>
            <div style={{ fontSize: 18, fontWeight: 900, color: C.ink, lineHeight: 1.5 }}>
              1) Approx &amp; Simp<br />
              2) Series &amp; Quadratics<br />
              3) Lengthy Arithmetic &amp; DI
            </div>
          </GlowCard>
        ) : (
          <div />
        )}
      </div>

      {reached("cutoff_1") && (
        <GlowCard active={activeCue === "cutoff_1" || activeCue === "cutoff_2"} emeraldGlow={reached("cutoff_2")} accent={reached("cutoff_2") ? C.emerald : C.coral} style={{ padding: "24px 30px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
          <div>
            <span style={{ fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: C.coral, padding: "4px 12px", borderRadius: 8 }}>
              45-SECOND HARD SKIP CUTOFF
            </span>
            <div style={{ fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 10 }}>
              If any question crosses 45s — SKIP cleanly without ego!
            </div>
            <div style={{ fontSize: 16.5, fontWeight: 700, color: C.sub, marginTop: 4 }}>
              Wrong tick loses −0.25; getting stuck costs 3–4 easy marks elsewhere.
            </div>
          </div>

          {reached("cutoff_2") && (
            <div style={{ background: C.emeraldSoft, border: `2px solid ${C.emerald}`, borderRadius: 14, padding: "16px 22px", minWidth: 340 }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>RESULT • BUFFER GAIN</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.ink, marginTop: 4 }}>Extra saved seconds boost DI &amp; Arithmetic accuracy!</div>
            </div>
          )}
        </GlowCard>
      )}
    </div>
  );
};
