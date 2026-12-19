import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S14_VedicSquares: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 13);

  const phase = reached("pause_vsq") ? "TRY" : reached("vsq_s1") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_vsq", "ans_vsq", 12);

  const activeSys = reached("vsq_s4") ? 4 : reached("vsq_s3") ? 3 : reached("vsq_s2") ? 2 : 1;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="4 VEDIC SQUARERS" />

      {/* Progressive 1-System-at-a-Time Stage */}
      {!reached("pause_vsq") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {reached("vsq_s1") && (
            <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
              {[
                { id: 1, lbl: "1. TAIL 5 (EKADHIKENA)" },
                { id: 2, lbl: "2. NEAR 50 (BASE 25)" },
                { id: 3, lbl: "3. NEAR 100 ANCHOR" },
                { id: 4, lbl: "4. UNIVERSAL SHIFT" },
              ].map((tab) => (
                <div
                  key={tab.id}
                  style={{
                    padding: "8px 18px",
                    borderRadius: 14,
                    background: activeSys === tab.id ? C.purple : "#FFFFFF",
                    color: activeSys === tab.id ? "#FFFFFF" : C.muted,
                    border: `2px solid ${activeSys === tab.id ? C.purple : C.border}`,
                    fontFamily: MONO,
                    fontSize: 14,
                    fontWeight: 900,
                  }}
                >
                  {tab.lbl}
                </div>
              ))}
            </div>
          )}

          {!reached("vsq_s1") && (
            <GlowCard active glowColor={C.purple}>
              <div style={{ fontSize: 14, fontWeight: 900, color: C.purple }}>4 SYSTEMS COVERING EVERY SQUARE UP TO 999²</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                Tail 5  •  Near 50 (Base 25)  •  Near 100  •  (a−b)(a+b)+b² Shift
              </div>
            </GlowCard>
          )}

          {reached("vsq_s1") && !reached("vsq_s2") && (
            <MathTraceBoard
              badge="SYSTEM 1 • VEDIC EKADHIKENA PURVENA (TAIL 5)"
              prompt="(10n + 5)² = n(n + 1) | 25"
              accent={C.purple}
              greenGlow={reached("vsq_s1b")}
              rows={[
                { id: "q1", tag: "75²", expr: "(7 × 8 = 56) | 25 = 5,625 ✓", tone: "purple", revealed: true },
                { id: "q2", tag: "145² (3-DIGIT)", expr: "(14 × 15 = 210) | 25 = 21,025 ✓", tone: "green", revealed: reached("vsq_s1b"), active: reached("vsq_s1b") },
              ]}
            />
          )}

          {reached("vsq_s2") && !reached("vsq_s3") && (
            <MathTraceBoard
              badge="SYSTEM 2 • NEAR 50 DIAL (ANCHOR = 25)"
              prompt="(50 + d)² = (25 + d) | d²  [2-digit tail!]"
              accent={C.teal}
              greenGlow={reached("vsq_s2b")}
              rows={[
                { id: "q3", tag: "53² (d=+3)", expr: "(25 + 3 = 28) | (3² = 09) = 2,809 ✓", note: "Pad single-digit 9 → 09!", tone: "teal", revealed: true },
                { id: "q4", tag: "48² (d=−2)", expr: "(25 − 2 = 23) | ((−2)² = 04) = 2,304 ✓", tone: "green", revealed: reached("vsq_s2b"), active: reached("vsq_s2b") },
              ]}
            />
          )}

          {reached("vsq_s3") && !reached("vsq_s4") && (
            <MathTraceBoard
              badge="SYSTEM 3 • NEAR 100 ANCHOR"
              prompt="(100 + d)² = (N + d) | d²"
              accent={C.gold}
              greenGlow
              rows={[
                { id: "q5", tag: "104² (+4)", expr: "(104 + 4 = 108) | 16 = 10,816 ✓", tone: "sky", revealed: true },
                { id: "q6", tag: "92² (−8)", expr: "(92 − 8 = 84) | 64 = 8,464 ✓", tone: "green", revealed: true, active: true },
              ]}
            />
          )}

          {reached("vsq_s4") && (
            <MathTraceBoard
              badge="SYSTEM 4 • UNIVERSAL SHIFT SEESAW"
              prompt="a² = (a − b)(a + b) + b²  [Push to Round Zero]"
              accent={C.purple}
              greenGlow
              rows={[
                { id: "q7", tag: "77² (b=3)", expr: "(77 − 3)(77 + 3) + 3² = 74 × 80 + 9", note: "74×8 = 592 → 5,920", tone: "purple", revealed: true },
                { id: "q8", tag: "RESULT", expr: "5,920 + 9 = 5,929 ✓", tone: "green", revealed: true, active: true },
              ]}
            />
          )}
        </div>
      )}

      {/* Pause & Try */}
      {reached("pause_vsq") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — MATCH THE FASTEST SQUARER" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { q: "1) 95²", a: "9×10 | 25 = 9,025 ✓" },
              { q: "2) 56²", a: "25+6 | 36 = 3,136 ✓" },
              { q: "3) 96²", a: "96−4 | 16 = 9,216 ✓" },
              { q: "4) 68² (Shift b=2)", a: "66×70 + 4 = 4,624 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_vsq")} style={{ padding: "16px 22px" }}>
                <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_vsq") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 6 }}>{item.a}</div>}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
