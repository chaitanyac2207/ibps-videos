import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S16_FastSquares: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 15);

  const inConcept = !reached("r5_rule");
  const inSystems = reached("r5_rule") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_1");

  const tabs = [
    { cue: "r5_rule", altCue: "r5_proof", label: "1. ENDS IN 5", c: C.teal },
    { cue: "r50_rule", label: "2. NEAR 50 (BASE 25)", c: C.gold },
    { cue: "r100_rule", label: "3. NEAR 100", c: C.sky },
    { cue: "runiv_rule", label: "4. UNIVERSAL", c: C.emerald },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 18 }}>
      {inConcept && (
        <ConceptStage
          badge="MODULE 2C • 3-SECOND SQUARING SYSTEMS"
          title="Square Any Number From 31 to 125 in Under 3 Seconds"
          meaning="Instead of memorizing 100 new squares, master 4 simple algebra-backed patterns — learned calmly one system at a time!"
          accent={C.gold}
          points={[
            { badge: "PROOF FIRST", text: "Every system comes with why it works — zero blind guessing!", visible: true, active: true, tone: "gold" },
          ]}
        />
      )}

      {inSystems && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {tabs.map((tb) => {
              const show = reached(tb.cue);
              const act = activeCue === tb.cue || activeCue === tb.altCue;
              return show ? (
                <div key={tb.label} style={{ padding: "12px 14px", borderRadius: 12, textAlign: "center", fontFamily: MONO, fontSize: 15, fontWeight: 900, background: act ? tb.c : "#FFFFFF", color: act ? "#FFFFFF" : tb.c, border: `2px solid ${tb.c}` }}>
                  {tb.label}
                </div>
              ) : (
                <div key={tb.label} />
              );
            })}
          </div>

          {(activeCue === "r5_rule" || activeCue === "r5_proof") && (
            <MathTraceBoard
              tag="SYSTEM 1 • NUMBERS ENDING IN 5"
              question="Rule: n × (n + 1)  |  25"
              tagColor={C.teal}
              greenGlow={reached("r5_proof")}
              note="Why it works: (10n + 5)² = 100n(n + 1) + 25 — last 2 digits are ALWAYS 25!"
              steps={[
                { label: "75²", expr: "7 × 8 = 56   |   25   ⟶   5,625 ✓", visible: true, active: activeCue === "r5_rule", tone: "teal" },
                { label: "95² & 145²", expr: "9×10 | 25 = 9,025 ✓     |     14×15 | 25 = 21,025 ✓", visible: reached("r5_proof"), active: activeCue === "r5_proof", isAnswer: true },
              ]}
            />
          )}

          {activeCue === "r50_rule" && (
            <MathTraceBoard
              tag="SYSTEM 2 • SQUARES NEAR 50 (WHY BASE 25?)"
              question="(50 + d)² = (25 + d) | d²     [Proof: 2,500 + 100d + d²]"
              tagColor={C.gold}
              greenGlow
              note="Pad d² to 2 digits (3² ⟶ 09, (−2)² ⟶ 04)!"
              steps={[
                { label: "53² (d = +3)", expr: "(25 + 3) | 09   =   2,809 ✓", visible: true, tone: "gold" },
                { label: "48² (d = −2)", expr: "(25 − 2) | 04   =   2,304 ✓", visible: true, isAnswer: true },
              ]}
            />
          )}

          {activeCue === "r100_rule" && (
            <MathTraceBoard
              tag="SYSTEM 3 • SQUARES NEAR 100 (WHY NUMBER + d?)"
              question="(100 + d)² = (Number + d) | d²     [Proof: 100 + 2d = N + d]"
              tagColor={C.sky}
              greenGlow
              steps={[
                { label: "104² (+4)", expr: "(104 + 4) | 16   =   10,816 ✓", visible: true, tone: "sky" },
                { label: "92² (−8)", expr: "(92 − 8) | 64   =   8,464 ✓", visible: true, isAnswer: true },
              ]}
            />
          )}

          {activeCue === "runiv_rule" && (
            <MathTraceBoard
              tag="SYSTEM 4 • UNIVERSAL METHOD (FOR ANY NUMBER!)"
              question="a² = (a − b)(a + b) + b²"
              tagColor={C.emerald}
              greenGlow
              note="Pick b to hit the nearest clean zero number (77 + 3 = 80)!"
              steps={[
                { label: "77² (b = 3)", expr: "(77 − 3)(77 + 3) + 3²  =  74 × 80 + 9", visible: true, tone: "teal" },
                { label: "ANSWER", expr: "5,920 + 9  =  5,929 ✓", visible: true, isAnswer: true },
              ]}
            />
          )}
        </>
      )}

      {inPause && (
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <PauseTryBar
            active={ring.active}
            progress={ring.progress}
            secondsRemaining15={ring.secondsRemaining15}
            done={ring.done}
            promptText="1) 95²     |     2) 53²     |     3) 104²     |     4) 77²"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {[
              { q: "95² = ?", a: "9×10 | 25 = 9,025 ✓", show: reached("ans_1"), c: C.teal },
              { q: "53² = ?", a: "25+3 | 09 = 2,809 ✓", show: reached("ans_1"), c: C.gold },
              { q: "104² = ?", a: "108 | 16 = 10,816 ✓", show: reached("ans_4"), c: C.sky },
              { q: "77² = ?", a: "74×80 + 9 = 5,929 ✓", show: reached("ans_4"), c: C.emerald },
            ].map((it) => (
              <GlowCard key={it.q} active={it.show} emeraldGlow={it.show} accent={it.show ? C.emerald : it.c} style={{ padding: "22px 18px" }}>
                <div style={{ fontFamily: MONO, fontSize: 25, fontWeight: 900, color: C.ink }}>{it.q}</div>
                {it.show && (
                  <div style={{ fontFamily: MONO, fontSize: 17.5, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "10px 12px", borderRadius: 10, marginTop: 12 }}>
                    {it.a}
                  </div>
                )}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
