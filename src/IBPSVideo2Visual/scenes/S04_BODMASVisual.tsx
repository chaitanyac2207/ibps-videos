import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S04_BODMASVisual: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 3);

  const phase = reached("pause_bod") ? "TRY" : reached("bod_ex1_a") ? "VEDIC" : reached("bod_stair") ? "WHY" : "WHAT";
  const ring = pauseRing("pause_bod", "ans_bod", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="MAGNET CLUSTERS" />

      {/* Stage 1: Visual Dot Bundles showing WHY × binds stronger than + */}
      {!reached("bod_stair") && (
        <GlowCard active glowColor={C.teal}>
          <div style={{ fontSize: 13.5, fontWeight: 900, color: C.teal, letterSpacing: 1 }}>ZERO LEVEL • WHY 12 + 8 × 3 IS NEVER 20 × 3</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28, marginTop: 18 }}>
            <div style={{ padding: "18px 28px", borderRadius: 18, background: C.skySoft, border: `2px solid ${C.sky}`, textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 900, color: C.sky }}>LOOSE ITEMS</div>
              <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.ink }}>12</div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, color: C.muted }}>+</div>
            {reached("bod_why2") && (
              <div style={{ padding: "18px 28px", borderRadius: 18, background: C.goldSoft, border: `3px solid ${C.gold}`, textAlign: "center" }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: C.gold }}>3 SEALED BASKETS OF 8 (MULTIPLY LOCK!)</div>
                <div style={{ display: "flex", gap: 12, marginTop: 10 }}>
                  {[1, 2, 3].map((k) => (
                    <div key={k} style={{ padding: "8px 14px", borderRadius: 10, background: "#FFFFFF", border: `2px solid ${C.gold}`, fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>
                      8
                    </div>
                  ))}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.gold, marginTop: 8 }}>8 × 3 = 24 → then + 12 = 36 ✓</div>
              </div>
            )}
          </div>
        </GlowCard>
      )}

      {/* Stage 2: Priority Strength Tiers */}
      {reached("bod_stair") && !reached("bod_ex1_a") && (
        <div style={{ display: "flex", gap: 14 }}>
          {[
            { t: "TIER 1 • B", title: "Brackets ( ) [ ]", note: "Highest magnet", col: C.purple, soft: C.purpleSoft },
            { t: "TIER 2 • O", title: "Orders: x², √, 'of'", note: "Stronger than ÷/×!", col: C.coral, soft: C.coralSoft },
            { t: "TIER 3 • DM", title: "Divide & Multiply", note: "Equal! Left → Right", col: C.teal, soft: C.tealSoft },
            { t: "TIER 4 • AS", title: "Add & Subtract", note: "Equal! Left → Right", col: C.gold, soft: C.goldSoft },
          ].map((b) => (
            <div key={b.t} style={{ flex: 1, background: b.soft, border: `2.5px solid ${b.col}`, borderRadius: 20, padding: "22px 18px", textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: b.col, letterSpacing: 1 }}>{b.t}</div>
              <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 8 }}>{b.title}</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 6 }}>{b.note}</div>
            </div>
          ))}
        </div>
      )}

      {/* Stage 3: Magnet Clustering + Trap vs 'of' */}
      {reached("bod_ex1_a") && !reached("bod_trap_a") && (
        <MathTraceBoard
          badge="MAGNET CLUSTERING TRACE"
          prompt="12 + [8 × 3] − [6 ÷ 2] = ?"
          accent={C.teal}
          greenGlow={reached("bod_ex1_b")}
          rows={[
            { id: "m1", tag: "CLUSTER LOCK", expr: "Lock [8 × 3] and [6 ÷ 2] first", tone: "gold", revealed: reached("bod_ex1_a") },
            { id: "m2", tag: "SOLVE & FLOW", expr: "12 + 24 − 3 = 33 ✓", tone: "green", revealed: reached("bod_ex1_b"), active: reached("bod_ex1_b") },
          ]}
        />
      )}

      {reached("bod_trap_a") && !reached("pause_bod") && (
        <MathTraceBoard
          badge="EQUAL-TIER FLOW & THE 'OF' TRAP"
          prompt="Compare: 72 ÷ 9 × 4  vs  72 ÷ 9 of 4"
          accent={C.coral}
          greenGlow={reached("bod_of_rule")}
          rows={[
            { id: "t1", tag: "LEFT → RIGHT", expr: "72 ÷ 9 × 4 → (72 ÷ 9) × 4 = 8 × 4 = 32 ✓", note: "Never do 9×4=36 first!", tone: "green", revealed: reached("bod_trap_b") },
            { id: "t2", tag: "WORD 'OF' TIER 2", expr: "72 ÷ 9 of 4 → 72 ÷ (9 × 4) = 72 ÷ 36 = 2 ✓", note: "'of' beats ÷!", tone: "purple", revealed: reached("bod_of_rule"), active: reached("bod_of_rule") },
          ]}
        />
      )}

      {/* Stage 4: Pause & Try */}
      {reached("pause_bod") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — BRACKET & 'OF' RULES" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_bod")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>QUESTION 1</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>40 − (12 + 8) ÷ 4</div>
              {reached("ans_bod") && (
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  40 − (20 ÷ 4) = 40 − 5 = 35 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_bod")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>QUESTION 2 (CAREFUL WITH 'OF'!)</div>
              <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>48 ÷ 6 of 2 + 5²</div>
              {reached("ans_bod") && (
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  (48 ÷ 12) + 25 = 4 + 25 = 29 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
