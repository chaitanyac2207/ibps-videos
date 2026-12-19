import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, MathTraceBoard, PauseTryBar, PhaseRibbon } from "../ui";

export const S07_VedicFriendlyMult: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 6);

  const phase = reached("pause_fr") ? "TRY" : reached("fr_5") ? "VEDIC" : reached("fr_map") ? "WHY" : "WHAT";
  const ring = pauseRing("pause_fr", "ans_fr", 12);

  const activeTrick = reached("fr_99")
    ? "×9 / ×99"
    : reached("fr_15")
    ? "×15 (10+HALF)"
    : reached("fr_125")
    ? "×125 (÷8 ×1k)"
    : reached("fr_25")
    ? "×25 (÷4 ×100)"
    : "×5 (÷2 ×10)";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="ANURUPYENA SEESAW" />

      {/* Seesaw Balance Intro */}
      {!reached("fr_5") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <GlowCard active glowColor={C.gold} style={{ background: C.goldSoft }}>
            <div style={{ fontSize: 13.5, fontWeight: 900, color: C.gold }}>VEDIC PROPORTIONALITY LAW • PRODUCT REMAINS LOCKED</div>
            <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 8 }}>
              (A ÷ 2) × (B × 2) === A × B ✓
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: C.sub, marginTop: 4 }}>
              Halve the even number while doubling the friendly 5/25/125 — zero change in Area!
            </div>
          </GlowCard>

          {reached("fr_map") && (
            <div style={{ display: "flex", gap: 14 }}>
              {[
                { l: "× 5", r: "× 10 ÷ 2", col: C.teal, soft: C.tealSoft },
                { l: "× 25", r: "× 100 ÷ 4", col: C.sky, soft: C.skySoft },
                { l: "× 125", r: "× 1,000 ÷ 8", col: C.purple, soft: C.purpleSoft },
              ].map((m) => (
                <div key={m.l} style={{ flex: 1, background: m.soft, border: `2px solid ${m.col}`, borderRadius: 18, padding: 18, textAlign: "center" }}>
                  <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: m.col }}>{m.l}</div>
                  <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink, marginTop: 6 }}>= {m.r}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Spotlight 1-Trick-at-a-Time Stage */}
      {reached("fr_5") && !reached("pause_fr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
            {["×5 (÷2 ×10)", "×25 (÷4 ×100)", "×125 (÷8 ×1k)", "×15 (10+HALF)", "×9 / ×99"].map((lbl) => {
              const on = lbl === activeTrick;
              return (
                <div key={lbl} style={{ padding: "8px 16px", borderRadius: 14, background: on ? C.gold : "#FFFFFF", color: on ? "#FFFFFF" : C.muted, border: `2px solid ${on ? C.gold : C.border}`, fontFamily: MONO, fontSize: 15, fontWeight: 900 }}>
                  {lbl}
                </div>
              );
            })}
          </div>

          {!reached("fr_25") && (
            <MathTraceBoard
              badge="SEESAW TRICK 1 • ×5"
              prompt="64 × 5 = ?"
              greenGlow
              rows={[{ id: "s5", tag: "HALVE & ×10", expr: "(64 ÷ 2) × (5 × 2) = 32 × 10 = 320 ✓", tone: "green", revealed: true, active: true }]}
            />
          )}

          {reached("fr_25") && !reached("fr_125") && (
            <MathTraceBoard
              badge="SEESAW TRICK 2 • ×25"
              prompt="52 × 25 = ?"
              greenGlow
              rows={[
                { id: "s25", tag: "÷4 THEN ×100", expr: "(52 ÷ 4) × 100 = 13 × 100 = 1,300 ✓", note: "Rem .25/.50/.75 if uneven", tone: "green", revealed: true, active: true },
              ]}
            />
          )}

          {reached("fr_125") && !reached("fr_15") && (
            <MathTraceBoard
              badge="SEESAW TRICK 3 • ×125"
              prompt="88 × 125 = ?"
              greenGlow
              rows={[{ id: "s125", tag: "÷8 THEN ×1k", expr: "(88 ÷ 8) × 1,000 = 11 × 1,000 = 11,000 ✓", tone: "green", revealed: true, active: true }]}
            />
          )}

          {reached("fr_15") && !reached("fr_99") && (
            <MathTraceBoard
              badge="EXAM BONUS • ×15 = ×10 + HALF"
              prompt="36 × 15 = ?"
              accent={C.purple}
              greenGlow
              rows={[{ id: "s15", tag: "ADD HALF", expr: "360 (×10) + 180 (half) = 540 ✓", note: "Mental in 2 seconds!", tone: "green", revealed: true, active: true }]}
            />
          )}

          {reached("fr_99") && (
            <MathTraceBoard
              badge="PEELER TRICK • 9 = 10−1 | 99 = 100−1"
              prompt="Subtract Original Once From Clean 10/100"
              accent={C.gold}
              greenGlow
              rows={[
                { id: "s9", tag: "×9", expr: "73 × 9 = 730 − 73 = 657 ✓", tone: "sky", revealed: true },
                { id: "s99", tag: "×99", expr: "67 × 99 = 6,700 − 67 = 6,633 ✓", tone: "green", revealed: true, active: true },
              ]}
            />
          )}
        </div>
      )}

      {/* Pause & Try */}
      {reached("pause_fr") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s PAUSE & TRY — FRIENDLY MULTIPLICATION" />
          <div style={{ display: "flex", gap: 18 }}>
            {[
              { q: "1) 48 × 25", a: "48÷4 | 00 = 1,200 ✓" },
              { q: "2) 44 × 15", a: "440 + 220 = 660 ✓" },
              { q: "3) 84 × 99", a: "8,400 − 84 = 8,316 ✓" },
            ].map((item) => (
              <GlowCard key={item.q} greenGlow={reached("ans_fr")} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>{item.q}</div>
                {reached("ans_fr") && (
                  <div style={{ fontFamily: MONO, fontSize: 23, fontWeight: 900, color: C.emerald, marginTop: 10 }}>{item.a}</div>
                )}
              </GlowCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
