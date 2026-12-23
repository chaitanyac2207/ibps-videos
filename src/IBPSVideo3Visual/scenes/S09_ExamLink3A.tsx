import React from "react";
import { useCurrentFrame } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { GlowCard, PauseTryBar, PhaseRibbon } from "../ui";

const ExamPipe: React.FC<{
  badge: string;
  prompt: string;
  steps: Array<{ label: string; value: string; col: string; soft: string }>;
  finalValue: string;
}> = ({ badge, prompt, steps, finalValue }) => (
  <div style={{ background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 24, padding: "22px 28px", boxShadow: `0 16px 40px ${C.emeraldGlow}` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <span style={{ background: C.emerald, color: "#FFFFFF", fontSize: 12.5, fontWeight: 900, padding: "5px 14px", borderRadius: 10 }}>{badge}</span>
      <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.ink }}>{prompt}</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      {steps.map((s, idx) => (
        <React.Fragment key={s.label}>
          <div style={{ flex: 1, background: s.soft, border: `2px solid ${s.col}`, borderRadius: 16, padding: "14px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: s.col }}>{s.label}</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 6 }}>{s.value}</div>
          </div>
          {idx < steps.length - 1 && <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.muted }}>→</span>}
        </React.Fragment>
      ))}
      <span style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.emerald }}>⇒</span>
      <div style={{ minWidth: 160, background: C.emeraldSoft, border: `3px solid ${C.emerald}`, borderRadius: 16, padding: "14px 18px", textAlign: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>SOLVED</div>
        <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{finalValue}</div>
      </div>
    </div>
  </div>
);

export const S09_ExamLink3A: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { reached, pauseRing } = useSceneTiming(f, 8);

  const phase = reached("pause_e3a") ? "TRY" : reached("e3a_beejank") ? "VEDIC" : "EXAM";
  const ring = pauseRing("pause_e3a", "ans_e3a", 12);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
      <PhaseRibbon activePhase={phase} vedicName="BEEJANK MOD-9 GUARD" />

      {!reached("e3a_q1") && (
        <GlowCard active glowColor={C.emerald} greenGlow style={{ textAlign: "center" }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: C.emerald }}>MODULE 3A REAL EXAM LAB • 5 TRACES + VEDIC MOD-9 CHECK</div>
          <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 10 }}>
            Every Simplification Pattern Solved Step-by-Step in Under 15 Seconds
          </div>
        </GlowCard>
      )}

      {reached("e3a_q1") && !reached("e3a_q2") && (
        <ExamPipe
          badge="EXAM 1 • SQUARE RECALL + ×15 TRICK"
          prompt="(1,296 ÷ 36) × 15 + 17² − 140 = ?"
          steps={[
            { label: "36² RECALL", value: "1,296 ÷ 36 = 36", col: C.teal, soft: C.tealSoft },
            { label: "×15 = ×10+HALF", value: "360 + 180 = 540", col: C.sky, soft: C.skySoft },
            { label: "+ 17² − 140", value: "540 + 289 − 140", col: C.gold, soft: C.goldSoft },
          ]}
          finalValue="689 ✓"
        />
      )}

      {reached("e3a_q2") && !reached("e3a_q3") && (
        <ExamPipe
          badge="EXAM 2 • FRIENDLY PERCENT PIPELINE"
          prompt="125% of 640 − 87.5% of 480 = ?"
          steps={[
            { label: "125% = 5/4", value: "(5/4) × 640 = 800", col: C.purple, soft: C.purpleSoft },
            { label: "87.5% = 7/8", value: "(7/8) × 480 = 420", col: C.coral, soft: C.coralSoft },
          ]}
          finalValue="380 ✓"
        />
      )}

      {reached("e3a_q3") && !reached("e3a_q4") && (
        <ExamPipe
          badge="EXAM 3 • DIVIDE-FIRST FRACTIONS"
          prompt="5/12 of 960 + 7/15 of 450 − 2/3 of 540"
          steps={[
            { label: "960 ÷ 12 = 80", value: "80 × 5 = 400", col: C.teal, soft: C.tealSoft },
            { label: "450 ÷ 15 = 30", value: "30 × 7 = 210", col: C.sky, soft: C.skySoft },
            { label: "540 ÷ 3 = 180", value: "− (180 × 2 = 360)", col: C.gold, soft: C.goldSoft },
          ]}
          finalValue="250 ✓"
        />
      )}

      {reached("e3a_q4") && !reached("e3a_q5") && (
        <ExamPipe
          badge="EXAM 4 • VILOKANAM ROOTS + SQUARE"
          prompt="√4,225 + ∛5,832 + 12² = ?"
          steps={[
            { label: "TAIL-5 ROOT", value: "√4,225 = 65", col: C.teal, soft: C.tealSoft },
            { label: "CUBE SWAP 2↔8", value: "∛5,832 = 18", col: C.purple, soft: C.purpleSoft },
            { label: "+ 12²", value: "+ 144", col: C.gold, soft: C.goldSoft },
          ]}
          finalValue="227 ✓"
        />
      )}

      {reached("e3a_q5") && !reached("e3a_beejank") && (
        <ExamPipe
          badge="EXAM 5 • STRICT LEFT → RIGHT CHAIN"
          prompt="3,600 ÷ 15 ÷ 8 × 5 = ?"
          steps={[
            { label: "LEFT DIVIDE 1", value: "3,600 ÷ 15 = 240", col: C.teal, soft: C.tealSoft },
            { label: "LEFT DIVIDE 2", value: "240 ÷ 8 = 30", col: C.sky, soft: C.skySoft },
            { label: "MULTIPLY END", value: "30 × 5", col: C.gold, soft: C.goldSoft },
          ]}
          finalValue="150 ✓"
        />
      )}

      {reached("e3a_beejank") && !reached("pause_e3a") && (
        <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
          <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
                VEDIC BEEJANK (MOD-9 CHECKER) • VERIFY EXACT ANSWERS IN 2s!
              </span>
              <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>36 × 15 = 540 ✓</span>
            </div>
            <svg viewBox="0 0 560 220" width="100%" height={206} style={{ display: "block", fontFamily: MONO }}>
              <rect x="24" y="18" width="236" height="66" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
              <text x="142" y="45" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">LEFT DIGIT SUMS (CAST OUT 9)</text>
              <text x="142" y="71" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900">(3+6=9→0) × 6 = 0</text>

              <text x="280" y="59" textAnchor="middle" fill={C.emerald} fontSize="28" fontWeight="900">=</text>

              <rect x="300" y="18" width="236" height="66" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
              <text x="418" y="45" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">ANSWER DIGIT SUM</text>
              <text x="418" y="71" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900">5 + 4 + 0 = 9 → 0</text>

              <rect x="24" y="118" width="512" height="72" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="162" textAnchor="middle" fill={C.emerald} fontSize="23" fontWeight="900">0 === 0 MATCH! 100% VERIFIED ✓</text>
            </svg>
          </div>
          <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
            <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>DROP 9S ANYTIME!</div>
              <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Digits summing to 9 turn into 0 cleanly!</div>
            </div>
            <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>NEVER GUESS CLOSE OPTIONS</div>
              <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Catches any slip in long chains in 2 seconds!</div>
            </div>
          </div>
        </div>
      )}

      {reached("pause_e3a") && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <PauseTryBar active={ring.active} progress={ring.progress} secondsRemaining15={ring.secondsRemaining} done={ring.done} promptText="12s MODULE 3A MIX — TIMED SPRINT" />
          <div style={{ display: "flex", gap: 20 }}>
            <GlowCard greenGlow={reached("ans_e3a")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>1) GROUP + SQUARE</div>
              <div style={{ fontFamily: MONO, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 8 }}>25 × 28 + 18² − 124</div>
              {reached("ans_e3a") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>700 + 324 − 124 = 700 + 200 = 900 ✓</div>}
            </GlowCard>
            <GlowCard greenGlow={reached("ans_e3a")} style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: C.gold }}>2) FRIENDLY PERCENT COMBO</div>
              <div style={{ fontFamily: MONO, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 8 }}>37.5% of 640 + 16⅔% of 360</div>
              {reached("ans_e3a") && <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.emerald, marginTop: 10 }}>(3/8×640=240) + (1/6×360=60) = 300 ✓</div>}
            </GlowCard>
          </div>
        </div>
      )}
    </div>
  );
};
