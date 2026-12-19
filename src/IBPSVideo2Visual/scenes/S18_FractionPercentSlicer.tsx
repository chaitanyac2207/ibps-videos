import React from "react";
import { useCurrentFrame } from "remotion";
import { FractionBarSlicerDiagram } from "../diagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S18_FractionPercentSlicer: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 17);

  const phase = reached("pause_fp") ? "TRY" : reached("fp_cmp") ? "EXAM" : "WHAT";
  const ring = pauseRing("pause_fp", "ans_fp", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
      <PhaseRibbon activePhase={phase} vedicName="100% BAR SLICER" />

      {/* Intro Visual Slicing Bars for 1/2, 1/4, 1/8 */}
      {!reached("fp_fam1m") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <FractionBarSlicerDiagram denom={2} num={1} pctLabel="50%" accent={C.teal} />
          {reached("fp_fam1") && (
            <>
              <FractionBarSlicerDiagram denom={4} num={1} pctLabel="25%" accent={C.sky} />
              <FractionBarSlicerDiagram denom={8} num={1} pctLabel="12.5% (1/16 = 6.25%)" accent={C.gold} />
            </>
          )}
        </div>
      )}

      {/* Family Multiples & Complete Families (1 Family Card at a time cleanly!) */}
      {reached("fp_fam1m") && !reached("fp_fam2") && (
        <MathTraceBoard
          badge="FAMILY 1 • EIGHTHS UNLOCKED BY 1/8 = 12.5%"
          prompt="3/8, 5/8 & 7/8 Are Exam Gold!"
          accent={C.gold}
          greenGlow
          rows={[
            { id: "e1", tag: "1/8 & 3/8", expr: "1/8 = 12.5%   |   3/8 = 3 × 12.5% = 37.5% ✓", tone: "teal", revealed: true },
            { id: "e2", tag: "5/8 & 7/8", expr: "5/8 = 62.5%   |   7/8 = 87.5% ✓", note: "Most frequent DI percents!", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {reached("fp_fam2") && !reached("fp_fam3") && (
        <MathTraceBoard
          badge="FAMILY 2 • THIRDS, SIXTHS, NINTHS & ELEVENTHS"
          prompt="Notice 9 and 11 Mirror Each Other!"
          accent={C.purple}
          greenGlow
          rows={[
            { id: "t1", tag: "THIRDS", expr: "1/3 = 33.33%  •  2/3 = 66.67%  •  1/6 = 16.67%  •  1/12 = 8.33%", tone: "purple", revealed: true },
            { id: "t2", tag: "9 ⇄ 11 MIRROR", expr: "1/9 = 11.11%   ⇄   1/11 = 9.09% ✓", note: "Swap 11 & 09!", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {reached("fp_fam3") && !reached("fp_fam4") && (
        <MathTraceBoard
          badge="FAMILY 3 • FIFTHS THROUGH TWENTIETHS (1/5 – 1/20)"
          prompt="Complete Remaining Reference Values"
          accent={C.sky}
          greenGlow
          rows={[
            { id: "f1", tag: "5ths & 10ths", expr: "1/5 = 20%  •  4/5 = 80%  •  1/10 = 10%  •  1/15 = 6.67%  •  1/20 = 5%", tone: "sky", revealed: true },
            { id: "f2", tag: "PRIMES & >100%", expr: "1/13 = 7.69%  •  1/14 = 7.14%  •  1/17 = 5.88%  •  1/18 = 5.55%  •  1/19 = 5.26%", tone: "teal", revealed: true },
            { id: "f3", tag: "EXTRAS", expr: "5/6 = 83.33%   |   125% = 5/4 ✓", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {reached("fp_fam4") && !reached("fp_cmp") && (
        <MathTraceBoard
          badge="FAMILY 4 • MAGIC SEVENTHS (MULTIPLES OF ~14.28%)"
          prompt="One Pattern Builds All Six Sevenths!"
          accent={C.teal}
          greenGlow
          rows={[
            { id: "sv1", tag: "1/7 – 3/7", expr: "1/7 = 14.29%   •   2/7 = 28.57%   •   3/7 = 42.86%", tone: "teal", revealed: true },
            { id: "sv2", tag: "4/7 – 6/7", expr: "4/7 = 57.14%   •   5/7 = 71.43%   •   6/7 = 85.71% ✓", tone: "green", revealed: true, active: true },
          ]}
        />
      )}

      {reached("fp_cmp") && !reached("pause_fp") && (
        <GlowCard greenGlow style={{ textAlign: "center" }}>
          <div style={{ fontSize: 13.5, fontWeight: 900, color: C.emerald }}>INSTANT CROSS-UP COMPARE • WHICH IS BIGGER?</div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 48, marginTop: 14 }}>
            <div style={{ padding: "14px 28px", borderRadius: 16, background: "#FFFFFF", border: `2px solid ${C.border}` }}>
              <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink }}>5 / 9</div>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.muted, marginTop: 6 }}>5 × 7 = 35</div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.emerald }}>&lt;</div>
            <div style={{ padding: "14px 28px", borderRadius: 16, background: C.emeraldSoft, border: `3px solid ${C.emerald}` }}>
              <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.emerald }}>4 / 7 ✓</div>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 6 }}>4 × 9 = 36 WINS!</div>
            </div>
          </div>
        </GlowCard>
      )}

      {/* Pause & Try */}
      {reached("pause_fp") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — FRACTION FAMILY SPEED" />
          <div style={{ display: "flex", gap: 18 }}>
            {[
              { q: "1) 7/16 as %", a: "7 × 6.25% = 43.75% ✓" },
              { q: "2) 3/8 of 640", a: "80 × 3 = 240 ✓" },
              { q: "3) 5/12 of 960", a: "80 × 5 = 400 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_fp")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_fp") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
