import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S01_Opening: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue, reached } = useSceneTiming(f, 0);

  const sprCard = spring({ frame: Math.max(0, f - 8), fps, config: { damping: 16 } });
  const handAngle = ((f % 180) / 180) * 360;
  const secNum = reached("stopwatch") ? 34 : Math.min(34, Math.floor(f / 2));

  const inStopwatch = !reached("ex_slow");
  const inCompare = reached("ex_slow") && !reached("p_1");
  const inLoop = reached("p_1");

  const modules = [
    { t: "PART 2A • MEMORY BASE", d: "Tables, 1–30 Squares, Cubes, Roots & Fraction Table", c: C.teal },
    { t: "PART 2B • FAST METHODS", d: "Left-to-right add/sub, ×5/25/125, ×11, Fast Div & %", c: C.sky },
    { t: "PART 2C • SQUARES & TRAPS", d: "3s Squares, Cross Product, Estimation & 10 Traps", c: C.gold },
  ];

  const steps = [
    { num: "01", cue: "p_1", show: reached("p_1"), label: "Learn Concept", desc: "Start with 'What is What' from zero", color: C.teal },
    { num: "02", cue: "p_2", show: reached("p_2"), label: "Why It Works", desc: "Simple logic & visual proof behind every trick", color: C.sky },
    { num: "03", cue: "p_3", show: reached("p_3"), label: "15s Pause & Try", desc: "Practice live before the green answer reveals", color: C.gold },
    { num: "04", cue: "p_4", show: reached("p_4"), label: "Real Exam Link", desc: "See where each skill saves 20s in IBPS papers", color: C.emerald },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(155deg, #EFF6FF 0%, #F8FAFC 55%, #FEF3C7 100%)",
        fontFamily: FONT,
        padding: "36px 68px 168px 68px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 24,
      }}
    >
      {/* Top Hero Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", transform: `translateY(${(1 - sprCard) * -12}px)`, opacity: sprCard }}>
        <div>
          <span style={{ background: C.teal, color: "#FFFFFF", padding: "7px 18px", borderRadius: 12, fontWeight: 900, fontSize: 14, letterSpacing: 1.4 }}>
            CRACK IBPS PO • VIDEO 2 (MEMORY + METHOD + PRACTICE)
          </span>
          <div style={{ fontSize: 42, fontWeight: 900, color: C.ink, lineHeight: 1.15, marginTop: 10 }}>
            Calculation Speed <span style={{ color: C.gold }}>From Zero</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { t: "MEMORY", bg: C.tealSoft, c: C.teal },
            { t: "+ METHOD", bg: C.goldSoft, c: C.gold },
            { t: "+ PRACTICE", bg: C.emeraldSoft, c: C.emerald },
          ].map((b) => (
            <span key={b.t} style={{ background: b.bg, color: b.c, border: `1.5px solid ${b.c}50`, padding: "8px 15px", borderRadius: 20, fontSize: 13.5, fontWeight: 900 }}>
              {b.t}
            </span>
          ))}
        </div>
      </div>

      {/* PHASE 1: OVERVIEW + 34-SECOND STOPWATCH REALITY */}
      {inStopwatch && (
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.85fr", gap: 26, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <GlowCard active={activeCue === "intro_1"} accent={C.teal} style={{ padding: "22px 26px" }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>TODAY'S GOAL</span>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 6 }}>
                Build the Complete Mental Calculation Engine in 3 Calm Parts
              </div>
            </GlowCard>

            {reached("intro_2") && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {modules.map((m) => (
                  <GlowCard key={m.t} active={activeCue === "intro_2"} accent={m.c} style={{ padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: "#FFFFFF", background: m.c, padding: "5px 12px", borderRadius: 8, whiteSpace: "nowrap" }}>{m.t}</span>
                    <span style={{ fontSize: 16, fontWeight: 800, color: C.ink, flex: 1 }}>{m.d}</span>
                  </GlowCard>
                ))}
              </div>
            )}
          </div>

          <GlowCard active={activeCue === "stopwatch"} accent={C.gold} style={{ padding: "28px 32px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", opacity: reached("stopwatch") ? 1 : 0.45 }}>
            <svg width={175} height={175} viewBox="0 0 180 180">
              <circle cx="90" cy="95" r="72" fill="#FFFFFF" stroke={C.teal} strokeWidth="6" />
              <rect x="78" y="8" width="24" height="12" rx="4" fill={C.gold} />
              <circle cx="90" cy="95" r="56" fill="none" stroke={C.border} strokeDasharray="6 6" strokeWidth="2" />
              <line x1="90" y1="95" x2={90 + 48 * Math.sin((handAngle * Math.PI) / 180)} y2={95 - 48 * Math.cos((handAngle * Math.PI) / 180)} stroke={C.coral} strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="90" cy="95" r="6" fill={C.ink} />
            </svg>
            <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.gold, marginTop: 6 }}>{secNum} Seconds</div>
            <div style={{ fontSize: 19, fontWeight: 900, color: C.ink }}>Per Question in IBPS Prelims</div>
            <div style={{ fontSize: 15, color: C.sub, fontWeight: 700, marginTop: 4 }}>35 Maths Questions ÷ 20 Minutes</div>
          </GlowCard>
        </div>
      )}

      {/* PHASE 2: WHY MEMORY BEATS SLOW PAPER MULTIPLY */}
      {inCompare && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <GlowCard active={activeCue === "ex_slow"} accent={C.coral} style={{ padding: "32px 34px", display: "flex", flexDirection: "column", gap: 14 }}>
            <span style={{ alignSelf: "flex-start", fontSize: 13, fontWeight: 900, color: "#FFFFFF", background: C.coral, padding: "5px 14px", borderRadius: 9 }}>
              SLOW PAPER HABIT (~8–10 SEC) ❌
            </span>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>
              17 × 17 = 170 + 119 = 289
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Wastes precious seconds under exam pressure and risks carry slips on every line.
            </div>
          </GlowCard>

          {reached("ex_fast") ? (
            <GlowCard active emeraldGlow accent={C.emerald} style={{ padding: "32px 34px", display: "flex", flexDirection: "column", gap: 14 }}>
              <span style={{ alignSelf: "flex-start", fontSize: 13, fontWeight: 900, color: "#FFFFFF", background: C.emerald, padding: "5px 14px", borderRadius: 9 }}>
                MEMORY ENGINE (0.5 SEC) ✓
              </span>
              <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, color: C.emerald, marginTop: 8 }}>
                17² = 289 ✓
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: C.ink, lineHeight: 1.5 }}>
                Zero calculation — instant recall frees up time for tough questions!
              </div>
            </GlowCard>
          ) : (
            <div />
          )}
        </div>
      )}

      {/* PHASE 3: 4 PATIENT LEARNING STEPS (1 BY 1) */}
      {inLoop && (
        <GlowCard active accent={C.teal} style={{ padding: "26px 30px" }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: C.teal, letterSpacing: 1.3, marginBottom: 16 }}>
            HOW WE LEARN EVERY SINGLE TOPIC STEP-BY-STEP
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {steps.map((st) =>
              st.show ? (
                <GlowCard key={st.num} active={activeCue === st.cue} accent={st.color} style={{ padding: "20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
                  <span style={{ alignSelf: "flex-start", fontFamily: MONO, fontSize: 13, fontWeight: 900, color: "#FFFFFF", background: st.color, padding: "4px 10px", borderRadius: 8 }}>
                    STEP {st.num}
                  </span>
                  <div style={{ fontSize: 21, fontWeight: 900, color: C.ink }}>{st.label}</div>
                  <div style={{ fontSize: 15.5, fontWeight: 700, color: C.sub, lineHeight: 1.45 }}>{st.desc}</div>
                </GlowCard>
              ) : (
                <div key={st.num} />
              )
            )}
          </div>
        </GlowCard>
      )}
    </AbsoluteFill>
  );
};
