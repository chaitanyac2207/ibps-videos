import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, PauseTryBar } from "../ui";

export const S13_DivideAndPercent: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 12);

  const inDiv = !reached("pct_swap");
  const inPct = reached("pct_swap") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      {inDiv && (
        <>
          <ConceptStage
            badge="FAST DIVISION SHORTCUTS"
            title="Division Is Just Inverse Multiplication — Flip & Shift!"
            meaning="÷5 = (×2) ÷ 10     |     ÷25 = (×4) ÷ 100     |     ÷0.75 = ×(4/3)"
            accent={C.teal}
            points={[
              { badge: "DIVIDE BY 5", text: "640 ÷ 5 ⟶ 1,280 ÷ 10 = 128 ✓   |   430 ÷ 5 = 86 ✓", visible: reached("div_5"), active: activeCue === "div_5", tone: "teal" },
              { badge: "DIVIDE BY 25", text: "1,750 ÷ 25 ⟶ (1,750 × 4 = 7,000) ÷ 100 = 70 ✓", visible: reached("div_25"), active: activeCue === "div_25", tone: "sky" },
              { badge: "÷ BY 0.75 (3/4)", text: "4,200 ÷ 0.75 = (4,200 ÷ 3) × 4 = 1,400 × 4 = 5,600 ✓", visible: reached("div_075"), active: activeCue === "div_075", tone: "gold" },
            ]}
          />
        </>
      )}

      {inPct && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          {reached("pct_swap") && (
            <GlowCard active={activeCue === "pct_swap"} accent={C.gold} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.gold, padding: "4px 12px", borderRadius: 8 }}>HACK 1 • SWAP RULE</span>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>A% of B = B% of A</div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: C.sub }}>Why? Both equal (A × B) ÷ 100!</div>
              <div style={{ fontFamily: MONO, fontSize: 17, fontWeight: 900, color: C.teal, background: C.rowBg, padding: "12px 14px", borderRadius: 10 }}>
                8% of 50 = 50% of 8 = 4 ✓<br />
                36% of 250 = 2.5 × 36 = 90 ✓
              </div>
            </GlowCard>
          )}

          {reached("pct_split") ? (
            <GlowCard active={activeCue === "pct_split"} accent={C.teal} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.teal, padding: "4px 12px", borderRadius: 8 }}>HACK 2 • 10% + 1% BLOCKS</span>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>Build Any % Fast</div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: C.sub }}>Shift decimal once = 10%; twice = 1%.</div>
              <div style={{ fontFamily: MONO, fontSize: 16.5, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 14px", borderRadius: 10 }}>
                18% of 350: 35 + 8(3.5) = 63 ✓<br />
                14% of 450: 45 + 18 = 63 ✓
              </div>
            </GlowCard>
          ) : (
            <div />
          )}

          {reached("pct_frac") ? (
            <GlowCard active={activeCue === "pct_frac"} accent={C.sky} style={{ padding: "24px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
              <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 900, color: "#FFFFFF", background: C.sky, padding: "4px 12px", borderRadius: 8 }}>HACK 3 • FRACTION TABLE</span>
              <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>Instant Eighths Cut</div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: C.sub }}>Recall from Module 2A table immediately!</div>
              <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: C.sky, background: C.skySoft, padding: "12px 14px", borderRadius: 10 }}>
                12.5% = 1/8  |  37.5% = 3/8<br />
                62.5% = 5/8  |  87.5% = 7/8
              </div>
            </GlowCard>
          ) : (
            <div />
          )}
        </div>
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="1) 12.5% of 480   |   2) 62.5% of 320   |   3) 18% of 650"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            <GlowCard active={activeCue === "ans_1"} emeraldGlow={reached("ans_1")} accent={reached("ans_1") ? C.emerald : C.teal} style={{ padding: "22px 24px" }}>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>12.5% of 480 = ?</div>
              {reached("ans_1") && <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>480 ÷ 8 = 60 ✓</div>}
            </GlowCard>

            <GlowCard active={activeCue === "ans_2"} emeraldGlow={reached("ans_2")} accent={reached("ans_2") ? C.emerald : C.sky} style={{ padding: "22px 24px" }}>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>62.5% of 320 = ?</div>
              {reached("ans_2") && <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>(320 ÷ 8) × 5 = 200 ✓</div>}
            </GlowCard>

            <GlowCard active={activeCue === "ans_3"} emeraldGlow={reached("ans_3")} accent={reached("ans_3") ? C.emerald : C.gold} style={{ padding: "22px 24px" }}>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>18% of 650 = ?</div>
              {reached("ans_3") && <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 14px", borderRadius: 10, marginTop: 12 }}>10% (65) + 8% (52) = 117 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
