import React from "react";
import { useCurrentFrame } from "remotion";
import { JumpHop, NumberLineJumpDiagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S02_PlaceValueAdd: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 1);

  const phase = reached("exam_add")
    ? "EXAM"
    : reached("pause_add")
    ? "TRY"
    : reached("add_j1")
    ? "VEDIC"
    : reached("pv_why")
    ? "WHY"
    : "WHAT";

  const hops: JumpHop[] = [
    { fromLabel: "4,536", toLabel: "6,000+", deltaLabel: "4k+2k", x1: 110, x2: 330, revealed: reached("add_j1"), active: reached("add_j1") && !reached("add_j2") },
    { fromLabel: "6,000", toLabel: "7,200", deltaLabel: "+1,200", x1: 330, x2: 590, revealed: reached("add_j2"), active: reached("add_j2") && !reached("add_j3") },
    { fromLabel: "7,200", toLabel: "7,310", deltaLabel: "+110", x1: 590, x2: 830, revealed: reached("add_j3"), active: reached("add_j3") && !reached("add_j4") },
    { fromLabel: "7,310", toLabel: "7,325 ✓", deltaLabel: "+15", x1: 830, x2: 1050, revealed: reached("add_j4"), active: reached("add_j4"), color: C.emerald },
  ];

  const hops2: JumpHop[] = [
    { fromLabel: "3,847", toLabel: "7,000+", deltaLabel: "3k+4k", x1: 110, x2: 330, revealed: true },
    { fromLabel: "7,000", toLabel: "8,400", deltaLabel: "+1,400", x1: 330, x2: 590, revealed: true },
    { fromLabel: "8,400", toLabel: "8,510", deltaLabel: "+110", x1: 590, x2: 830, revealed: true },
    { fromLabel: "8,510", toLabel: "8,522 ✓", deltaLabel: "+12", x1: 830, x2: 1050, revealed: true, active: true, color: C.emerald },
  ];

  const ring = pauseRing("pause_add", "ans_add", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="LEFT-TO-RIGHT JUMP" />

      {/* Stage 1 & 2: Place Value Blocks Visual */}
      {!reached("add_j1") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <GlowCard active glowColor={C.teal}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: C.teal, letterSpacing: 1 }}>ZERO LEVEL • HOW NUMBER 4,536 IS BUILT</div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16, marginTop: 14 }}>
              {[
                { label: "THOUSANDS", val: "4 × 1,000", col: C.purple, soft: C.purpleSoft, glyph: "4 Cubes" },
                { label: "HUNDREDS", val: "5 × 100", col: C.teal, soft: C.tealSoft, glyph: "5 Plates" },
                { label: "TENS", val: "3 × 10", col: C.sky, soft: C.skySoft, glyph: "3 Rods" },
                { label: "UNITS", val: "6 × 1", col: C.gold, soft: C.goldSoft, glyph: "6 Dots" },
              ].map((b) => (
                <div key={b.label} style={{ flex: 1, background: b.soft, border: `2px solid ${b.col}`, borderRadius: 16, padding: "16px 18px", textAlign: "center" }}>
                  <div style={{ fontSize: 12, fontWeight: 900, color: b.col }}>{b.label}</div>
                  <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 6 }}>{b.val}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>{b.glyph}</div>
                </div>
              ))}
            </div>
          </GlowCard>

          {reached("pv_why") && (
            <GlowCard glowColor={C.gold} style={{ background: C.goldSoft, borderColor: C.gold }}>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, textAlign: "center" }}>
                Eyes Read LEFT → RIGHT! So add Big Blocks FIRST (Thousands → Hundreds → Tens → Units)
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {/* Stage 3: Animated Number Line Jump Arcs */}
      {reached("add_j1") && !reached("add_ex2") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <NumberLineJumpDiagram title="LEFT-TO-RIGHT VISUAL JUMPS • 4,536 + 2,789" hops={hops} />
          {reached("add_insight") && (
            <GlowCard greenGlow>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, textAlign: "center" }}>
                First jump locks 6,000+ range instantly — spot distant wrong exam options in 1 second!
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {reached("add_ex2") && !reached("pause_add") && (
        <NumberLineJumpDiagram title="SECOND VISUAL JUMP FLOW • 3,847 + 4,675 = 8,522 ✓" hops={hops2} />
      )}

      {/* Stage 4: Pause & Try */}
      {reached("pause_add") && !reached("exam_add") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — LEFT-TO-RIGHT MENTAL ADDITION" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_add")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>QUESTION 1</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>3,640 + 2,850</div>
              {reached("ans_add") && (
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  5,000 + 1,400 + 90 = 6,490 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_add")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>QUESTION 2</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>5,478 + 1,835</div>
              {reached("ans_add") && (
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  6,000 + 1,200 + 100 + 13 = 7,313 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}

      {/* Stage 5: Visual Funnel Columns for DI Exam Link */}
      {reached("exam_add") && (
        <GlowCard greenGlow>
          <div style={{ fontSize: 13.5, fontWeight: 900, color: C.emerald }}>BANK DI TABLE TOTAL IN 5 SECONDS • 2,450 + 1,820 + 3,130</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 14, marginTop: 14 }}>
            {[
              { tag: "THOUSANDS", expr: "2k + 1k + 3k", val: "6,000", col: C.purple, soft: C.purpleSoft },
              { tag: "HUNDREDS", expr: "400 + 800 + 100", val: "+1,300 → 7,300", col: C.sky, soft: C.skySoft },
              { tag: "TENS & FINAL", expr: "50 + 20 + 30", val: "+100 → 7,400 ✓", col: C.emerald, soft: C.emeraldSoft },
            ].map((s) => (
              <div key={s.tag} style={{ flex: 1, background: s.soft, border: `2px solid ${s.col}`, borderRadius: 16, padding: "16px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 12, fontWeight: 900, color: s.col }}>{s.tag}</div>
                <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.sub, marginTop: 6 }}>{s.expr}</div>
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 6 }}>{s.val}</div>
              </div>
            ))}
          </div>
        </GlowCard>
      )}
    </div>
  );
};
