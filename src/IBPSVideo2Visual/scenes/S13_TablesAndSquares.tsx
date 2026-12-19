import React from "react";
import { useCurrentFrame } from "remotion";
import { ExpandingSquareProofSvg } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

const DECADE1 = [1, 4, 9, 16, 25, 36, 49, 64, 81, 100];
const DECADE2 = [121, 144, 169, 196, 225, 256, 289, 324, 361, 400];
const DECADE3 = [441, 484, 529, 576, 625, 676, 729, 784, 841, 900];

export const S13_TablesAndSquares: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 12);

  const phase = reached("pause_tsq") ? "TRY" : reached("sq_proof1") ? "WHY" : reached("sq_r1") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_tsq", "ans_tsq", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="AREA SPLIT & EXPANDING SQUARE" />

      {/* Tables Area Split Visual */}
      {!reached("sq_r1") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <GlowCard active glowColor={C.gold}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: C.gold }}>TABLES 11–20 AREA SPLIT • 17 × 6 = (10 + 7) × 6</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
              <div style={{ flex: 1.3, background: C.tealSoft, border: `2px solid ${C.teal}`, borderRadius: 16, padding: 18, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>10 × 6 = 60</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: C.teal }}>Tens Block</div>
              </div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.muted }}>+</div>
              <div style={{ flex: 1, background: C.goldSoft, border: `2px solid ${C.gold}`, borderRadius: 16, padding: 18, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>7 × 6 = 42</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: C.gold }}>Units Strip</div>
              </div>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.muted }}>=</div>
              <div style={{ flex: 0.9, background: C.emeraldSoft, border: `2.5px solid ${C.emerald}`, borderRadius: 16, padding: 18, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.emerald }}>102 ✓</div>
              </div>
            </div>
          </GlowCard>

          {reached("tb_more") && (
            <GlowCard greenGlow>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, textAlign: "center" }}>
                18 × 7 = 70 + 56 = 126 ✓   |   19 × 8 = (20 − 1) × 8 = 160 − 8 = 152 ✓
              </div>
            </GlowCard>
          )}
        </div>
      )}

      {/* Progressive 1²–30² Matrix (Decade-by-Decade Reveal) */}
      {reached("sq_r1") && !reached("sq_proof1") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { title: "DECADE 1 (1² – 10²)", vals: DECADE1, offset: 1, col: C.teal, show: reached("sq_r1") },
            { title: "DECADE 2 (11² – 20² • HIGH FREQUENCY)", vals: DECADE2, offset: 11, col: C.gold, show: reached("sq_r2") },
            { title: "DECADE 3 (21² – 30² • EXAM TREASURE)", vals: DECADE3, offset: 21, col: C.purple, show: reached("sq_r3") },
          ]
            .filter((r) => r.show)
            .map((row) => (
              <div key={row.title} style={{ background: "#FFFFFF", border: `2px solid ${row.col}`, borderRadius: 18, padding: "12px 18px" }}>
                <div style={{ fontSize: 12.5, fontWeight: 900, color: row.col, marginBottom: 8 }}>{row.title}</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 8 }}>
                  {row.vals.map((v, idx) => (
                    <div key={v} style={{ background: C.cardSoft, borderRadius: 10, padding: "8px 4px", textAlign: "center", border: `1px solid ${C.border}` }}>
                      <div style={{ fontSize: 12, fontWeight: 800, color: C.muted }}>{row.offset + idx}²</div>
                      <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Expanding Square Geometric Proof */}
      {reached("sq_proof1") && !reached("pause_tsq") && (
        <ExpandingSquareProofSvg step={reached("sq_proof2") ? 3 : 2} />
      )}

      {/* Pause & Try */}
      {reached("pause_tsq") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — SPLIT & SQUARE PROOF" />
          <div style={{ display: "flex", gap: 18 }}>
            {[
              { q: "1) 16 × 15", a: "160 + 80 = 240 ✓" },
              { q: "2) 27² (from 26²)", a: "676 + 26 + 27 = 729 ✓" },
              { q: "3) 19²", a: "361 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_tsq")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_tsq") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
