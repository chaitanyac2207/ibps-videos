import React from "react";
import { useCurrentFrame } from "remotion";
import { VedicFourSquarersDiagram } from "../vedicDiagrams";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

export const S14_VedicSquares: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 13);

  const phase = reached("pause_vsq") ? "TRY" : reached("vsq_s1") ? "VEDIC" : "WHAT";
  const ring = pauseRing("pause_vsq", "ans_vsq", 12);

  const activeSys: 1 | 2 | 3 | 4 = reached("vsq_s4") ? 4 : reached("vsq_s3") ? 3 : reached("vsq_s2") ? 2 : 1;
  const subStep: 1 | 2 = (activeSys === 1 && reached("vsq_s1b")) || (activeSys === 2 && reached("vsq_s2b")) ? 2 : 1;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
      <PhaseRibbon activePhase={phase} vedicName="4 VEDIC SQUARERS" />

      {/* Progressive 1-System-at-a-Time Visual Box-and-Arrow Stage */}
      {!reached("pause_vsq") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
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

          {reached("vsq_s1") && <VedicFourSquarersDiagram system={activeSys} subStep={subStep} />}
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
