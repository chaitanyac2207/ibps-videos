import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard } from "../ui";

export const S21_ExamStrategyAndGates: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 20);

  const inOrder = !reached("gates_intro");
  const inGates = reached("gates_intro");

  const gates = [
    { g: "GATE 1", lvl: "Level 1 Basics (20 Qs)", req: "≥ 18 / 20 (<2s recall)", show: reached("gates_12"), act: activeCue === "gates_12", c: C.teal },
    { g: "GATE 2", lvl: "Level 2 Methods (30 Qs)", req: "≥ 26 / 30", show: reached("gates_12"), act: activeCue === "gates_12", c: C.sky },
    { g: "GATE 3", lvl: "Level 3 Tough (20 Qs)", req: "≥ 16 / 20", show: reached("gates_345"), act: activeCue === "gates_345", c: C.gold },
    { g: "GATE 4", lvl: "Level 4 Traps (10 Qs)", req: "≥ 9 / 10", show: reached("gates_345"), act: activeCue === "gates_345", c: C.purple },
    { g: "GATE 5", lvl: "15-Min Timed (20 Qs)", req: "≥ 17 / 20", show: reached("gates_345"), act: activeCue === "gates_345", c: C.emerald },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      {inOrder && (
        <>
          <GlowCard active={activeCue === "what_order"} accent={C.teal} style={{ padding: "20px 26px" }}>
            <span style={{ fontSize: 12.5, fontWeight: 900, color: C.teal }}>SMART EXAM ATTEMPT STRATEGY</span>
            <div style={{ fontSize: 25, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              Never Go Blindly From Q1 to Q35 — Pick Easy Scoring Blocks First!
            </div>
          </GlowCard>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {reached("order_cards") && (
              <GlowCard active={activeCue === "order_cards"} accent={C.emerald} style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ alignSelf: "flex-start", fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: C.emerald, padding: "4px 12px", borderRadius: 8 }}>
                  STEP 1 • FIRST 5 MINUTES (15–30s / SUM)
                </span>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>Simplification, Approx &amp; Number Series</div>
                <div style={{ fontSize: 16.5, fontWeight: 700, color: C.sub }}>Locks quick marks cleanly &amp; builds instant momentum!</div>
              </GlowCard>
            )}

            {reached("guess_rule") ? (
              <GlowCard active={activeCue === "guess_rule"} accent={C.gold} style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 10 }}>
                <span style={{ alignSelf: "flex-start", fontSize: 12.5, fontWeight: 900, color: "#FFFFFF", background: C.gold, padding: "4px 12px", borderRadius: 8 }}>
                  STEP 2 • NEXT BLOCKS &amp; GUESS SHIELD
                </span>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>Quadratics ⟶ Arithmetic ⟶ Lengthy DI Last</div>
                <div style={{ fontSize: 16.5, fontWeight: 700, color: C.coral }}>Only mark a guess if you eliminated ≥ 2 options!</div>
              </GlowCard>
            ) : (
              <div />
            )}
          </div>
        </>
      )}

      {inGates && (
        <>
          <GlowCard active={activeCue === "gates_intro"} accent={C.teal} style={{ padding: "18px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.teal, letterSpacing: 1.2 }}>WORKSHEET GATEKEEPING BEFORE VIDEO 3</span>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 2 }}>
                Pass All 5 Mastery Gates (100-Question Companion Worksheet)
              </div>
            </div>
            <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 900, color: "#FFFFFF", background: C.teal, padding: "8px 16px", borderRadius: 10 }}>100 VERIFIED Qs</span>
          </GlowCard>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
            {gates.map((gt) =>
              gt.show ? (
                <GlowCard key={gt.g} active={gt.act} accent={gt.c} style={{ padding: "18px 16px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12 }}>
                  <span style={{ alignSelf: "flex-start", fontSize: 11.5, fontWeight: 900, color: "#FFFFFF", background: gt.c, padding: "4px 10px", borderRadius: 8 }}>{gt.g}</span>
                  <div style={{ fontSize: 16, fontWeight: 900, color: C.ink, lineHeight: 1.35 }}>{gt.lvl}</div>
                  <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 900, color: gt.c, background: C.rowBg, padding: "10px 8px", borderRadius: 10, textAlign: "center", border: `1px solid ${C.border}` }}>
                    {gt.req}
                  </div>
                </GlowCard>
              ) : (
                <div key={gt.g} />
              )
            )}
          </div>

          {reached("mindset") && (
            <GlowCard active emeraldGlow accent={C.emerald} style={{ padding: "18px 26px", textAlign: "center" }}>
              <div style={{ fontSize: 19, fontWeight: 900, color: C.ink }}>
                Miss any gate? Spend 2 calm extra days on that topic and re-test — daily consistency beats speed rush!
              </div>
            </GlowCard>
          )}
        </>
      )}
    </div>
  );
};
