import React from "react";
import { useCurrentFrame } from "remotion";
import { JumpHop, NikhilamComplementDiagram, NumberLineJumpDiagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S03_VedicSubtraction: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 2);

  const phase = reached("pause_sub") ? "TRY" : reached("nik_c1") ? "VEDIC" : reached("nik_why") ? "WHY" : "WHAT";
  const ring = pauseRing("pause_sub", "ans_sub", 12);

  const subHops: JumpHop[] = [
    { fromLabel: "6,418", toLabel: "3,418", deltaLabel: "−3,000", x1: 960, x2: 200, backward: false, revealed: reached("sub_j1"), active: reached("sub_j1") && !reached("sub_j2"), color: C.purple },
    { fromLabel: "3,418", toLabel: "3,421 ✓", deltaLabel: "+3 back", x1: 200, x2: 470, backward: true, revealed: reached("sub_j2"), active: reached("sub_j2"), color: C.emerald },
  ];

  const revealedCols = reached("nik_c2") ? 4 : reached("nik_c1") ? 1 : 0;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="NIKHILAM (9 & 10)" />

      {/* Vedic Nikhilam Introduction + Visual Proof + Column Machine */}
      {!reached("sub_j1") && !reached("pause_sub") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {reached("nik_proof") && !reached("nik_c1") && (
            <GlowCard active glowColor={C.purple} style={{ background: C.purpleSoft }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple, letterSpacing: 1 }}>WHY "ALL FROM 9, LAST FROM 10" WORKS</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                10,000 = 9,999 + 1 → All prefix digits from 9, final unit digit gets +1 → 10!
              </div>
            </GlowCard>
          )}

          {(!reached("nik_money") || reached("nik_c1")) && !reached("nik_money") && (
            <NikhilamComplementDiagram
              topNumLabel="10,000"
              digits={["4", "3", "8", "6"]}
              revealedCols={revealedCols}
              activeCol={reached("nik_c2") ? 3 : reached("nik_c1") ? 0 : -1}
            />
          )}

          {reached("nik_money") && (
            <MathTraceBoard
              badge="REAL LIFE & GENERAL CASE"
              prompt="Apply Nikhilam Beyond Powers of 10"
              accent={C.purple}
              greenGlow={reached("nik_edge")}
              rows={[
                {
                  id: "m1",
                  tag: "SHOP BILL",
                  expr: "₹500.00 − ₹234.68 → (5−2−1) | 9−3 | 9−4 | 9−6 | 10−8 = ₹265.32 ✓",
                  note: "No borrow headaches!",
                  tone: "purple",
                  revealed: reached("nik_money"),
                },
                {
                  id: "m2",
                  tag: "GENERAL 8,000",
                  expr: "8,000 − 3,427 → (8−3−1 = 4) | 9−4(5) | 9−2(7) | 10−7(3) = 4,573 ✓",
                  note: "Reduce left digit by 1",
                  tone: "green",
                  revealed: reached("nik_edge"),
                  active: reached("nik_edge"),
                },
              ]}
            />
          )}
        </div>
      )}

      {/* Round-Number Jump Subtraction Arc */}
      {reached("sub_j1") && !reached("pause_sub") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <NumberLineJumpDiagram title="OVERSHOOT & SNAP-BACK JUMP • 6,418 − 2,997 (2,997 = 3,000 − 3)" hops={subHops} />
          {reached("sub_j2") && (
            <GlowCard greenGlow>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.emerald, textAlign: "center" }}>
                6,418 − 3,000 = 3,418 → +3 bounce back = 3,421 ✓
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {/* Pause & Try */}
      {reached("pause_sub") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — NIKHILAM & JUMP" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_sub")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>1) NIKHILAM (ALL FROM 9, LAST 10)</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>10,000 − 6,274</div>
              {reached("ans_sub") && (
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  (9−6)(9−2)(9−7)(10−4) = 3,726 ✓
                </div>
              )}
            </GlowCard>

            <GlowCard greenGlow={reached("ans_sub")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>2) OVERSHOOT JUMP</div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 8 }}>7,540 − 3,995</div>
              {reached("ans_sub") && (
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
                  7,540 − 4,000 (+5) = 3,545 ✓
                </div>
              )}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
