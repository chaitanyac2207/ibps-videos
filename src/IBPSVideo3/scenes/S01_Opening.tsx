import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S01_Opening: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue, reached } = useSceneTiming(f, 0);

  const sprMain = spring({ frame: Math.max(0, f - 8), fps, config: { damping: 16 } });

  const inRecall = !reached("what_is_1");
  const inCompare = reached("what_is_1") && !reached("roadmap_1");
  const inRoadmap = reached("roadmap_1");

  const recalls = [
    {
      q: "17² = ?",
      a: "289",
      note: "Instant square recall",
      showQ: reached("recall_q1"),
      showA: reached("recall_a1"),
      c: C.teal,
    },
    {
      q: "3/8 as %",
      a: "37.5%",
      note: "1/8 = 12.5% × 3",
      showQ: reached("recall_a1"),
      showA: reached("recall_a2"),
      c: C.sky,
    },
    {
      q: "× 25 Trick",
      a: "× 100 ÷ 4",
      note: "Friendly base swap",
      showQ: reached("recall_a2"),
      showA: reached("recall_a3"),
      c: C.gold,
    },
  ];

  const modules = [
    { tag: "PART 3A", title: "Exact Simplification", desc: "4-Step workflow, % fractions, identities, decimals & indices", cue: "roadmap_1", show: reached("roadmap_1"), c: C.teal },
    { tag: "PART 3B", title: "Approximation", desc: "Friendly rounding, root gaps, error control & 25s speed", cue: "roadmap_2", show: reached("roadmap_2"), c: C.sky },
    { tag: "PART 3C", title: "Mains & Traps", desc: "Fractional powers, surds, long chains & 10 exam traps", cue: "roadmap_3", show: reached("roadmap_3"), c: C.gold },
  ];

  const loopSteps = [
    { n: "01", t: "CONCEPT", d: "What is it from zero?", c: C.teal },
    { n: "02", t: "WHY IT WORKS", d: "Simple logic & visual proof", c: C.sky },
    { n: "03", t: "PAUSE & TRY", d: "15s practice + Green reveal", c: C.gold },
    { n: "04", t: "EXAM LINK", d: "Prelims & Mains chains", c: C.emerald },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(155deg, #EFF6FF 0%, #F8FAFC 55%, #FEF3C7 100%)",
        fontFamily: FONT,
        padding: "38px 68px 168px 68px",
        display: "flex",
        flexDirection: "column",
        gap: 22,
        justifyContent: "center",
      }}
    >
      {/* Top Hero Banner */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", transform: `translateY(${(1 - sprMain) * -14}px)`, opacity: sprMain }}>
        <div>
          <span
            style={{
              background: C.teal,
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: 1.6,
              padding: "6px 16px",
              borderRadius: 10,
            }}
          >
            VIDEO 3 • STEP-BY-STEP COMPLETE MASTERY
          </span>
          <div style={{ fontSize: 44, fontWeight: 900, color: C.ink, letterSpacing: -1, marginTop: 10, lineHeight: 1.12 }}>
            Simplification &amp; Approximation <span style={{ color: C.gold }}>From Zero</span>
          </div>
        </div>
        <div
          style={{
            background: "#FFFFFF",
            border: `2px solid ${C.border}`,
            borderRadius: 16,
            padding: "12px 22px",
            textAlign: "right",
            boxShadow: "0 8px 20px rgba(15, 23, 42, 0.06)",
          }}
        >
          <div style={{ fontSize: 11.5, fontWeight: 900, color: C.muted, letterSpacing: 1.2 }}>EXAM WEIGHTAGE</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.teal, marginTop: 2 }}>Prelims + Mains Key Block</div>
        </div>
      </div>

      {/* PHASE 1: MEMORY CHECK FROM VIDEO 2 (1 card at a time) */}
      {inRecall && (
        <GlowCard accent={C.teal} active style={{ padding: "26px 32px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13.5, fontWeight: 900, color: C.teal, letterSpacing: 1.4 }}>
              STEP 0 • WARM-UP RECALL FROM VIDEO 2
            </span>
            <span style={{ fontSize: 14, fontWeight: 800, color: C.sub }}>Think calmly before the answer reveals</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {recalls.map((rc) =>
              rc.showQ ? (
                <GlowCard key={rc.q} active={rc.showQ && !rc.showA} emeraldGlow={rc.showA} accent={rc.showA ? C.emerald : rc.c} style={{ padding: "24px 26px", minHeight: 170, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 13, fontWeight: 900, color: rc.c, letterSpacing: 1 }}>MEMORY CHECK</div>
                  <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink }}>{rc.q}</div>
                  {rc.showA ? (
                    <div>
                      <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.emerald }}>= {rc.a} ✓</div>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: C.sub, marginTop: 2 }}>{rc.note}</div>
                    </div>
                  ) : (
                    <div style={{ fontSize: 15, fontWeight: 800, color: C.muted }}>Recall in 2 seconds...</div>
                  )}
                </GlowCard>
              ) : (
                <div key={rc.q} style={{ minHeight: 170 }} />
              )
            )}
          </div>
        </GlowCard>
      )}

      {/* PHASE 2: WHAT IS SIMPLIFICATION VS APPROXIMATION */}
      {inCompare && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: C.teal, letterSpacing: 1.3 }}>
            FIRST CONCEPT • WHAT IS THE DIFFERENCE?
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <GlowCard active={activeCue === "what_is_1"} accent={C.teal} style={{ padding: "28px 30px", display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{ alignSelf: "flex-start", background: C.teal, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, padding: "5px 13px", borderRadius: 8 }}>
                SIMPLIFICATION (PART 3A)
              </span>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.ink }}>100% Exact Single Answer</div>
              <div style={{ fontSize: 18, color: C.sub, lineHeight: 1.5, fontWeight: 700 }}>
                Never round numbers. Follow clean BODMAS, fractions &amp; identities to hit the exact value.
              </div>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.teal, background: C.tealSoft, padding: "12px 16px", borderRadius: 12, marginTop: 6 }}>
                125 × 16 = 2,000 ✓ (Exact!)
              </div>
            </GlowCard>

            {reached("what_is_2") && (
              <GlowCard active={activeCue === "what_is_2"} accent={C.gold} style={{ padding: "28px 30px", display: "flex", flexDirection: "column", gap: 12 }}>
                <span style={{ alignSelf: "flex-start", background: C.gold, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, padding: "5px 13px", borderRadius: 8 }}>
                  APPROXIMATION (PART 3B)
                </span>
                <div style={{ fontSize: 28, fontWeight: 900, color: C.ink }}>Fast Close Option Match</div>
                <div style={{ fontSize: 18, color: C.sub, lineHeight: 1.5, fontWeight: 700 }}>
                  Used ONLY when asked "What approximate value?" Swap ugly decimals for clean neighbors.
                </div>
                <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.gold, background: C.goldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 6 }}>
                  24.98% of 639.8 ≈ 1/4 × 640 = 160 ✓
                </div>
              </GlowCard>
            )}
          </div>
        </div>
      )}

      {/* PHASE 3: 3-PART ROADMAP & 4-STEP LEARNING LOOP */}
      {inRoadmap && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {modules.map((m) =>
              m.show ? (
                <GlowCard key={m.tag} active={activeCue === m.cue} accent={m.c} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 10 }}>
                  <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: m.c, padding: "5px 12px", borderRadius: 8 }}>
                    {m.tag}
                  </span>
                  <div style={{ fontSize: 24, fontWeight: 900, color: C.ink }}>{m.title}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.sub, lineHeight: 1.45 }}>{m.desc}</div>
                </GlowCard>
              ) : (
                <div key={m.tag} />
              )
            )}
          </div>

          {reached("loop") && (
            <GlowCard active accent={C.emerald} style={{ padding: "20px 26px" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald, letterSpacing: 1.3, marginBottom: 12 }}>
                HOW WE LEARN EVERY SINGLE CONCEPT STEP-BY-STEP
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                {loopSteps.map((st) => (
                  <div key={st.n} style={{ background: C.rowBg, border: `1.5px solid ${st.c}55`, borderRadius: 14, padding: "14px 16px" }}>
                    <div style={{ fontFamily: MONO, fontSize: 13, fontWeight: 900, color: st.c }}>
                      {st.n} • {st.t}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: C.ink, marginTop: 4 }}>{st.d}</div>
                  </div>
                ))}
              </div>
            </GlowCard>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
