import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S08_Vedic11And12: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 7);

  const phase = reached("pause_11") ? "TRY" : reached("m11_ex1") ? "VEDIC" : reached("m11_shift") ? "WHY" : "WHAT";
  const ring = pauseRing("pause_11", "ans_11", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="NEIGHBOR WAVE" />

      {/* Visual Shift Alignment Proof */}
      {!reached("m11_ex1") && (
        <GlowCard active glowColor={C.teal}>
          <div style={{ fontSize: 13.5, fontWeight: 900, color: C.teal }}>WHY NEIGHBOR SUM HAPPENS • 45 × 11 = 45 × (10 + 1)</div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 40, marginTop: 18 }}>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, background: C.cardSoft, padding: "18px 28px", borderRadius: 18, border: `2px solid ${C.border}` }}>
              <div>  4  5  0  (45 × 10)</div>
              <div>+    4  5  (45 × 1)</div>
              <div style={{ borderTop: `3px solid ${C.ink}`, marginTop: 8, paddingTop: 8, color: C.emerald }}>
                {reached("m11_shift") ? "  4  9  5  (Middle = 4+5!)" : "  ?  ?  ?"}
              </div>
            </div>
            {reached("m11_shift") && (
              <div style={{ maxWidth: 460, fontSize: 21, fontWeight: 800, color: C.sub, lineHeight: 1.45 }}>
                Shifting 1 column left places each digit directly above its right neighbor — so Keep Ends & Add Neighbors!
              </div>
            )}
          </div>
        </GlowCard>
      )}

      {/* Progressive ×11 and ×12 Examples */}
      {reached("m11_ex1") && !reached("pause_11") && (
        <MathTraceBoard
          badge="VISUAL NEIGHBOR WAVE • 1 BEAT AT A TIME"
          prompt="2-Digit, Carry Bubble, 3-Digit & ×12 Extension"
          accent={C.teal}
          greenGlow={reached("m12_ex")}
          rows={[
            { id: "e1", tag: "45 × 11", expr: "4 | (4+5) | 5 = 495 ✓", note: "Keep corners, sum pair", tone: "teal", revealed: reached("m11_ex1") },
            { id: "e2", tag: "86 × 11 CARRY", expr: "8 | (8+6=14) | 6 → Bubble +1 floats left ⇒ 946 ✓", note: "Carry +1 left", tone: "gold", revealed: reached("m11_ex2") },
            { id: "e3", tag: "352 × 11", expr: "3 | (3+5=8) | (5+2=7) | 2 = 3,872 ✓", note: "Adjacent pair wave", tone: "sky", revealed: reached("m11_ex3") },
            { id: "e4", tag: "34 × 12 RULE", expr: "Double each digit + right neighbor: 3 | (6+4=10) | 8 ⇒ 408 ✓", note: "12 = 10 + 2!", tone: "green", revealed: reached("m12_ex"), active: reached("m12_ex") },
          ]}
        />
      )}

      {/* Pause & Try */}
      {reached("pause_11") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — NEIGHBOR WAVE" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_11")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>QUESTION 1</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>643 × 11</div>
              {reached("ans_11") && (
                <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  6 | 10 | 7 | 3 ⇒ Carry +1 → 7,073 ✓
                </div>
              )}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_11")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>QUESTION 2</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>78 × 11</div>
              {reached("ans_11") && (
                <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  7 | 15 | 8 ⇒ Carry +1 → 858 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
