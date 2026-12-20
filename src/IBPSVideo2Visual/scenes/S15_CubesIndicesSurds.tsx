import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

const CUBES_1_10 = [1, 8, 27, 64, 125, 216, 343, 512, 729, 1000];
const CUBES_11_15 = [1331, 1728, 2197, 2744, 3375];

export const S15_CubesIndicesSurds: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 14);

  const phase = reached("pause_ind") ? "TRY" : reached("ind_frac") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_ind", "ans_ind", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="CUBES, INDICES & SURDS" />

      {/* Cubes 1-15 */}
      {!reached("ind_laws") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: "#FFFFFF", border: `2px solid ${C.teal}`, borderRadius: 20, padding: "14px 20px" }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.teal, marginBottom: 8 }}>3D VOLUMES • CUBES 1³ TO 10³</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 8 }}>
              {CUBES_1_10.map((v, i) => (
                <div key={v} style={{ background: C.tealSoft, borderRadius: 10, padding: "8px 4px", textAlign: "center" }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: C.teal }}>{i + 1}³</div>
                  <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {reached("cb_15") && (
            <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 20, padding: "14px 20px" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold, marginBottom: 8 }}>EXAM GOLD CUBES • 11³ TO 15³ (DIRECT SIMPLIFICATION TRIGGERS)</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
                {CUBES_11_15.map((v, i) => (
                  <div key={v} style={{ background: C.goldSoft, border: `2px solid ${C.goldFill}`, borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 900, color: C.gold }}>{11 + i}³</div>
                    <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>{v.toLocaleString("en-IN")}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Stage 2: Visual Index Cards */}
      {reached("ind_laws") && !reached("ind_frac") && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { tag: "MULTIPLY SAME BASE", eq: "2³ × 2⁴ = 2^(3+4) = 2⁷ = 128 ✓", col: C.teal, soft: C.tealSoft },
            { tag: "DIVIDE SAME BASE", eq: "2⁵ ÷ 2² = 2^(5−2) = 2³ = 8 ✓", col: C.sky, soft: C.skySoft },
            { tag: "ZERO POWER", eq: "Anything⁰ = 1 ✓", col: C.gold, soft: C.goldSoft },
            { tag: "NEGATIVE FLIP", eq: "2⁻³ = 1 / 2³ = 1/8 ✓", col: C.purple, soft: C.purpleSoft },
          ].map((c) => (
            <GlowCard key={c.tag} active glowColor={c.col} style={{ background: c.soft }}>
              <div style={{ fontSize: 12.5, fontWeight: 900, color: c.col }}>{c.tag}</div>
              <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 8 }}>{c.eq}</div>
            </GlowCard>
          ))}
        </div>
      )}

      {/* Visual Fractional Power Pipeline: 27^(2/3) */}
      {reached("ind_frac") && !reached("surd_rules") && (
        <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
          <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
                FRACTIONAL POWER PIPELINE • BOTTOM ROOT, TOP POWER
              </span>
              <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>27^(2/3) = 9 ✓</span>
            </div>
            <svg viewBox="0 0 540 220" width="100%" height={205} style={{ display: "block", fontFamily: MONO }}>
              <rect x="26" y="64" width="128" height="68" rx="15" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
              <text x="90" y="108" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">27^(2/3)</text>

              <line x1="154" y1="98" x2="212" y2="98" stroke={C.teal} strokeWidth="4.5" />
              <rect x="150" y="28" width="70" height="32" rx="9" fill={C.teal} />
              <text x="185" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">∛ root</text>

              <rect x="212" y="64" width="110" height="68" rx="15" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
              <text x="267" y="108" textAnchor="middle" fill={C.ink} fontSize="32" fontWeight="900">3</text>

              <line x1="322" y1="98" x2="380" y2="98" stroke={C.emerald} strokeWidth="4.5" />
              <rect x="318" y="28" width="70" height="32" rx="9" fill={C.gold} />
              <text x="353" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">( )²</text>

              <rect x="380" y="64" width="128" height="68" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="444" y="108" textAnchor="middle" fill={C.emerald} fontSize="34" fontWeight="900">9 ✓</text>
            </svg>
          </div>
          <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
            <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>STEP 1 • SHRINK WITH ROOT FIRST (÷3)</div>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>∛27 = 3</div>
            </div>
            <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • APPLY TOP POWER (²)</div>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 4 }}>3² = 9 ✓</div>
            </div>
          </div>
        </div>
      )}

      {/* Visual Surd Combine Boxes */}
      {reached("surd_rules") && !reached("pause_ind") && (
        <div style={{ display: "flex", gap: 20 }}>
          <GlowCard active glowColor={C.teal} style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>MERGE UNDER ONE ROOF</div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
              √12 × √3 ⇒ √(12 × 3) = √36 = 6 ✓
            </div>
          </GlowCard>
          <GlowCard greenGlow style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 900, color: C.emerald }}>(a + b)(a − b) SURD KILLER</div>
            <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.emerald, marginTop: 10 }}>
              (√5 + √3)(√5 − √3) = 5 − 3 = 2 ✓
            </div>
          </GlowCard>
        </div>
      )}

      {/* Pause & Try */}
      {reached("pause_ind") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — FRACTIONAL POWERS & SURDS" />
          <div style={{ display: "flex", gap: 18 }}>
            {[
              { q: "1) 16^(3/4)", a: "(⁴√16)³ = 2³ = 8 ✓" },
              { q: "2) 32^(-2/5)", a: "(⁵√32)⁻² = 2⁻² = 1/4 ✓" },
              { q: "3) √98 ÷ √2", a: "√(98 ÷ 2) = √49 = 7 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_ind")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_ind") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
