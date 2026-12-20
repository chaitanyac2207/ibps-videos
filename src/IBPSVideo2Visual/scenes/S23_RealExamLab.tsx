import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

const StepPipelineCard: React.FC<{
  badge: string;
  prompt: string;
  boxes: Array<{ label: string; value: string; col: string; soft: string }>;
  finalValue: string;
}> = ({ badge, prompt, boxes, finalValue }) => (
  <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 24, padding: "22px 28px", boxShadow: `0 16px 40px ${C.emeraldGlow}` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <span style={{ background: C.emerald, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, padding: "5px 14px", borderRadius: 10 }}>{badge}</span>
      <span style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>{prompt}</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      {boxes.map((b, i) => (
        <React.Fragment key={b.label}>
          <div style={{ flex: 1, background: b.soft, border: `2px solid ${b.col}`, borderRadius: 16, padding: "14px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: b.col }}>{b.label}</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 6 }}>{b.value}</div>
          </div>
          {i < boxes.length - 1 && <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.muted }}>→</span>}
        </React.Fragment>
      ))}
      <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.emerald }}>⇒</span>
      <div style={{ minWidth: 165, background: C.emeraldSoft, border: `3px solid ${C.emerald}`, borderRadius: 16, padding: "14px 18px", textAlign: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>SOLVED</div>
        <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{finalValue}</div>
      </div>
    </div>
  </div>
);

export const S23_RealExamLab: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 22);

  const phase = reached("pause_exl") ? "TRY" : "EXAM";
  const ring = pauseRing("pause_exl", "ans_exl", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="LIVE IBPS LAB" />

      {!reached("exl_q1") && (
        <GlowCard active glowColor={C.emerald} greenGlow style={{ textAlign: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: C.emerald }}>ALL 5 QUESTION TYPES CRUSHED UNDER 25 SECONDS EACH!</div>
          <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 10 }}>
            Simplification  •  Missing ?  •  Number Series  •  Mains DI  •  Long Surd Chain
          </div>
        </GlowCard>
      )}

      {reached("exl_q1") && !reached("exl_q2") && (
        <StepPipelineCard
          badge="EXAM 1 • PRELIMS SIMPLIFICATION (15 SECONDS)"
          prompt="25 × 36 ÷ 15 + 14² = ?"
          boxes={[
            { label: "FRIENDLY ×25", value: "25 × 36 = 900", col: C.teal, soft: C.tealSoft },
            { label: "CLEAN DIVIDE", value: "900 ÷ 15 = 60", col: C.sky, soft: C.skySoft },
            { label: "+ 14² RECALL", value: "60 + 196", col: C.gold, soft: C.goldSoft },
          ]}
          finalValue="256 ✓"
        />
      )}

      {reached("exl_q2") && !reached("exl_q3") && (
        <StepPipelineCard
          badge="EXAM 2 • MISSING '?' REVERSAL FLOW"
          prompt="12.5% of ? = 3/8 of 640 + 18 × 5"
          boxes={[
            { label: "RIGHT TERMS", value: "(3/8)×640 = 240  +  90", col: C.sky, soft: C.skySoft },
            { label: "RIGHT TOTAL", value: "= 330", col: C.teal, soft: C.tealSoft },
            { label: "1/8 REVERSE", value: "330 × 8", col: C.purple, soft: C.purpleSoft },
          ]}
          finalValue="2,640 ✓"
        />
      )}

      {reached("exl_q3") && !reached("exl_q4") && (
        <GlowCard greenGlow>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ background: C.emerald, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, padding: "5px 14px", borderRadius: 10 }}>EXAM 3 • CUBE-GAP SERIES (6 SECONDS)</span>
            <span style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>2,  9,  28,  65,  126,  ?</span>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {[
              { term: "2", rule: "1³ + 1", col: C.teal },
              { term: "9", rule: "2³ + 1", col: C.teal },
              { term: "28", rule: "3³ + 1", col: C.sky },
              { term: "65", rule: "4³ + 1", col: C.sky },
              { term: "126", rule: "5³ + 1", col: C.purple },
              { term: "217 ✓", rule: "6³ + 1", col: C.emerald },
            ].map((item, idx) => (
              <div key={item.term} style={{ flex: 1, background: idx === 5 ? C.emeraldSoft : "#F8FAFC", border: `2.5px solid ${item.col}`, borderRadius: 15, padding: "14px 8px", textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: idx === 5 ? C.emerald : C.ink }}>{item.term}</div>
                <div style={{ fontFamily: MONO, fontSize: 16, fontWeight: 900, color: item.col, marginTop: 6 }}>{item.rule}</div>
              </div>
            ))}
          </div>
        </GlowCard>
      )}

      {reached("exl_q4") && !reached("exl_q5") && (
        <StepPipelineCard
          badge="EXAM 4 • MAINS DATA INTERPRETATION % RISE"
          prompt="Revenue ₹480 Cr → ₹600 Cr (% Rise?)"
          boxes={[
            { label: "STEP 1 • JUMP", value: "600 − 480 = +120", col: C.sky, soft: C.skySoft },
            { label: "STEP 2 • RATIO", value: "120 / 480 = 1 / 4", col: C.purple, soft: C.purpleSoft },
          ]}
          finalValue="25% ✓"
        />
      )}

      {reached("exl_q5") && !reached("pause_exl") && (
        <StepPipelineCard
          badge="EXAM 5 • MAINS CHAIN (VILOKANAM + CUBES + SQUARES)"
          prompt="√4,225 + ∛5,832 + 12² = ?"
          boxes={[
            { label: "TAIL-5 ROOT", value: "√4,225 = 65", col: C.teal, soft: C.tealSoft },
            { label: "2⇄8 CUBE ROOT", value: "∛5,832 = 18", col: C.purple, soft: C.purpleSoft },
            { label: "SQUARE RECALL", value: "12² = 144", col: C.gold, soft: C.goldSoft },
          ]}
          finalValue="227 ✓"
        />
      )}

      {/* Final Exam Pressure Sprint Pause & Try */}
      {reached("pause_exl") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="FINAL 12s EXAM SPRINT — BEAT THE CLOCK!" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_exl")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>FINAL SPRINT 1</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>125% of 640 − 87.5% of 480</div>
              {reached("ans_exl") && <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(5/4)640 − (7/8)480 = 800 − 420 = 380 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_exl")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>FINAL SPRINT 2</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>46 × 54</div>
              {reached("ans_exl") && <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>50² − 4² = 2,500 − 16 = 2,484 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
