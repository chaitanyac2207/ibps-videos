import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { ConceptStage, GlowCard, MathTraceBoard, PauseTryBar } from "../ui";

export const S04_TablesAndSquares: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { activeCue, reached, pauseRing } = useSceneTiming(f, 3);

  const inTables = !reached("what_sq");
  const inGrid = reached("what_sq") && !reached("sq_proof");
  const inProof = reached("sq_proof") && !reached("pause_try");
  const inPause = reached("pause_try");

  const ring = pauseRing("pause_try", "ans_sq");

  const row1 = Array.from({ length: 10 }, (_, i) => ({ n: i + 1, sq: (i + 1) ** 2 }));
  const row2 = Array.from({ length: 10 }, (_, i) => ({ n: i + 11, sq: (i + 11) ** 2 }));
  const row3 = Array.from({ length: 10 }, (_, i) => ({ n: i + 21, sq: (i + 21) ** 2 }));

  const squareRows = [
    { label: "GROUP 1 • 1² TO 10²", data: row1, cue: "sq_row1", c: C.teal },
    { label: "GROUP 2 • 11² TO 20² (MOST TESTED IN EXAM!)", data: row2, cue: "sq_row2", c: C.gold },
    { label: "GROUP 3 • 21² TO 30²", data: row3, cue: "sq_row3", c: C.sky },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%" }}>
      {inTables && (
        <ConceptStage
          badge="TABLES 11–20 • MIND-SPLIT METHOD"
          title="Never Memorize 11–20 Blindly — Split Into (10 + Unit)"
          meaning="Break any teen number into 10 plus the second digit, multiply both parts cleanly, and add!"
          accent={C.teal}
          points={[
            { badge: "SPLIT RULE", text: "17 × 6 = (10 + 7) × 6   ⟶   Only need Tables 1–10!", visible: reached("what_split"), active: activeCue === "what_split", tone: "teal" },
            { badge: "LIVE 17 × 6", text: "(10 × 6 = 60)  +  (7 × 6 = 42)   =   102 ✓   (1 second!)", visible: reached("split_ex"), active: activeCue === "split_ex", tone: "gold" },
            { badge: "LIVE 19 × 7", text: "(10 × 7 = 70)  +  (9 × 7 = 63)   =   133 ✓", visible: reached("split_ex"), tone: "emerald" },
          ]}
        />
      )}

      {inGrid && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <GlowCard active={activeCue === "what_sq"} accent={C.gold} style={{ padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>WHAT IS A SQUARE? (n² = n × n)</span>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.ink }}>
                Multiply a number by itself (5² = 5 × 5 = 25, NEVER 5+5) — Learn 1²–30² Row by Row
              </div>
            </div>
          </GlowCard>

          {squareRows.map((row) =>
            reached(row.cue) ? (
              <GlowCard key={row.label} active={activeCue === row.cue} accent={row.c} style={{ padding: "14px 18px" }}>
                <div style={{ fontSize: 12.5, fontWeight: 900, color: row.c, marginBottom: 8 }}>{row.label}</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 8 }}>
                  {row.data.map((cell) => (
                    <div key={cell.n} style={{ padding: "12px 4px", borderRadius: 11, textAlign: "center", background: C.rowBg, border: `1.5px solid ${row.c}55` }}>
                      <div style={{ fontSize: 12.5, fontWeight: 800, color: C.muted }}>{cell.n}²</div>
                      <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>{cell.sq}</div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            ) : null
          )}
        </div>
      )}

      {inProof && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, alignItems: "center" }}>
          <GlowCard active={activeCue === "sq_proof"} accent={C.sky} style={{ padding: "26px 28px", display: "flex", alignItems: "center", gap: 22 }}>
            <svg width={170} height={170} viewBox="0 0 140 140">
              <rect x="8" y="8" width="96" height="96" rx="8" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
              <text x="56" y="62" textAnchor="middle" fill={C.ink} fontWeight="900" fontSize="18">n × n</text>
              <rect x="108" y="8" width="22" height="96" rx="5" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
              <text x="119" y="60" textAnchor="middle" fill={C.gold} fontWeight="900" fontSize="13">+n</text>
              <rect x="8" y="108" width="96" height="22" rx="5" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
              <text x="56" y="124" textAnchor="middle" fill={C.gold} fontWeight="900" fontSize="13">+n</text>
              <rect x="108" y="108" width="22" height="22" rx="5" fill={C.coral} />
              <text x="119" y="124" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="12">+1</text>
            </svg>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 12.5, fontWeight: 900, color: C.sky, letterSpacing: 1.2 }}>PICTURE PROOF • n² ⟶ (n + 1)²</span>
              <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink, marginTop: 8 }}>
                (n + 1)² = n² + n + (n + 1)
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.sub, marginTop: 8, lineHeight: 1.45 }}>
                Forget 26²? Just add old number + new number to 25²!
              </div>
            </div>
          </GlowCard>

          {reached("sq_trace") ? (
            <MathTraceBoard
              tag="NEXT-SQUARE JUMP TRICK"
              question="26²   &   31²"
              tagColor={C.teal}
              greenGlow
              steps={[
                { label: "STEP 1 • 26²", expr: "25² (625) + 25 + 26 = 625 + 51 = 676  ✓", visible: true, active: true, tone: "teal" },
                { label: "STEP 2 • 31²", expr: "30² (900) + 30 + 31 = 961  ✓", visible: true, isAnswer: true },
              ]}
            />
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
            promptText="1) 19² = ?      |      2) 24² = ?      |      3) 16 × 15 = ?"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
            {[
              { q: "19² = ?", a: "361 ✓", c: C.teal },
              { q: "24² = ?", a: "576 ✓", c: C.gold },
              { q: "16 × 15 = ?", a: "15² + 15 = 240 ✓", c: C.sky },
            ].map((it) => (
              <GlowCard key={it.q} active={reached("ans_sq")} emeraldGlow={reached("ans_sq")} accent={reached("ans_sq") ? C.emerald : it.c} style={{ padding: "26px 28px" }}>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink }}>{it.q}</div>
                {reached("ans_sq") && (
                  <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, background: C.emeraldSoft, padding: "12px 16px", borderRadius: 12, marginTop: 14 }}>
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
