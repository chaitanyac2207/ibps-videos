import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard } from "../ui";

export const S09_ApproxOpening: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached } = useSceneTiming(f, 8);

  const inConcept = !reached("question");
  const inSample = reached("question") && !reached("shift_mix");
  const inShift = reached("shift_mix");

  const opts = [
    { l: "A", v: "365", ok: false },
    { l: "B", v: "375", ok: false },
    { l: "C", v: "385", ok: true },
    { l: "D", v: "395", ok: false },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inConcept && (
        <ConceptStage
          badge="MODULE 3B • WHAT IS APPROXIMATION?"
          title="3A Wants Exact Precision — 3B Wants Smart Speed Near Options"
          meaning="Never compute exact ugly decimals (.98 or .8) when options sit 10 apart. Round to clean neighbors first!"
          accent={C.teal}
          points={[
            { badge: "PART 3A", text: "EXACT Simplification — Never round; hit the exact single number", visible: true, tone: "sky" },
            { badge: "PART 3B", text: "APPROXIMATION — Round ugly decimals smartly and lock the closest option in 25s", visible: true, active: true, tone: "teal" },
          ]}
        />
      )}

      {inSample && (
        <GlowCard active accent={C.teal} style={{ padding: "28px 34px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 900, color: "#FFFFFF", background: C.teal, padding: "5px 14px", borderRadius: 9 }}>
              WHEN TO APPROXIMATE (ONLY WHEN ASKED!)
            </span>
            <span style={{ fontSize: 15, fontWeight: 800, color: C.gold }}>Notice '≈' or 'What approximate value...?'</span>
          </div>

          <div style={{ fontSize: 20, fontWeight: 800, color: C.sub, fontStyle: "italic", background: C.rowBg, padding: "12px 18px", borderRadius: 12, border: `1px solid ${C.border}` }}>
            "What approximate value should come in place of the question mark (?)?"
          </div>

          <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.ink, textAlign: "center", padding: "6px 0" }}>
            24.98% of 639.8 + 15.1² ≈ ?
          </div>

          {reached("options") && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
              {opts.map((o) => {
                const win = reached("why_friendly") && o.ok;
                return (
                  <div
                    key={o.l}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 14,
                      background: win ? C.emeraldSoft : "#FFFFFF",
                      border: `2px solid ${win ? C.emerald : C.border}`,
                      boxShadow: win ? `0 0 14px ${C.emeraldGlow}` : undefined,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: 14, fontWeight: 900, color: win ? C.emerald : C.muted }}>OPT {o.l}</span>
                    <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: win ? C.emerald : C.ink }}>
                      {o.v}{win ? " ✓" : ""}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {reached("why_friendly") && (
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "14px 20px", borderRadius: 14, border: `1.5px solid ${C.emerald}70`, textAlign: "center" }}>
              24.98% ⟶ 25% (1/4)  |  639.8 ⟶ 640  |  15.1 ⟶ 15   ⟹   160 + 225 = 385  (5 seconds!)
            </div>
          )}
        </GlowCard>
      )}

      {inShift && (
        <GlowCard active={activeCue === "shift_mix"} accent={C.gold} style={{ padding: "32px 38px", display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ alignSelf: "flex-start", fontSize: 13, fontWeight: 900, color: "#FFFFFF", background: C.gold, padding: "5px 14px", borderRadius: 9 }}>
            REAL EXAM CONTEXT (RECENT PRELIMS SHIFTS)
          </span>
          <div style={{ fontSize: 28, fontWeight: 900, color: C.ink }}>
            Approximation Appears Together With Your Core Quant Speed Blocks
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
            {["Approximation", "Number Series", "Data Interp. (DI)", "Quadratics", "Arithmetic"].map((blk, i) => (
              <div key={blk} style={{ background: i === 0 ? C.tealSoft : C.rowBg, border: `2px solid ${i === 0 ? C.teal : C.border}`, borderRadius: 12, padding: "16px 12px", textAlign: "center", fontSize: 16, fontWeight: 900, color: i === 0 ? C.teal : C.ink }}>
                {blk}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 16.5, fontWeight: 700, color: C.sub }}>
            Reminder (like August 2026 Prelims shifts): Check 2–3 recent shift papers before exam day so question counts stay fresh!
          </div>
        </GlowCard>
      )}
    </div>
  );
};
