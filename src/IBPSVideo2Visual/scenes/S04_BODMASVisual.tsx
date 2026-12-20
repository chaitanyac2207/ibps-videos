import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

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

      {/* Stage 3A: Magnet Clustering Box Diagram */}
      {reached("bod_ex1_a") && !reached("bod_trap_a") && (
        <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
          <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>MAGNET CLUSTERS • 12 + 8 × 3 − 6 ÷ 2</div>
            <svg viewBox="0 0 540 245" width="100%" height={230} style={{ display: "block", fontFamily: MONO, marginTop: 6 }}>
              <rect x="24" y="20" width="84" height="58" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
              <text x="66" y="58" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">12</text>
              <text x="128" y="58" textAnchor="middle" fill={C.muted} fontSize="28" fontWeight="900">+</text>

              <rect x="148" y="14" width="160" height="70" rx="16" fill={C.goldSoft} stroke={C.gold} strokeWidth="3.5" />
              <text x="228" y="58" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">[8 × 3]</text>
              <text x="328" y="58" textAnchor="middle" fill={C.muted} fontSize="28" fontWeight="900">−</text>

              <rect x="348" y="14" width="160" height="70" rx="16" fill={C.purpleSoft} stroke={C.purple} strokeWidth="3.5" />
              <text x="428" y="58" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">[6 ÷ 2]</text>

              {reached("bod_ex1_b") && (
                <g>
                  <line x1="66" y1="78" x2="115" y2="152" stroke={C.sky} strokeWidth="3.5" />
                  <line x1="228" y1="84" x2="228" y2="152" stroke={C.gold} strokeWidth="4" />
                  <line x1="428" y1="84" x2="380" y2="152" stroke={C.purple} strokeWidth="4" />
                  <rect x="65" y="156" width="410" height="62" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                  <text x="270" y="196" textAnchor="middle" fill={C.emerald} fontSize="30" fontWeight="900">12 + 24 − 3 = 33 ✓</text>
                </g>
              )}
            </svg>
          </div>

          <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
            <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>STEP 1 • LOCK MULTIPLY &amp; DIVIDE BOXES</div>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>Seal [8×3] = 24 and [6÷2] = 3 first!</div>
            </div>
            <div style={{ padding: "14px 18px", borderRadius: 16, background: reached("bod_ex1_b") ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${reached("bod_ex1_b") ? C.emerald : C.border}`, opacity: reached("bod_ex1_b") ? 1 : 0.45 }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • CLEAN LEFT-TO-RIGHT SUM</div>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>12 + 24 − 3 = 33 ✓</div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 3B: Equal-Tier Flow vs 'of' Lock Diagram */}
      {reached("bod_trap_a") && !reached("pause_bod") && (
        <div style={{ display: "flex", gap: 22 }}>
          <div style={{ flex: 1, background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 22, padding: "20px 24px" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>72 ÷ 9 × 4  ⇒  LEFT → RIGHT RIVER FLOW</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 18 }}>
              <div style={{ padding: "12px 20px", borderRadius: 14, background: C.tealSoft, border: `2px solid ${C.teal}`, fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>(72 ÷ 9)</div>
              <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.teal }}>→ 8 × 4 =</span>
              <div style={{ padding: "12px 22px", borderRadius: 14, background: C.emeraldSoft, border: `2.5px solid ${C.emerald}`, fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.emerald }}>
                {reached("bod_trap_b") ? "32 ✓" : "?"}
              </div>
            </div>
            {reached("bod_trap_b") && (
              <div style={{ fontSize: 16, fontWeight: 800, color: C.coral, textAlign: "center", marginTop: 14 }}>
                Doing 9×4 first gives 72÷36 = 2 ✗ (-0.25 trap!)
              </div>
            )}
          </div>

          {reached("bod_of_rule") && (
            <div style={{ flex: 1, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 22, padding: "20px 24px" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.purple }}>72 ÷ 9 of 4  ⇒  WORD 'OF' BEATS ÷!</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginTop: 18 }}>
                <div style={{ padding: "12px 20px", borderRadius: 14, background: C.purpleSoft, border: `2.5px solid ${C.purple}`, fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>[9 of 4 = 36]</div>
                <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.purple }}>⇒ 72 ÷ 36 =</span>
                <div style={{ padding: "12px 22px", borderRadius: 14, background: C.emeraldSoft, border: `2.5px solid ${C.emerald}`, fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.emerald }}>
                  2 ✓
                </div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: C.sub, textAlign: "center", marginTop: 14 }}>
                'of' sits in Tier 2 above Division!
              </div>
            </div>
          )}
        </div>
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
