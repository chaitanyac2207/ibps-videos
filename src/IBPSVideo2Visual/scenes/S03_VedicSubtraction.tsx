import React from "react";
import { useCurrentFrame } from "remotion";
import { JumpHop, NikhilamComplementDiagram, NumberLineJumpDiagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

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

      {/* Vedic Nikhilam Introduction + Proof + Visual Column Boxes */}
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

          {!reached("nik_money") && (
            <NikhilamComplementDiagram
              topNumLabel="10,000"
              digits={["4", "3", "8", "6"]}
              revealedCols={revealedCols}
              activeCol={reached("nik_c2") ? 3 : reached("nik_c1") ? 0 : -1}
            />
          )}

          {/* Visual Column-Box Shop Money & General Prefix Subtraction */}
          {reached("nik_money") && !reached("nik_edge") && (
            <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "20px 26px", boxShadow: "0 14px 36px rgba(124,58,237,0.14)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, padding: "5px 14px", borderRadius: 10 }}>
                  SHOP BILL CHANGE • ₹500.00 − ₹234.68
                </span>
                <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald }}>₹265.32 ✓</span>
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
                {[
                  { top: "5−1 = 4", sub: "2", res: "2", col: C.sky, tag: "LEFT − 1" },
                  { top: "9", sub: "3", res: "6", col: C.purple, tag: "FROM 9" },
                  { top: "9", sub: "4", res: "5", col: C.purple, tag: "FROM 9" },
                  { top: "9", sub: "6", res: "3", col: C.purple, tag: "FROM 9" },
                  { top: "10", sub: "8", res: "2", col: C.coral, tag: "LAST 10" },
                ].map((c, idx) => (
                  <div key={idx} style={{ width: 132, borderRadius: 16, padding: "12px 10px", background: "#F0FDF4", border: `2px solid ${c.col}`, textAlign: "center" }}>
                    <div style={{ fontSize: 11, fontWeight: 900, color: c.col }}>{c.tag}</div>
                    <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: c.col, marginTop: 4 }}>{c.top}</div>
                    <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.sub }}>− {c.sub}</div>
                    <div style={{ width: "80%", height: 2, background: C.border, margin: "6px auto" }} />
                    <div style={{ width: 48, height: 46, margin: "0 auto", borderRadius: 12, background: C.emerald, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 28, fontWeight: 900 }}>
                      {c.res}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {reached("nik_edge") && (
            <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 24, padding: "20px 26px", boxShadow: `0 14px 36px ${C.emeraldGlow}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ background: C.emerald, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, padding: "5px 14px", borderRadius: 10 }}>
                  GENERAL THOUSANDS RULE • 8,000 − 3,427
                </span>
                <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.emerald }}>4,573 ✓</span>
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
                {[
                  { top: "8−1 = 7", sub: "3", res: "4", col: C.sky, tag: "LEFT − 1" },
                  { top: "9", sub: "4", res: "5", col: C.purple, tag: "FROM 9" },
                  { top: "9", sub: "2", res: "7", col: C.purple, tag: "FROM 9" },
                  { top: "10", sub: "7", res: "3", col: C.coral, tag: "LAST 10" },
                ].map((c, idx) => (
                  <div key={idx} style={{ width: 152, borderRadius: 16, padding: "12px 10px", background: "#F0FDF4", border: `2px solid ${c.col}`, textAlign: "center" }}>
                    <div style={{ fontSize: 11.5, fontWeight: 900, color: c.col }}>{c.tag}</div>
                    <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: c.col, marginTop: 4 }}>{c.top}</div>
                    <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.sub }}>− {c.sub}</div>
                    <div style={{ width: "80%", height: 2, background: C.border, margin: "6px auto" }} />
                    <div style={{ width: 54, height: 48, margin: "0 auto", borderRadius: 12, background: C.emerald, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: MONO, fontSize: 30, fontWeight: 900 }}>
                      {c.res}
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
