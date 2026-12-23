import React from "react";
import { C, MONO } from "./theme";

/* --------------------------------------------------------------------------
 * A. SimpVsApproxBullseyeDiagram (S01) — Exact "=" vs Approx "≈" Bullseye
 * -------------------------------------------------------------------------- */
export const SimpVsApproxBullseyeDiagram: React.FC<{
  showApprox: boolean;
}> = ({ showApprox }) => {
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            TARGET CLARITY • EXACT "=" VS APPROX "≈"
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
            {showApprox ? "Two Distinct Exam Modes" : "Module 3A: Exact Only!"}
          </span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {/* Left Bullseye: Exact Simplification */}
          <rect x="20" y="18" width="248" height="226" rx="18" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="144" y="45" textAnchor="middle" fill={C.teal} fontSize="12.5" fontWeight="900">PART 3A • SIMPLIFICATION (=)</text>
          <circle cx="144" cy="126" r="56" fill="#FFFFFF" stroke={C.teal} strokeWidth="3" />
          <circle cx="144" cy="126" r="32" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <circle cx="144" cy="126" r="10" fill={C.teal} />
          <text x="144" y="206" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">100% Exact Pinpoint</text>
          <text x="144" y="229" textAnchor="middle" fill={C.coral} fontSize="14.5" fontWeight="900">NEVER Round Numbers!</text>

          {/* Right Target: Approximation */}
          <g opacity={showApprox ? 1 : 0.35}>
            <rect x="292" y="18" width="248" height="226" rx="18" fill={showApprox ? C.goldSoft : "#F8FAFC"} stroke={showApprox ? C.gold : C.border} strokeWidth="2.5" />
            <text x="416" y="46" textAnchor="middle" fill={C.gold} fontSize="15" fontWeight="900">PART 3B • APPROX (≈)</text>
            <circle cx="416" cy="126" r="62" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" strokeDasharray="8 5" />
            <circle cx="416" cy="126" r="36" fill="#FFFFFF" stroke={C.gold} strokeWidth="2.5" />
            <circle cx="416" cy="126" r="9" fill={C.emerald} />
            <text x="416" y="206" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">Wide Bullseye Zone</text>
            <text x="416" y="229" textAnchor="middle" fill={C.emerald} fontSize="14.5" fontWeight="900">Snap Ugly Decimals (25s) ✓</text>
          </g>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>RULE FOR SIMPLIFICATION (=)</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>Zero Rounding — Exact Arithmetic!</div>
          <div style={{ fontSize: 15.5, fontWeight: 800, color: C.sub, marginTop: 4 }}>Use Grouping, Cancel Scissors, BODMAS &amp; Surds.</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: showApprox ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${showApprox ? C.emerald : C.border}`, opacity: showApprox ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>RULE FOR APPROXIMATION (≈)</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Look for "What approximate value?"</div>
          <div style={{ fontSize: 15.5, fontWeight: 800, color: "#065F46", marginTop: 4 }}>Snap to friendly anchors &amp; control UP/DOWN error!</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * B. FourStepZeroHunterDiagram (S02) — Zero-Hunter Pairs, Scissors & Divide-First
 * -------------------------------------------------------------------------- */
export const FourStepZeroHunterDiagram: React.FC<{
  mode: "group125" | "scissors84" | "divide36";
  solved: boolean;
}> = ({ mode, solved }) => {
  if (mode === "group125") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              STEP 1–2 • ZERO-HUNTER GROUPING
            </span>
            <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.ink }}>
              125 × 16 × 5 {solved ? "= 10,000 ✓" : "= ?"}
            </span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="26" y="18" width="136" height="58" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="94" y="55" textAnchor="middle" fill={C.ink} fontSize="27" fontWeight="900">125</text>

            <text x="184" y="56" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">×</text>

            <rect x="206" y="18" width="160" height="58" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="286" y="55" textAnchor="middle" fill={C.purple} fontSize="25" fontWeight="900">16 (8×2)</text>

            <text x="388" y="56" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">×</text>

            <rect x="410" y="18" width="124" height="58" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="472" y="55" textAnchor="middle" fill={C.ink} fontSize="27" fontWeight="900">5</text>

            {/* Partner Pair Arcs */}
            <path d="M 94 76 L 144 116 M 248 76 L 170 116" stroke={C.teal} strokeWidth="4" />
            <path d="M 326 76 L 395 116 M 472 76 L 420 116" stroke={C.gold} strokeWidth="4" />

            <rect x="34" y="116" width="232" height="54" rx="13" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="150" y="151" textAnchor="middle" fill={C.teal} fontSize="21" fontWeight="900">125×8 = 1,000</text>

            <text x="284" y="152" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">×</text>

            <rect x="304" y="116" width="222" height="54" rx="13" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="415" y="151" textAnchor="middle" fill={C.gold} fontSize="21" fontWeight="900">2 × 5 = 10</text>

            {solved && (
              <g>
                <rect x="95" y="192" width="370" height="58" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="280" y="230" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">1,000 × 10 = 10,000 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 &amp; 2 • SPLIT TO MATCH ZEROES</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>125 loves 8  ⇒  Split 16 = 8 × 2</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>ZERO-PAIN MENTAL ANSWER</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>1,000 × 10 = 10,000 ✓ (3s!)</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "scissors84") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              STEP 3 • CANCEL SCISSORS (NEVER MULTIPLY BIG!)
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>(84 × 45) ÷ (63 × 15) = 4 ✓</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="64" y="18" width="112" height="54" rx="12" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="120" y="53" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">84</text>
            <line x1="78" y1="62" x2="162" y2="26" stroke={C.coral} strokeWidth="3.5" />
            <rect x="184" y="26" width="54" height="32" rx="8" fill={C.teal} />
            <text x="211" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">→ 4</text>

            <rect x="330" y="18" width="112" height="54" rx="12" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="386" y="53" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">45</text>
            <line x1="344" y1="62" x2="428" y2="26" stroke={C.coral} strokeWidth="3.5" />
            <rect x="450" y="26" width="54" height="32" rx="8" fill={C.gold} />
            <text x="477" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">→ 3</text>

            <line x1="48" y1="92" x2="512" y2="92" stroke={C.ink} strokeWidth="4" />

            <rect x="64" y="110" width="112" height="54" rx="12" fill="#F8FAFC" stroke={C.teal} strokeWidth="2.5" />
            <text x="120" y="145" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">63</text>
            <line x1="78" y1="154" x2="162" y2="118" stroke={C.coral} strokeWidth="3.5" />
            <rect x="184" y="118" width="54" height="32" rx="8" fill={C.teal} />
            <text x="211" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">→ 3</text>

            <rect x="330" y="110" width="112" height="54" rx="12" fill="#F8FAFC" stroke={C.gold} strokeWidth="2.5" />
            <text x="386" y="145" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">15</text>
            <line x1="344" y1="154" x2="428" y2="118" stroke={C.coral} strokeWidth="3.5" />
            <rect x="450" y="118" width="54" height="32" rx="8" fill={C.gold} />
            <text x="477" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">→ 1</text>

            <rect x="30" y="190" width="500" height="58" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="280" y="227" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="900">(4 ÷ 3) × 3 (Cancel 3s!) = 4 ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>DIVIDE FIRST WITH COMMON FACTORS</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>84÷21 = 4  •  63÷21 = 3  •  45÷15 = 3</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>FINAL CANCEL ANSWER</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>(4 / 3) × 3 = 4 ✓ (Zero 84×45!)</div>
          </div>
        </div>
      </div>
    );
  }

  // mode === "divide36" (Divide-First + Exam Combo)
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            DIVIDE-FIRST RULE • SHRINK BEFORE MULTIPLY
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>25 × 48 ÷ 30 + 19²</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="26" y="18" width="508" height="58" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="280" y="55" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">Warmup: (36 ÷ 9) × 25 = 4 × 25 = 100 ✓</text>

          <rect x="26" y="102" width="234" height="62" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="143" y="128" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">CANCEL BLOCK (÷6 &amp; ÷5)</text>
          <text x="143" y="154" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900">5 × 8 = 40</text>

          <text x="280" y="142" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">+</text>

          <rect x="300" y="102" width="234" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="417" y="128" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">19² MEMORY RECALL</text>
          <text x="417" y="154" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900">361</text>

          {solved && (
            <g>
              <rect x="95" y="190" width="370" height="58" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="228" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">40 + 361 = 401 ✓</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 • EXACT DIVIDE FIRST</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>(25×48)÷30 → 25×8÷5 = 5×8 = 40</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • ADD 19² = 361</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>40 + 361 = 401 ✓ (10s solved!)</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * C. BodmasOnionFenceDiagram (S03) — Nested Layers, "Of" Clamp & Fences
 * -------------------------------------------------------------------------- */
export const BodmasOnionFenceDiagram: React.FC<{
  mode: "layers" | "trace1" | "trace2";
}> = ({ mode }) => {
  if (mode === "layers") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              BRACKETS ONION • PEEL INSIDE → OUTSIDE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>‾ → ( ) → &#123; &#125; → [ ]</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="24" y="14" width="512" height="236" rx="22" fill="#F8FAFC" stroke={C.border} strokeWidth="2.5" />
            <text x="280" y="39" textAnchor="middle" fill={C.muted} fontSize="14.5" fontWeight="900">4. OUTER SQUARE [  ]</text>

            <rect x="64" y="52" width="432" height="180" rx="20" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="280" y="77" textAnchor="middle" fill={C.sky} fontSize="15" fontWeight="900">3. CURLY BRACE &#123;  &#125;</text>

            <rect x="108" y="92" width="344" height="122" rx="18" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="280" y="117" textAnchor="middle" fill={C.teal} fontSize="15.5" fontWeight="900">2. ROUND BRACKET (  )</text>

            <rect x="156" y="134" width="248" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="3" />
            <text x="280" y="172" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">1. TOP BAR ( ‾ ) FIRST!</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 11 }}>
          <div style={{ padding: "12px 16px", borderRadius: 15, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>CLAMP PRIORITY: "OF" BEATS "÷" &amp; "×"</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>6 of 2 binds tighter than 48 ÷ 6!</div>
          </div>
          <div style={{ padding: "12px 16px", borderRadius: 15, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>EQUAL TIERS FLOW LEFT → RIGHT</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>÷ &amp; × together ⇒ Always Left → Right!</div>
          </div>
          <div style={{ padding: "12px 16px", borderRadius: 15, background: C.coralSoft, border: `2px solid ${C.coral}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>BRICK FENCE RULE (+ AND −)</div>
            <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 4 }}>+ and − separate clean rooms — solve last!</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "trace1") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              LIVE TRACE • BAR (‾) + "OF" CLAMP + FENCE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>48 ÷ 6 of 2 + [15 − (8−3‾)]</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="20" width="230" height="72" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="135" y="47" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">1. "OF" CLAMP FIRST</text>
            <text x="135" y="77" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">6 of 2 = 12</text>

            <rect x="266" y="14" width="28" height="236" rx="8" fill={C.coral} />
            <text x="280" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900">+</text>

            <rect x="310" y="20" width="230" height="72" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="425" y="47" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">2. TOP BAR (‾) FIRST</text>
            <text x="425" y="77" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">(8 − 3) = 5</text>

            <rect x="20" y="114" width="230" height="58" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="135" y="151" textAnchor="middle" fill={C.teal} fontSize="21" fontWeight="900">48 ÷ 12 = 4</text>

            <rect x="310" y="114" width="230" height="58" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="425" y="151" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900">[15 − 5] = 10</text>

            <rect x="115" y="192" width="330" height="56" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="280" y="229" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">4 + 10 = 14 ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.coralSoft, border: `2px solid ${C.coral}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>TRAP WATCH</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#9F1239", marginTop: 4 }}>48 ÷ 6 = 8 × 2 = 16 is WRONG ✗!</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>"of" binds 6 &amp; 2 BEFORE division!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>CLEAN FENCE RESULT</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>4 + [15 − 5] = 4 + 10 = 14 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // trace2: 108 ÷ [ 18 + (12 − 6 ÷ 2) ] = 4
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            4-LAYER TRACE • INSIDE → OUTWARD
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>108 ÷ [18 + (12 − 6÷2)] = 4 ✓</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="34" y="18" width="492" height="58" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="280" y="54" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">1. Inner (12 − 6÷2) ⇒ 12 − 3 = 9</text>

          <rect x="34" y="96" width="492" height="58" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="280" y="132" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">2. Square [18 + 9] ⇒ 27</text>

          <rect x="85" y="176" width="390" height="62" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="280" y="216" textAnchor="middle" fill={C.emerald} fontSize="25" fontWeight="900">3. Outer 108 ÷ 27 = 4 ✓</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>RULE INSIDE ROUND BRACKET</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>BODMAS repeats inside EVERY bracket!</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>EXACT RESULT</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>108 ÷ 27 = 4 ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * C2. FractionZeroFoundationDiagram (S04) — Zero-Level Fraction Pictures
 * -------------------------------------------------------------------------- */
export const FractionZeroFoundationDiagram: React.FC<{
  mode: "box_zero" | "same_slice" | "improper_125";
  solved: boolean;
}> = ({ mode, solved }) => {
  if (mode === "box_zero") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              ZERO LEVEL FRACTIONS • BOTTOM CUTS, TOP PICKS
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
              3/8 of 640 {solved ? "= 240 ✓" : "= ?"}
            </span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="14" width="520" height="48" rx="12" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="280" y="45" textAnchor="middle" fill={C.ink} fontSize="18.5" fontWeight="900">
              Bottom = 8 ⇒ Cut 640 Into 8 Equal Boxes!
            </text>

            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const x = 20 + i * 65;
              const picked = solved && i < 3;
              return (
                <g key={i}>
                  <rect
                    x={x + 2}
                    y="80"
                    width="61"
                    height="78"
                    rx="10"
                    fill={picked ? C.emerald : "#F8FAFC"}
                    stroke={picked ? C.emerald : C.ink}
                    strokeWidth="2.5"
                  />
                  <text x={x + 32.5} y="126" textAnchor="middle" fill={picked ? "#FFFFFF" : C.ink} fontSize="19" fontWeight="900">
                    80
                  </text>
                </g>
              );
            })}

            <rect
              x="20"
              y="180"
              width="520"
              height="66"
              rx="15"
              fill={solved ? C.emeraldSoft : C.goldSoft}
              stroke={solved ? C.emerald : C.gold}
              strokeWidth="3"
            />
            <text x="280" y="220" textAnchor="middle" fill={solved ? C.emerald : C.ink} fontSize="19.5" fontWeight="900">
              {solved ? "Top = 3 ⇒ Pick 3 Green Boxes: 3 × 80 = 240 ✓" : "Step 1: 1 Box Value = 640 ÷ 8 = 80"}
            </text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 • READ FRACTION N/D VISUALLY</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Bottom = Equal Slices | Top = Picked</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>Always divide by Bottom FIRST (`640 ÷ 8 = 80`).</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>STEP 2 • MULTIPLY BY TOP SLICES</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>3 boxes × 80 = 240 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "same_slice") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.coral}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.coral, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              WHY DIFFERENT BOTTOMS MUST MATCH SLICES
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>1/2 + 1/3 = 5/6 ✓</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="14" width="520" height="44" rx="12" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
            <text x="280" y="42" textAnchor="middle" fill={C.coral} fontSize="18" fontWeight="900">
              1/2 + 1/3 ≠ 2/5 ✗ (Different Sized Slices!)
            </text>

            <rect x="20" y="76" width="248" height="72" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="144" y="104" textAnchor="middle" fill={C.sky} fontSize="14" fontWeight="900">CUT INTO 6 EQUAL PIECES</text>
            <text x="144" y="132" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">1/2 = 3/6</text>

            <rect x="292" y="76" width="248" height="72" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="416" y="104" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">CUT INTO 6 EQUAL PIECES</text>
            <text x="416" y="132" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">1/3 = 2/6</text>

            <rect x="20" y="172" width="520" height="72" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="280" y="200" textAnchor="middle" fill={C.emerald} fontSize="14" fontWeight="900">NOW SLICES ARE SAME SIZE (BOTH OUT OF 6!)</text>
            <text x="280" y="229" textAnchor="middle" fill="#065F46" fontSize="22" fontWeight="900">3/6 + 2/6 = (3 + 2)/6 = 5/6 ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.coralSoft, border: `2px solid ${C.coral}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>BIGGEST BEGINNER TRAP</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>NEVER add Bottom + Bottom!</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>Half pizza + third pizza have unequal slice sizes!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>ONE-SECOND BUTTERFLY RULE</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Top: (1×3 + 1×2)=5  |  Bottom: 2×3 = 6 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // improper_125
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            IMPROPER FRACTION &amp; OVER-100% PICTURE
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>5/4 = 1¼ = 125% ✓</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {/* 1 Full Bar = 4/4 = 100% */}
          <rect x="20" y="18" width="320" height="72" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={28 + i * 76} y="28" width="72" height="52" rx="8" fill={C.teal} />
              <text x={64 + i * 76} y="60" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">1/4</text>
            </g>
          ))}
          <text x="438" y="61" textAnchor="middle" fill={C.teal} fontSize="19" fontWeight="900">4/4 = 100%</text>

          {/* Extra 1/4 Slice = 25% */}
          <rect x="20" y="106" width="94" height="68" rx="14" fill={C.gold} stroke={C.gold} strokeWidth="2.5" />
          <text x="67" y="147" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">+ 1/4</text>
          <text x="320" y="147" textAnchor="middle" fill={C.gold} fontSize="20" fontWeight="900">+ 1 Extra Quarter Slice = +25%</text>

          <rect x="20" y="190" width="520" height="58" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="280" y="226" textAnchor="middle" fill="#065F46" fontSize="20" fontWeight="900">
            Total = 5 Quarters = 5/4 = 1¼ = 125% ✓
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>WHEN TOP &gt; BOTTOM (5/4)</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>It Simply Exceeds 1 Full Bar!</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>WHY 125% OF 640 = (5/4)×640</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>640 + 160 (Quarter) = 800 ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * D. PercentPipeFlowDiagram (S04) — Divide-First Fractions, Swap & Dot-Shift
 * -------------------------------------------------------------------------- */
export const PercentPipeFlowDiagram: React.FC<{
  mode: "divfirst1" | "over100" | "swap_lego";
  solved: boolean;
}> = ({ mode, solved }) => {
  if (mode === "divfirst1") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              DIVIDE-FIRST FRACTION PIPELINE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>45% of 360 + 25% of 880</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="18" width="248" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="144" y="45" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">45% = 9/20</text>
            <text x="144" y="70" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">(9/20) × 360</text>

            <rect x="292" y="18" width="248" height="62" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="416" y="45" textAnchor="middle" fill={C.sky} fontSize="14" fontWeight="900">25% = 1/4</text>
            <text x="416" y="70" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">(1/4) × 880</text>

            <rect x="20" y="102" width="248" height="58" rx="13" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
            <text x="144" y="138" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">360÷20=18 × 9 = 162</text>

            <rect x="292" y="102" width="248" height="58" rx="13" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
            <text x="416" y="138" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">880 ÷ 4 = 220</text>

            {solved && (
              <g>
                <rect x="85" y="186" width="390" height="60" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="280" y="225" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">162 + 220 = 382 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>DIVIDE BY DENOMINATOR FIRST</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>360 ÷ 20 = 18 (Tiny!)  |  880 ÷ 4 = 220</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>FINAL SUM</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>162 + 220 = 382 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "over100") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              OVER-100% &amp; EIGHTHS FAMILY PIPELINE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>125% of 640 − 87.5% of 480</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="18" width="248" height="62" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="144" y="45" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">125% = 5/4 (100%+25%)</text>
            <text x="144" y="70" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">(5/4) × 640</text>

            <rect x="292" y="18" width="248" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="416" y="45" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">87.5% = 7/8 (1 − 1/8)</text>
            <text x="416" y="70" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">(7/8) × 480</text>

            <rect x="20" y="102" width="248" height="58" rx="13" fill={C.tealSoft} stroke={C.teal} strokeWidth="2" />
            <text x="144" y="138" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">640÷4=160 × 5 = 800</text>

            <rect x="292" y="102" width="248" height="58" rx="13" fill={C.coralSoft} stroke={C.coral} strokeWidth="2" />
            <text x="416" y="138" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">480÷8=60 × 7 = 420</text>

            {solved && (
              <g>
                <rect x="85" y="186" width="390" height="60" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="280" y="225" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">800 − 420 = 380 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>KEY EIGHTHS &amp; OVER-100% RECALL</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>125% = 5/4  •  87.5% = 7/8</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>EXACT RESULT</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>800 − 420 = 380 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // swap_lego
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            90° SWAP + DOT-SHIFT LEGO BRICKS
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>36% of 250 + 18% of 350</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="16" width="520" height="64" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="280" y="41" textAnchor="middle" fill={C.purple} fontSize="13.5" fontWeight="900">90° SWAP TRICK: 36% OF 250 = 250% OF 36</text>
          <text x="280" y="67" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900">250% of 36 = 36 + 36 + 18 = 90 ✓</text>

          <rect x="20" y="96" width="520" height="62" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="280" y="122" textAnchor="middle" fill={C.sky} fontSize="14" fontWeight="900">DOT-SHIFT BRICKS: 10% = 1 LEFT (35) • 1% = 2 LEFT (3.5)</text>
          <text x="280" y="148" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900">18% of 350 = 20%(70) − 2%(7) = 63</text>

          {solved && (
            <g>
              <rect x="85" y="186" width="390" height="60" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="225" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">90 + 63 = 153 ✓</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>SWAP WHENEVER % IS AWKWARD</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>250% = 100% + 100% + 50%</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>COMBINED EXAM TOTAL</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>90 + 63 = 153 ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * E. AlgebraCutawayDiagram (S05) — L-Shape Diff, 2ab Square Proof & Quotient
 * -------------------------------------------------------------------------- */
export const AlgebraCutawayDiagram: React.FC<{
  mode: "diff_sq" | "sum_sq" | "quotient";
  solved: boolean;
}> = ({ mode, solved }) => {
  if (mode === "diff_sq") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              SQUARE CUTAWAY PROOF • a² − b²
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>87² − 13² = 7,400 ✓</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            {/* Big Square a*a with dashed cutout b*b */}
            <rect x="28" y="24" width="160" height="160" rx="10" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <rect x="116" y="24" width="72" height="72" rx="8" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" strokeDasharray="5 4" />
            <text x="152" y="66" textAnchor="middle" fill={C.coral} fontSize="18" fontWeight="900">−b²</text>
            <text x="72" y="138" textAnchor="middle" fill={C.teal} fontSize="22" fontWeight="900">a²−b²</text>

            {/* Arrow -> Folded Rectangle (a-b)(a+b) */}
            <text x="220" y="114" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">⇒</text>
            <rect x="252" y="54" width="286" height="96" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="395" y="108" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="900">(a − b) × (a + b)</text>

            {solved && (
              <g>
                <rect x="40" y="198" width="480" height="52" rx="13" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
                <text x="280" y="232" textAnchor="middle" fill="#065F46" fontSize="22" fontWeight="900">(87 − 13)(87 + 13) = 74 × 100 = 7,400 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 11 }}>
          <div style={{ padding: "12px 16px", borderRadius: 15, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>ZERO BIG MULTIPLICATION</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>64² − 36² = 28 × 100 = 2,800 ✓</div>
          </div>
          <div style={{ padding: "12px 16px", borderRadius: 15, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>NEIGHBOUR SQUARES BONUS (DIFF = 1)</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>18² − 17² = 18 + 17 = 35 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "sum_sq") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              AREA PROOF • WHY (a+b)² NEEDS +2ab
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>(a + b)² = a² + 2ab + b²</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            {/* 4-Piece Square Diagram */}
            <rect x="30" y="18" width="144" height="144" rx="10" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="102" y="98" textAnchor="middle" fill={C.teal} fontSize="28" fontWeight="900">a²</text>

            <rect x="180" y="18" width="84" height="144" rx="10" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="222" y="98" textAnchor="middle" fill={C.gold} fontSize="22" fontWeight="900">ab</text>

            <rect x="30" y="168" width="144" height="78" rx="10" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="102" y="214" textAnchor="middle" fill={C.gold} fontSize="22" fontWeight="900">ab</text>

            <rect x="180" y="168" width="84" height="78" rx="10" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="222" y="214" textAnchor="middle" fill={C.sky} fontSize="24" fontWeight="900">b²</text>

            {/* Right Examples inside canvas */}
            <rect x="290" y="24" width="250" height="96" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="415" y="54" textAnchor="middle" fill={C.emerald} fontSize="14" fontWeight="900">COLLAPSE (+2ab)</text>
            <text x="415" y="84" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">2.5²+3.5²+2(2.5)(3.5)</text>
            <text x="415" y="108" textAnchor="middle" fill="#065F46" fontSize="20" fontWeight="900">= (6)² = 36 ✓</text>

            {solved && (
              <g>
                <rect x="290" y="140" width="250" height="96" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
                <text x="415" y="170" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">COLLAPSE (−2ab)</text>
                <text x="415" y="198" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">13²+17²−2(13)(17)</text>
                <text x="415" y="224" textAnchor="middle" fill={C.purple} fontSize="20" fontWeight="900">= (17−13)² = 16 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>TWO GOLD RECTS MEAN 2ab IS MANDATORY</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>(a+b)² ALWAYS has a² + b² + 2ab!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>BOTH PATTERNS COLLAPSE FAST</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>6² = 36 ✓   |   4² = 16 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // quotient
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.emerald}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.emerald, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            1-SECOND IBPS QUOTIENT SHORTCUTS
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>Instant Pattern Cancel!</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="24" y="20" width="512" height="96" rx="16" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="280" y="48" textAnchor="middle" fill={C.teal} fontSize="14.5" fontWeight="900">PATTERN 1 • PLUS FORM ALWAYS EQUALS 2</text>
          <text x="280" y="84" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">[(a+b)² + (a−b)²] ÷ (a² + b²) = 2 ✓</text>

          <rect x="24" y="138" width="512" height="96" rx="16" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="280" y="166" textAnchor="middle" fill={C.gold} fontSize="14.5" fontWeight="900">PATTERN 2 • MINUS FORM ALWAYS EQUALS 4</text>
          <text x="280" y="202" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">[(a+b)² − (a−b)²] ÷ (a × b) = 4 ✓</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>LIVE PROOF • NO SQUARES NEEDED!</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 4 }}>[(75+25)² + (75−25)²] ÷ (75²+25²) = 2 ✓</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>WHY IT WORKS</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>+2ab and −2ab cancel cleanly inside!</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * F. DecimalSeeSawDiagram (S06) — Alignment, Amplify, Counter & See-Saw
 * -------------------------------------------------------------------------- */
export const DecimalSeeSawDiagram: React.FC<{
  mode: "intro" | "amplify" | "align" | "mul" | "div1" | "div2" | "seesaw";
}> = ({ mode }) => {
  if (mode === "intro" || mode === "amplify") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.sky}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.sky, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              {mode === "intro" ? "DECIMAL = BOTTOM ZEROS COUNTER" : "DIVIDING BY <1 AMPLIFIES!"}
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
              {mode === "intro" ? "0.3 = 3/10  •  0.03 = 3/100" : "10 ÷ 0.5 = 20 ✓"}
            </span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="24" y="22" width="244" height="92" rx="15" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="146" y="54" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">1 PLACE AFTER DOT = ÷10</text>
            <text x="146" y="92" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">0.3 = 3 / 10</text>

            <rect x="292" y="22" width="244" height="92" rx="15" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
            <text x="414" y="54" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">2 PLACES AFTER DOT = ÷100</text>
            <text x="414" y="92" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">0.03 = 3 / 100</text>

            <rect x="24" y="142" width="512" height="96" rx="16" fill={mode === "amplify" ? C.emeraldSoft : "#F8FAFC"} stroke={mode === "amplify" ? C.emerald : C.border} strokeWidth="2.5" />
            <text x="280" y="176" textAnchor="middle" fill={C.emerald} fontSize="15" fontWeight="900">HOW MANY 0.5 HALVES FIT IN 10?</text>
            <text x="280" y="216" textAnchor="middle" fill={C.ink} fontSize="25" fontWeight="900">10 ÷ 0.5 = 100 ÷ 5 = 20 (BIGGER ✓)</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>COUNT PLACES = COUNT ZEROS BELOW</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Decimal never lies if you count places!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: mode === "amplify" ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${mode === "amplify" ? C.emerald : C.border}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>AMPLIFY INSIGHT</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Dividing by &lt; 1 makes answer BIGGER!</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "align" || mode === "mul") {
    const isAlign = mode === "align";
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              {isAlign ? "RULE 0 • STACK DOTS VERTICALLY!" : "RULE 1 • ADD TOTAL DECIMAL PLACES"}
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
              {isAlign ? "12.4 + 3.08 − 1.9 = 13.58 ✓" : "1.2 × 0.03 = 0.036 ✓"}
            </span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            {isAlign ? (
              <g>
                <rect x="64" y="16" width="432" height="156" rx="16" fill="#F8FAFC" stroke={C.teal} strokeWidth="2.5" />
                <text x="280" y="54" textAnchor="middle" fill={C.ink} fontSize="25" fontWeight="900">  12 . 40</text>
                <text x="280" y="96" textAnchor="middle" fill={C.teal} fontSize="25" fontWeight="900">+  3 . 08</text>
                <text x="280" y="138" textAnchor="middle" fill={C.coral} fontSize="25" fontWeight="900">−  1 . 90</text>
                <line x1="259" y1="26" x2="259" y2="156" stroke={C.gold} strokeWidth="2.5" strokeDasharray="5 4" />
                <rect x="95" y="190" width="370" height="58" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="280" y="228" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">= 13.58 ✓ (Dots Lined Up!)</text>
              </g>
            ) : (
              <g>
                <rect x="24" y="20" width="234" height="72" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
                <text x="141" y="50" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">FACTOR 1 (1 PLACE)</text>
                <text x="141" y="79" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">1.2 → 12</text>

                <text x="280" y="64" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">×</text>

                <rect x="302" y="20" width="234" height="72" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
                <text x="419" y="50" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">FACTOR 2 (2 PLACES)</text>
                <text x="419" y="79" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">0.03 → 3</text>

                <rect x="65" y="116" width="430" height="52" rx="12" fill={C.goldSoft} stroke={C.gold} strokeWidth="2" />
                <text x="280" y="149" textAnchor="middle" fill={C.ink} fontSize="21" fontWeight="900">12 × 3 = 36   |   Places = 1 + 2 = 3</text>

                <rect x="95" y="188" width="370" height="58" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="280" y="226" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">Shift 3 Left ⇒ 0.036 ✓</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>{isAlign ? "PAD TRAILING ZEROS" : "IGNORE DOTS FIRST"}</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>
              {isAlign ? "12.4 → 12.40  &  1.9 → 1.90" : "Multiply whole integers: 12 × 3 = 36"}
            </div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>EXACT PRECISION</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>
              {isAlign ? "13.58 ✓ (Never misalign!)" : "3 total places ⇒ 0.036 ✓"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // div1, div2, seesaw
  const isSeesaw = mode === "seesaw";
  const isDiv2 = mode === "div2";
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            {isSeesaw ? "DECIMAL SEE-SAW • BALANCE TOP VS BOTTOM" : "SLIDE-BOTH-RIGHT TUNNEL"}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>
            {isSeesaw ? "(3.6×4.5×0.2)÷(0.09×6) = 6 ✓" : isDiv2 ? "1.44 ÷ 0.012 = 120 ✓" : "7.5 ÷ 0.25 = 30 ✓"}
          </span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {isSeesaw ? (
            <g>
              <rect x="24" y="18" width="512" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
              <text x="280" y="45" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">TOP: 3.6(1) + 4.5(1) + 0.2(1) = 3 DECIMAL PLACES</text>
              <text x="280" y="69" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">Top Whole = 36 × 45 × 2</text>

              <rect x="24" y="98" width="512" height="62" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
              <text x="280" y="125" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">BOTTOM: 0.09(2) + 6(0) = 2 PLACES ⇒ ADD ×10 COUNTERWEIGHT!</text>
              <text x="280" y="149" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">Bottom Balanced = 9 × 6 × 10</text>

              <rect x="24" y="184" width="512" height="62" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="222" textAnchor="middle" fill={C.emerald} fontSize="20" fontWeight="900">Cancel: (36÷9)×(90÷60) = 4 × 1.5 = 6 ✓</text>
            </g>
          ) : (
            <g>
              <rect x="30" y="22" width="500" height="64" rx="14" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
              <text x="280" y="63" textAnchor="middle" fill={C.ink} fontSize="24" fontWeight="900">
                {isDiv2 ? "Raw: 1.44 ÷ 0.012 (3 Places Below!)" : "Raw: 7.5 ÷ 0.25 (2 Places Below!)"}
              </text>

              <rect x="130" y="104" width="300" height="36" rx="10" fill={C.purple} />
              <text x="280" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
                {isDiv2 ? "SLIDE BOTH 3 STEPS RIGHT (×1,000)" : "SLIDE BOTH 2 STEPS RIGHT (×100)"}
              </text>

              <rect x="65" y="164" width="430" height="74" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="210" textAnchor="middle" fill={C.emerald} fontSize="26" fontWeight="900">
                {isDiv2 ? "1,440 ÷ 12 = 120 ✓" : "750 ÷ 25 = 30 ✓"}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>CLEAN WHOLE-NUMBER RULE</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            {isSeesaw ? "Top(3) − Bottom(2) = ×10 on Bottom!" : "Eliminate denominator dot completely!"}
          </div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>FINAL ANSWER</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>
            {isSeesaw ? "= 6 ✓ (Zero dot error!)" : isDiv2 ? "1,440 ÷ 12 = 120 ✓" : "750 ÷ 25 = 30 ✓"}
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * G. ExponentBlocksDiagram (S07) — All 5 Exponent Laws + Base-2 Unifier
 * -------------------------------------------------------------------------- */
export const ExponentBlocksDiagram: React.FC<{
  mode: "intro" | "law1" | "law2" | "law3" | "law4" | "neg" | "unifier";
}> = ({ mode }) => {
  const cfg = {
    intro: { tag: "BASE & POWER MEANING", eq: "2³ = 2 × 2 × 2 = 8 ✓", b1: "BASE = 2 (What repeats)", b2: "POWER = 3 (How many × times)", res: "NOT 2+2+2 (=6)! Always 2×2×2 = 8 ✓", note: "Repeat multiplication builds every power rule!" },
    law1: { tag: "LAW 1 • GLUE POWERS", eq: "2³ × 2⁴ = 2⁷ = 128 ✓", b1: "2³ = (2×2×2)  [3 twos]", b2: "2⁴ = (2×2×2×2)  [4 twos]", res: "Glue = 3 + 4 = 2⁷ = 128 ✓", note: "aᵐ × aⁿ = a^(m+n) when base matches!" },
    law2: { tag: "LAW 2 • CUT POWERS", eq: "(2⁵ × 2³) ÷ 2⁶ = 4 ✓", b1: "Top Total = 2^(5+3) = 2⁸", b2: "Cancel Bottom = 2⁶", res: "Cut 6 twos ⇒ 2^(8−6) = 2² = 4 ✓", note: "aᵐ ÷ aⁿ = a^(m−n) subtract powers!" },
    law3: { tag: "LAW 3 • POWER STACK", eq: "(3²)³ = 3⁶ = 729 ✓", b1: "(3²) × (3²) × (3²)", b2: "3 stacks of 2 threes", res: "Multiply Powers: 2×3 ⇒ 3⁶ = 729 ✓", note: "NEVER add (3²⁺³) on bracket power!" },
    law4: { tag: "LAW 4 • ZERO POWER", eq: "5⁰ = 1 ✓ (NOT 0!)", b1: "5³ ÷ 5³ = 125 ÷ 125 = 1", b2: "Law 2 gives: 5^(3−3) = 5⁰", res: "Anything⁰ = 1 ✓ (a ≠ 0)", note: "Proof why every base to power 0 equals 1!" },
    neg: { tag: "LAW 5 • NEGATIVE FLIP", eq: "2⁻³ = 1/8  •  (2/3)⁻² = 9/4 ✓", b1: "2⁻³ = Upside-Down 1 / 2³", b2: "(2/3)⁻² flips ⇒ (3/2)²", res: "2⁻³ = 1/8 ✓  |  (3/2)² = 9/4 ✓", note: "Negative power = Reciprocal Flip, NOT minus sign!" },
    unifier: { tag: "EXAM TRICK • COMMON BASE", eq: "4³ × 8² = 2¹² ✓", b1: "4³ = (2²)³ = 2^(2×3) = 2⁶", b2: "8² = (2³)² = 2^(3×2) = 2⁶", res: "Glue Same Base: 2⁶ × 2⁶ = 2¹² ✓", note: "Convert 4, 8, 16, 32 down to Base 2!" },
  }[mode];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            {cfg.tag}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>{cfg.eq}</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="24" y="20" width="512" height="58" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="280" y="57" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">{cfg.b1}</text>

          <rect x="24" y="96" width="512" height="58" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="280" y="133" textAnchor="middle" fill={C.purple} fontSize="22" fontWeight="900">{cfg.b2}</text>

          <rect x="44" y="178" width="472" height="66" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="280" y="220" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="900">{cfg.res}</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>VISUAL RULE</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>{cfg.note}</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>LOCK THIS RESULT</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{cfg.eq}</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * H. MissingBalanceScaleDiagram (S08 & S21) — Bridge Flips & Reverse %
 * -------------------------------------------------------------------------- */
export const MissingBalanceScaleDiagram: React.FC<{
  mode: "intro" | "tr1a" | "tr1b" | "tr2" | "tr3" | "pct1" | "pct_flip" | "combos";
}> = ({ mode }) => {
  const cfg = {
    intro: { tag: "BALANCE SCALE BRIDGE • CROSS '=' FLIPS SIGN", eq: "+⟷−   ×⟷÷   √⟷²", r1: "LEFT PAN  =  RIGHT PAN (Equal Weight!)", r2: "1. Simplify both sides  ⇒  2. Cross '=' Bridge (Flip Sign!)", r3: "Bridge Rules:  + ⟷ −   |   × ⟷ ÷   |   √ ⟷ ² ✓", card: "Keep the '=' scale balanced!" },
    tr1a: { tag: "TRACE 1 • ADDITION BRIDGE", eq: "45% of 360 + ? = 25% of 880", r1: "Simplify Both:  162  +  ?  =  220", r2: "Cross '=' Bridge:  +162  ⇒  −162", r3: "? = 220 − 162 = 58 ✓", card: "Cross +162 to other pan as −162!" },
    tr1b: { tag: "TRACE 2 • DIVISION BRIDGE", eq: "? ÷ 12 = 48 + 24", r1: "Simplify Right:  ? ÷ 12 = 72", r2: "Cross '=' Bridge:  ÷12  ⇒  ×12", r3: "? = 72 × 12 = 864 ✓", card: "Cross ÷12 to other pan as ×12!" },
    tr2: { tag: "TRACE 3 • SQUARE ROOT BRIDGE", eq: "√? × 12 = 144", r1: "Move ×12 first ⇒ √? = 144 ÷ 12 = 12", r2: "Cross '=' to remove √ ⇒ SQUARE BOTH SIDES!", r3: "? = 12² = 144 ✓", card: "Always unwrap ×/÷ before crossing √!" },
    tr3: { tag: "TRACE 4 • POWER BRIDGE", eq: "2^? × 4³ = 2¹¹", r1: "Match Base 2:  4³ = (2²)³ = 2⁶", r2: "So  2^(? + 6) = 2¹¹  ⇒  ? + 6 = 11", r3: "? = 11 − 6 = 5 ✓", card: "Match bases first, then equate exponents!" },
    pct1: { tag: "MAINS • GOLDEN 1% FUNNEL", eq: "35% of ? = 1,260 ÷ 18 (= 70)", r1: "35% of ? = 70  ⇒  Find 1%:  70 ÷ 35 = 2", r2: "Now Full Number (100%) = 1% × 100", r3: "? = 2 × 100 = 200 ✓ (or 70 ÷ 0.35)", card: "If 35% = 70, 1% = 2 ⇒ 100% = 200!" },
    pct_flip: { tag: "MAINS • FRACTION FLIP BRIDGE", eq: "12.5% of ? = 3/8 of 640", r1: "Right Side: (3/8) × 640 = 3 × 80 = 240", r2: "Left Side: 12.5% = 1/8  ⇒  (1/8) × ? = 240", r3: "Flip ÷8 across '=' ⇒ ? = 240 × 8 = 1,920 ✓", card: "Fraction flip beats decimal division!" },
    combos: { tag: "MAINS • 3 EXAM TRACES SOLVED", eq: "Multi-Term, Decimal & Power '?'", r1: "1) 300 + ? = 540  ⇒  ? = 240 ✓", r2: "2) (72÷0.4)×? = 900  ⇒  180×? = 900  ⇒  ? = 5 ✓", r3: "3) 2^? × (2³)² = 2¹³  ⇒  ? = 13 − 6 = 7 ✓", card: "Simplify room first, then cross '='!" },
  }[mode];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            {cfg.tag}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink }}>{cfg.eq}</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="18" width="520" height="56" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="280" y="54" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.r1}</text>

          <rect x="20" y="94" width="520" height="58" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="280" y="131" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.r2}</text>

          <rect x="28" y="176" width="504" height="66" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="280" y="218" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="900">{cfg.r3}</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>KEY VISUAL INSIGHT</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>{cfg.card}</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>FINAL ANSWER</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{cfg.r3}</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * I. ApproxMagnetDiagram (S11 & S12) — Friendly Snaps & Linear Gap Zoom
 * -------------------------------------------------------------------------- */
export const ApproxMagnetDiagram: React.FC<{
  mode: "magnets" | "gap_why" | "gap_trace";
  solved: boolean;
}> = ({ mode, solved }) => {
  if (mode === "magnets") {
    const pairs = [
      { raw: "24.98", snap: "25", col: C.teal },
      { raw: "15.1", snap: "15", col: C.sky },
      { raw: "799.7", snap: "800", col: C.purple },
      { raw: "24.98%", snap: "1 / 4", col: C.gold },
      { raw: "16.62%", snap: "1 / 6", col: C.emerald },
      { raw: "14.31%", snap: "1 / 7", col: C.teal },
    ];
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              FRIENDLY MAGNETS • UGLY DECIMALS → CLEAN ANCHORS
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
              {solved ? "120 + 50 = 170 ✓" : "Snap First → Solve Fast"}
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 }}>
            {pairs.map((p) => (
              <div key={p.raw} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderRadius: 14, background: "#F8FAFC", border: `2px solid ${p.col}` }}>
                <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.coral }}>{p.raw}</span>
                <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.muted }}>→</span>
                <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.emerald }}>{p.snap} ✓</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>WORKED EXAMPLE • 16.62% of 719.8 + 14.31% of 349.6</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>(1/6 × 720) + (1/7 × 350)</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>MAGNET ANSWER VS EXACT (169.7)</div>
            <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>120 + 50 = 170 ✓ (Only +0.3 gap!)</div>
          </div>
        </div>
      </div>
    );
  }

  // gap_why / gap_trace
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            LINEAR GAP ZOOM • √(N² − g) ≈ N − g ÷ (2N)
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
            {solved ? "√7,990 ≈ 89.4 ✓" : "Why Divide by 2N?"}
          </span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <line x1="44" y1="92" x2="516" y2="92" stroke={C.border} strokeWidth="6" strokeLinecap="round" />

          <circle cx="88" cy="92" r="10" fill={C.teal} />
          <text x="88" y="64" textAnchor="middle" fill={C.teal} fontSize="18" fontWeight="900">89² = 7,921</text>

          <circle cx="322" cy="92" r="11" fill={C.gold} />
          <text x="322" y="132" textAnchor="middle" fill={C.gold} fontSize="20" fontWeight="900">7,990 (?)</text>

          <circle cx="472" cy="92" r="10" fill={C.purple} />
          <text x="472" y="64" textAnchor="middle" fill={C.purple} fontSize="18" fontWeight="900">90² = 8,100</text>

          {/* Gap Highlight Bracket 7,990 <-> 8,100 */}
          <path d="M 322 40 L 472 40" stroke={C.coral} strokeWidth="4" strokeDasharray="6 4" />
          <rect x="330" y="10" width="136" height="30" rx="8" fill={C.coral} />
          <text x="398" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">Gap = 110</text>

          <rect x="30" y="166" width="500" height="78" rx="15" fill={solved ? C.emeraldSoft : C.purpleSoft} stroke={solved ? C.emerald : C.purple} strokeWidth="2.5" />
          <text x="280" y="198" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">
            Step: Gap ÷ (2×90) = 110 ÷ 180 ≈ 0.6
          </text>
          <text x="280" y="230" textAnchor="middle" fill={C.emerald} fontSize="23" fontWeight="900">
            {solved ? "90 − 0.6 = 89.4 ✓  (Exact 89.387)" : "Step width between N² and (N+1)² ≈ 2N"}
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>3-STEP NON-PERFECT ROOT FORMULA</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 4 }}>Anchor 90²(8,100) − Gap(110) ÷ 180</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>QUICK BRACKET EXAMPLES</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: "#065F46", marginTop: 4 }}>√2,410 ≈ 49  •  ∛3,370 ≈ 15  •  √7,990 ≈ 89.4 ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * J. ErrorGaugeSeeSawDiagram (S13 & S14) — Error Meter + Option Radar
 * -------------------------------------------------------------------------- */
export const ErrorGaugeSeeSawDiagram: React.FC<{
  mode: "error_meter" | "seesaw" | "option_radar" | "last_digit";
}> = ({ mode }) => {
  if (mode === "error_meter" || mode === "seesaw") {
    const isSee = mode === "seesaw";
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${isSee ? C.emerald : C.coral}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: isSee ? C.emerald : C.coral, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              {isSee ? "PRO BALANCE • UP (+0.2) VS DOWN (−0.2)" : "SPEEDOMETER • WHY SQUARING ERRORS EXPLODE"}
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
              {isSee ? "19.8 × 20.2 ≈ 400 ✓" : "4.6² (True = 21.16)"}
            </span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            {!isSee ? (
              <g>
                <rect x="20" y="20" width="250" height="222" rx="16" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
                <text x="145" y="48" textAnchor="middle" fill={C.coral} fontSize="15" fontWeight="900">DANGER ROUGH (5²)</text>
                <text x="145" y="106" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">5 × 5 = 25</text>
                <rect x="55" y="138" width="180" height="44" rx="10" fill={C.coral} />
                <text x="145" y="167" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">+18.1% ERROR ❌</text>
                <text x="145" y="220" textAnchor="middle" fill="#9F1239" fontSize="16" fontWeight="900">+3.84 Off Target!</text>

                <rect x="290" y="20" width="250" height="222" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="415" y="48" textAnchor="middle" fill={C.emerald} fontSize="15" fontWeight="900">SAFE HALF-STEP (4.5²)</text>
                <text x="415" y="106" textAnchor="middle" fill={C.ink} fontSize="32" fontWeight="900">4.5² = 20.25</text>
                <rect x="325" y="138" width="180" height="44" rx="10" fill={C.emerald} />
                <text x="415" y="167" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">−4.3% SAFE ✓</text>
                <text x="415" y="220" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="900">Also 18.6² → 18.5² ✓</text>
              </g>
            ) : (
              <g>
                <rect x="26" y="22" width="224" height="82" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
                <text x="138" y="52" textAnchor="middle" fill={C.teal} fontSize="15" fontWeight="900">ROUND UP (+0.2)</text>
                <text x="138" y="86" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">19.8 → 20</text>

                <text x="280" y="74" textAnchor="middle" fill={C.ink} fontSize="28" fontWeight="900">×</text>

                <rect x="310" y="22" width="224" height="82" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
                <text x="422" y="52" textAnchor="middle" fill={C.gold} fontSize="15" fontWeight="900">ROUND DOWN (−0.2)</text>
                <text x="422" y="86" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">20.2 → 20</text>

                <rect x="130" y="124" width="300" height="36" rx="10" fill={C.purple} />
                <text x="280" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">+0.2 &amp; −0.2 ERRORS CANCEL!</text>

                <rect x="55" y="182" width="450" height="62" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
                <text x="280" y="222" textAnchor="middle" fill={C.emerald} fontSize="24" fontWeight="900">20 × 20 = 400 ✓  (Exact 399.96!)</text>
              </g>
            )}
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>ADDITION VS MULTIPLICATION ERROR</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Add stays small (+0.3); Multiply grows!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>{isSee ? "0.01% ULTRA ACCURACY" : "HALF-STEP PROTECTION"}</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>
              {isSee ? "Balance one UP & one DOWN factor ✓" : "Stay within 0.5 for squares & products ✓"}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // option_radar / last_digit
  const isLd = mode === "last_digit";
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            {isLd ? "EXACT LAST-DIGIT OPTION FILTER" : "OPTION RADAR • SCAN GAP BEFORE ROUNDING"}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>
            {isLd ? "37 × 43 = 1,591 ✓" : "Wide (10+) vs Tight (1–2)"}
          </span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {!isLd ? (
            <g>
              <rect x="20" y="20" width="250" height="222" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
              <text x="145" y="48" textAnchor="middle" fill={C.emerald} fontSize="15" fontWeight="900">WIDE OPTIONS (GAP ≥ 10)</text>
              <text x="145" y="102" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">365, 375, 385, 395</text>
              <rect x="44" y="142" width="202" height="58" rx="12" fill="#FFFFFF" stroke={C.emerald} strokeWidth="2" />
              <text x="145" y="177" textAnchor="middle" fill={C.emerald} fontSize="18" fontWeight="900">Rough Round OK ✓</text>

              <rect x="290" y="20" width="250" height="222" rx="16" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
              <text x="415" y="48" textAnchor="middle" fill={C.coral} fontSize="15" fontWeight="900">TIGHT OPTIONS (GAP 1–2)</text>
              <text x="415" y="102" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">387, 388, 389, 391</text>
              <rect x="314" y="142" width="202" height="58" rx="12" fill="#FFFFFF" stroke={C.coral} strokeWidth="2" />
              <text x="415" y="177" textAnchor="middle" fill={C.coral} fontSize="18" fontWeight="900">Need 0.5 Balance!</text>
            </g>
          ) : (
            <g>
              <rect x="34" y="18" width="492" height="72" rx="14" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
              <text x="280" y="48" textAnchor="middle" fill={C.purple} fontSize="14.5" fontWeight="900">MULTIPLY ONLY LAST DIGITS (7 × 3)</text>
              <text x="280" y="78" textAnchor="middle" fill={C.ink} fontSize="25" fontWeight="900">3[7] × 4[3] ⇒ 7 × 3 = 2[1] (Ends in 1!)</text>

              <rect x="24" y="114" width="120" height="56" rx="12" fill="#F8FAFC" stroke={C.border} strokeWidth="2" />
              <text x="84" y="149" textAnchor="middle" fill={C.muted} fontSize="20" fontWeight="900">1,590</text>

              <rect x="154" y="114" width="124" height="56" rx="12" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="216" y="149" textAnchor="middle" fill={C.emerald} fontSize="20" fontWeight="900">1,591 ✓</text>

              <rect x="288" y="114" width="120" height="56" rx="12" fill="#F8FAFC" stroke={C.border} strokeWidth="2" />
              <text x="348" y="149" textAnchor="middle" fill={C.muted} fontSize="20" fontWeight="900">1,622</text>

              <rect x="418" y="114" width="120" height="56" rx="12" fill="#F8FAFC" stroke={C.border} strokeWidth="2" />
              <text x="478" y="149" textAnchor="middle" fill={C.muted} fontSize="20" fontWeight="900">1,563</text>

              <rect x="44" y="192" width="472" height="52" rx="13" fill={C.coralSoft} stroke={C.coral} strokeWidth="2" />
              <text x="280" y="225" textAnchor="middle" fill="#9F1239" fontSize="19" fontWeight="900">RULE: Exact Simplification ONLY — NEVER Approx!</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>{isLd ? "2-SECOND OPTION ELIMINATOR" : "ALWAYS LOOK AT OPTIONS FIRST"}</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            {isLd ? "One matching ending = instant tick!" : "Option spread sets your rounding effort!"}
          </div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.coralSoft, border: `2px solid ${C.coral}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>ZERO NEGATIVE MARKING DISCIPLINE</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#9F1239", marginTop: 4 }}>
            {isLd ? "Never use Last-Digit in Approx (~)!" : "Skip rough rounding when gap < 3!"}
          </div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * K. Mains Visual Suite: FractionalPowerPipelineDiagram (S17), Surds (S18),
 *    MainsBrickFenceDiagram (S19), NestedRootsMixedSplitDiagram (S20)
 * -------------------------------------------------------------------------- */
export const FractionalPowerPipelineDiagram: React.FC<{
  mode: "why" | "ex1" | "neg" | "flip" | "mains";
}> = ({ mode }) => {
  const cfg = {
    why: { tag: "ROOT-FIRST PIPELINE • a^(m/n) = (ⁿ√a)ᵐ", eq: "27^(2/3) = 9 ✓", r1: "BAD TRACK ❌: 27² = 729 → Find ∛729? (Slow!)", r2: "ROOT FIRST ✓: Step 1 Bottom Root ⇒ ∛27 = 3", r3: "Step 2 Top Power ⇒ 3² = 9 ✓ (1 Second!)", note: "Always SHRINK with bottom root n BEFORE raising power m!" },
    ex1: { tag: "EXAM TRACE 1 • DUAL FRACTIONAL POWERS", eq: "27^(2/3) + 16^(3/4) = 17 ✓", r1: "27^(2/3): Bottom ∛27 = 3  ⇒  3² = 9", r2: "16^(3/4): Bottom ⁴√16 = 2  ⇒  2³ = 8", r3: "9 + 8 = 17 ✓", note: "Remember 2⁴=16, 3⁴=81, 2⁵=32, 2⁶=64!" },
    neg: { tag: "NEGATIVE FRACTIONAL POWER • FLIP AT END", eq: "32^(−2/5) = 1/4 ✓", r1: "Step 1 Root (n=5): ⁵√32 = 2  (2⁵ = 32)", r2: "Step 2 Power (m=2): 2² = 4", r3: "Step 3 Minus Flip (1/):  1 / 4 ✓", note: "Solve positive value first, then put under 1/!" },
    flip: { tag: "FRACTION NEGATIVE & EXPONENT GLUE", eq: "(1/2)⁻³ = 8  •  (8/27)^(−2/3) = 9/4 ✓", r1: "(1/2)⁻³ Flip Base ⇒ 2³ = 8 ✓", r2: "(8/27)^(−2/3) ⇒ (27/8)^(2/3) ⇒ (3/2)² = 9/4 ✓", r3: "5⁻² × 5⁴ = 5^(4−2) = 5² = 25 ✓", note: "Negative power on fraction simply swaps top & bottom!" },
    mains: { tag: "MAINS COMBO • CUBE + SIXTH ROOT", eq: "125^(2/3) + 64^(5/6) = 57 ✓", r1: "125^(2/3): ∛125 = 5  ⇒  5² = 25", r2: "64^(5/6): ⁶√64 = 2 (2⁶=64) ⇒  2⁵ = 32", r3: "25 + 32 = 57 ✓", note: "Two small steps finish heavy Mains powers fast!" },
  }[mode];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            {cfg.tag}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>{cfg.eq}</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="18" width="520" height="58" rx="14" fill={mode === "why" ? C.coralSoft : C.skySoft} stroke={mode === "why" ? C.coral : C.sky} strokeWidth="2.5" />
          <text x="280" y="55" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.r1}</text>

          <rect x="20" y="96" width="520" height="58" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="280" y="133" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.r2}</text>

          <rect x="34" y="178" width="492" height="66" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="280" y="220" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="900">{cfg.r3}</text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>GOLDEN ORDER</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>{cfg.note}</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>FINAL VALUE</div>
          <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{cfg.eq}</div>
        </div>
      </div>
    </div>
  );
};

export const SurdsConjugateMirrorDiagram: React.FC<{
  mode: "intro" | "tools" | "split" | "conj" | "rat";
  solved: boolean;
}> = ({ mode, solved }) => {
  const cfg = {
    intro: { tag: "WHAT IS A SURD? WHOLE ROOT VS UNFINISHED ROOT", eq: "√9 = 3 (Whole)  |  √12 (Surd)", r1: "Clean Whole Numbers: √9=3, √25=5  ⇒ NOT Surds!", r2: "Unfinished Roots: √2, √3, √5, √12  ⇒ SURDS!", r3: "Keep exact roots cleanly — never approximate early!", note: "4 simple tools tame every surd in Mains!" },
    tools: { tag: "TOOLS 1 & 2 • LOCK-KEY & SINGLE-ROOF MERGER", eq: "(√7)²=7  •  √12×√3=6  •  √72÷√2=6", r1: "Lock & Key: (√7)² = 7 ✓  (Square kills √!)", r2: "Merger ×: √12 × √3 = √(12×3) = √36 = 6 ✓", r3: "Merger ÷: √72 ÷ √2 = √(72÷2) = √36 = 6 ✓", note: "Multiply/divide inside ONE roof whenever roots are stuck!" },
    split: { tag: "TOOL 3 • SPLIT INSIDE ROOT FOR ADDITION", eq: "√50 + √18 = 8√2 ✓", r1: "Factor out Perfect Square: √50 = √(25×2) = 5√2", r2: "Same Partner: √18 = √(9×2) = 3√2", r3: "Combine Same Tail: 5√2 + 3√2 = 8√2 ✓", note: "Break out 25, 16, 9, 4 outside the root sign!" },
    conj: { tag: "TOOL 4 • CONJUGATE MIRROR CROSS-CANCEL", eq: "(√5 + √3)(√5 − √3) = 2 ✓", r1: "Expand: (√5)² − √15 + √15 − (√3)²", r2: "Middle Terms (−√15 and +√15) CANCEL TO ZERO!", r3: "(√5)² − (√3)² = 5 − 3 = 2 ✓", note: "(a + b)(a − b) = a² − b² wipes out ALL square roots!" },
    rat: { tag: "MAINS RATIONALIZATION • CLEAR BOTTOM SURD", eq: "1 ÷ (√5 − √3) = (√5 + √3) ÷ 2 ✓", r1: "Multiply Top & Bottom by Conjugate (√5 + √3)", r2: "Bottom: (√5 − √3)(√5 + √3) = 5 − 3 = 2", r3: "Result: (√5 + √3) ÷ 2 ✓", note: "Flip middle sign & multiply top/bottom to rationalize!" },
  }[mode];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            {cfg.tag}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink }}>{cfg.eq}</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="18" width="520" height="58" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
          <text x="280" y="55" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.r1}</text>

          <rect x="20" y="96" width="520" height="58" rx="14" fill={mode === "conj" ? C.coralSoft : C.purpleSoft} stroke={mode === "conj" ? C.coral : C.purple} strokeWidth="2.5" />
          <text x="280" y="133" textAnchor="middle" fill={mode === "conj" ? C.coral : C.purple} fontSize="19.5" fontWeight="900">{cfg.r2}</text>

          {solved && (
            <g>
              <rect x="34" y="178" width="492" height="66" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="220" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="900">{cfg.r3}</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>SURD MASTERY PRINCIPLE</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>{cfg.note}</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>CLEAN OUTPUT</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{cfg.r3}</div>
        </div>
      </div>
    </div>
  );
};

export const MainsBrickFenceDiagram: React.FC<{
  mode: "intro" | "c1" | "c2" | "of_funnel" | "c4" | "c5" | "c6";
  solved: boolean;
}> = ({ mode, solved }) => {
  const cfg = {
    intro: { tag: "MAINS FENCE METHOD • + & − BUILD WALLS", eq: "Isolate Every Term!", b1: "ROOM 1 (× & ÷ terms)", sign: "+", b2: "ROOM 2 (% & / terms)", res: "Solve Each Room Independently → Combine Last ✓" },
    c1: { tag: "CHAIN 1 • TWO CLEAN ROOMS", eq: "2,430÷18×0.4 + 30% of 250 = 129 ✓", b1: "135 × 0.4 = 54", sign: "+", b2: "30% of 250 = 75", res: "54 + 75 = 129 ✓" },
    c2: { tag: "CHAIN 2 • SUBTRACT FENCE", eq: "7/9 of 1,350 − 5/6 of 840 = 350 ✓", b1: "150 × 7 = 1,050", sign: "−", b2: "140 × 5 = 700", res: "1,050 − 700 = 350 ✓" },
    of_funnel: { tag: "CHAIN 3 • NESTED 'OF' (NEVER ADD %!)", eq: "20% of 50% of 400 = 40 ✓", b1: "Step 1: 50% of 400 = 200", sign: "→", b2: "Step 2: 20% of 200 = 40", res: "NEVER 70%! Answer = 40 ✓" },
    c4: { tag: "CHAIN 4 • RECIPROCAL FRACTION", eq: "1 ÷ (1/2 + 1/3) = 1.2 ✓", b1: "Bracket: 1/2 + 1/3 = 5/6", sign: "→", b2: "Flip 1 ÷ (5/6) = 6/5", res: "6 ÷ 5 = 1.2 ✓" },
    c5: { tag: "CHAIN 5 • 3-ROOM MAINS EXPRESS", eq: "640÷16 + 37.5% of 480 − 13² = 51 ✓", b1: "40 + 180 = 220", sign: "−", b2: "13² = 169", res: "220 − 169 = 51 ✓" },
    c6: { tag: "CHAIN 6 • SPEED PERCENT ROOMS", eq: "24% of 850 + 18.5% of 400 = 278 ✓", b1: "8.5 × 24 = 204", sign: "+", b2: "18.5 × 4 = 74", res: "204 + 74 = 278 ✓" },
  }[mode];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            {cfg.tag}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 18.5, fontWeight: 900, color: C.ink }}>{cfg.eq}</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="24" width="222" height="114" rx="16" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="131" y="54" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">POCKET 1</text>
          <text x="131" y="96" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.b1}</text>

          <rect x="258" y="20" width="44" height="122" rx="10" fill={C.coral} />
          <text x="280" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900">{cfg.sign}</text>

          <rect x="318" y="24" width="222" height="114" rx="16" fill={C.purpleSoft} stroke={C.purple} strokeWidth="2.5" />
          <text x="429" y="54" textAnchor="middle" fill={C.purple} fontSize="14" fontWeight="900">POCKET 2</text>
          <text x="429" y="96" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.b2}</text>

          {solved && (
            <g>
              <rect x="50" y="172" width="460" height="70" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="216" textAnchor="middle" fill={C.emerald} fontSize="24" fontWeight="900">{cfg.res}</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.coralSoft, border: `2px solid ${C.coral}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>ZERO CROSS-CONTAMINATION</div>
          <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: C.ink, marginTop: 4 }}>× and ÷ never cross + or − walls!</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>FINAL COMBINE</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{cfg.res}</div>
        </div>
      </div>
    </div>
  );
};

export const NestedRootsMixedSplitDiagram: React.FC<{
  mode: "nested" | "mixed" | "borrow";
  solved: boolean;
}> = ({ mode, solved }) => {
  const cfg = {
    nested: { tag: "RUSSIAN-DOLL ROOTS • UNWRAP TAIL → FRONT", eq: "√(21 + √(11 + √25)) = 5 ✓", r1: "1. Innermost Tail: √25 = 5", r2: "2. Middle Ring: √(11 + 5) = √16 = 4", r3: "3. Outer Final: √(21 + 4) = √25 = 5 ✓", note: "ALWAYS start from the rightmost inside square root!" },
    mixed: { tag: "VEDIC MIXED SPLIT • WHOLE + FRACTION SEPARATE", eq: "12⅗ + 7⅖ − 4⅕ = 15⅘ ✓", r1: "Whole Parts: 12 + 7 − 4 = 15", r2: "Fraction Parts: 3/5 + 2/5 − 1/5 = 4/5", r3: "Snap Together: 15⅘ ✓ (18⅓+12⅔−9½ = 21½ ✓)", note: "NEVER convert large mixed numbers to improper fractions!" },
    borrow: { tag: "MIXED SUBTRACT BORROW TRAP • STEAL 1 WHOLE", eq: "15¼ − 6¾ = 8½ ✓", r1: "Alert: 1/4 < 3/4! Borrow 1 (= 4/4) from 15", r2: "Rewrite: 14 + (1/4 + 4/4) = 14 + 5/4", r3: "(14 − 6) + (5/4 − 3/4) = 8 + 2/4 = 8½ ✓", note: "Borrow 1 whole cleanly so left fraction turns bigger!" },
  }[mode];

  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            {cfg.tag}
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>{cfg.eq}</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="18" width="520" height="58" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="280" y="55" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.r1}</text>

          <rect x="20" y="96" width="520" height="58" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="280" y="133" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">{cfg.r2}</text>

          {solved && (
            <g>
              <rect x="34" y="178" width="492" height="66" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
              <text x="280" y="220" textAnchor="middle" fill={C.emerald} fontSize="21" fontWeight="900">{cfg.r3}</text>
            </g>
          )}
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>MAINS VISUAL TRICK</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>{cfg.note}</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: solved ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${solved ? C.emerald : C.border}`, opacity: solved ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>INSTANT SOLVED RESULT</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>{cfg.eq}</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * N2. MixedFractionCakeVisualDiagram (S20) — Cake Split & Borrow Explained
 * -------------------------------------------------------------------------- */
export const MixedFractionCakeVisualDiagram: React.FC<{
  mode: "meaning" | "split_same" | "split_diff" | "borrow";
  stage: 0 | 1;
}> = ({ mode, stage }) => {
  if (mode === "meaning") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.teal}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.teal, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              MIXED FRACTION MEANING • WHOLE BARS + EXTRA SLICE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>12⅗ = 12 + 3/5</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="18" width="248" height="122" rx="16" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="144" y="48" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">12 FULL WHOLE BARS</text>
            <text x="144" y="102" textAnchor="middle" fill={C.ink} fontSize="42" fontWeight="900">12</text>

            <text x="280" y="92" textAnchor="middle" fill={C.ink} fontSize="34" fontWeight="900">+</text>

            <rect x="292" y="18" width="248" height="122" rx="16" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="416" y="48" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">1 PARTIAL EXTRA SLICE</text>
            <text x="416" y="102" textAnchor="middle" fill={C.ink} fontSize="42" fontWeight="900">3 / 5</text>

            <rect x="20" y="166" width="520" height="76" rx="16" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
            <text x="280" y="196" textAnchor="middle" fill={C.coral} fontSize="14" fontWeight="900">DON&apos;T TURN INTO 63/5 BY MULTIPLYING 12 × 5 + 3!</text>
            <text x="280" y="226" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">Keep Wholes &amp; Fractions Separate! ✓</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.tealSoft, border: `2px solid ${C.teal}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.teal }}>WHAT DOES 12⅗ REALLY MEAN?</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>12 Full Cakes + 3/5 Partial Cake!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>TWO CLEAN POCKETS</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Whole Pocket + Fraction Pocket ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "split_same") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              SAME-BOTTOM SPLIT • 12⅗ + 7⅖ − 4⅕
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>{stage >= 1 ? "= 15⅘ ✓" : "= ?"}</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="18" width="248" height="122" rx="16" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="144" y="46" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">POCKET 1: WHOLE NUMBERS</text>
            <text x="144" y="84" textAnchor="middle" fill={C.ink} fontSize="22" fontWeight="900">12 + 7 − 4</text>
            <text x="144" y="122" textAnchor="middle" fill={C.teal} fontSize="26" fontWeight="900">= 15</text>

            <rect x="292" y="18" width="248" height="122" rx="16" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="416" y="46" textAnchor="middle" fill={C.gold} fontSize="14" fontWeight="900">POCKET 2: FRACTIONS (÷5)</text>
            <text x="416" y="84" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">3/5 + 2/5 − 1/5</text>
            <text x="416" y="122" textAnchor="middle" fill={C.gold} fontSize="26" fontWeight="900">= 4/5</text>

            <rect x="20" y="166" width="520" height="76" rx="16" fill={stage >= 1 ? C.emeraldSoft : "#F8FAFC"} stroke={stage >= 1 ? C.emerald : C.border} strokeWidth="3" />
            <text x="280" y="212" textAnchor="middle" fill={stage >= 1 ? C.emerald : C.muted} fontSize="22" fontWeight="900">
              {stage >= 1 ? "Glue Back Together: 15 + 4/5 = 15⅘ ✓" : "Solve Left & Right Pockets Separately!"}
            </text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>STEP 1 • SEPARATE TWO POCKETS</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Wholes: 15   |   Slices: (3+2−1)/5 = 4/5</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.emerald : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>SECOND QUICK EXAMPLE</div>
            <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 900, color: "#065F46", marginTop: 4 }}>18⅓ + 12⅔ − 9½ = 21 + (1−½) = 21½ ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "split_diff") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.sky}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.sky, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              DIFFERENT BOTTOMS • MIXED + LCM SLICES
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>6½ + 4⅓ = 10⅚ ✓</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="18" width="224" height="122" rx="16" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="132" y="48" textAnchor="middle" fill={C.teal} fontSize="14" fontWeight="900">1. WHOLES FIRST</text>
            <text x="132" y="92" textAnchor="middle" fill={C.ink} fontSize="26" fontWeight="900">6 + 4 = 10</text>

            <rect x="262" y="18" width="278" height="122" rx="16" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="401" y="48" textAnchor="middle" fill={C.sky} fontSize="14" fontWeight="900">2. MATCH SLICES (OUT OF 6)</text>
            <text x="401" y="84" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">1/2 + 1/3 = 3/6 + 2/6</text>
            <text x="401" y="120" textAnchor="middle" fill={C.sky} fontSize="24" fontWeight="900">= 5/6</text>

            <rect x="20" y="166" width="520" height="76" rx="16" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
            <text x="280" y="212" textAnchor="middle" fill="#065F46" fontSize="22" fontWeight="900">
              Combined Cleanly: 10 + 5/6 = 10 5/6 ✓
            </text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>WORKS EVEN WITH DIFFERENT DENOMINATORS!</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>Apply LCM only to tiny 1/2 + 1/3!</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>NO GIANT NUMBERS</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>Avoid 13/2 + 13/3 = 65/6 completely ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // borrow
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.coral}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.coral, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            BORROW TRAP • BREAK 1 WHOLE CAKE INTO 4/4 SLICES!
          </span>
          <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>15¼ − 6¾ = 8½ ✓</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          <rect x="20" y="16" width="520" height="58" rx="14" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
          <text x="280" y="51" textAnchor="middle" fill={C.coral} fontSize="15.5" fontWeight="900">
            Alert: 1/4 &lt; 3/4! Borrow 1 Whole Bar (= 4/4) From 15!
          </text>

          <rect x="20" y="92" width="520" height="64" rx="14" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
          <text x="280" y="118" textAnchor="middle" fill={C.gold} fontSize="13.5" fontWeight="900">ONE BAR (15 → 14) BREAKS INTO 4 QUARTER PIECES</text>
          <text x="280" y="144" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">15¼ = 14 + (1/4 + 4/4) = 14 + 5/4</text>

          <rect x="20" y="176" width="520" height="70" rx="16" fill={stage >= 1 ? C.emeraldSoft : "#F8FAFC"} stroke={stage >= 1 ? C.emerald : C.border} strokeWidth="3" />
          <text x="280" y="218" textAnchor="middle" fill={stage >= 1 ? "#065F46" : C.muted} fontSize="20" fontWeight="900">
            {stage >= 1 ? "(14 − 6) + (5/4 − 3/4) = 8 + 2/4 = 8½ ✓" : "Now Left Slice 5/4 Is Bigger Than 3/4!"}
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.coralSoft, border: `2px solid ${C.coral}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.coral }}>WHY BORROW "1" ADDS "4/4"?</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>1 Full Cake = 4 Quarters (4/4)!</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: C.sub, marginTop: 4 }}>So 1 whole borrowed gives 1/4 + 4/4 = 5/4!</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: stage >= 1 ? C.emeraldSoft : "#F8FAFC", border: `2px solid ${stage >= 1 ? C.emerald : C.border}`, opacity: stage >= 1 ? 1 : 0.42 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>CLEAN FINAL SUBTRACT</div>
          <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: "#065F46", marginTop: 4 }}>14 − 6 = 8  |  5/4 − 3/4 = 2/4 = ½  ⇒  8½ ✓</div>
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * O. CubeRootVisualBridgeDiagram (S12) — Exact, Decimal & Approx Ruler
 * -------------------------------------------------------------------------- */
export const CubeRootVisualBridgeDiagram: React.FC<{
  mode: "exact_curtain" | "decimal_div3" | "approx_ruler";
}> = ({ mode }) => {
  if (mode === "exact_curtain") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.purple}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.purple, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              EXACT CUBE ROOT RECAP • 3-DIGIT CURTAIN + SWAP
            </span>
            <span style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink }}>∛50,653 = 37 ✓</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="86" y="14" width="144" height="64" rx="15" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="158" y="56" textAnchor="middle" fill={C.ink} fontSize="32" fontWeight="900">50</text>

            <line x1="268" y1="10" x2="268" y2="168" stroke={C.purple} strokeWidth="3.5" strokeDasharray="8 6" />

            <rect x="306" y="14" width="166" height="64" rx="15" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
            <text x="389" y="56" textAnchor="middle" fill={C.ink} fontSize="32" fontWeight="900">65[3]</text>

            <line x1="158" y1="78" x2="158" y2="168" stroke={C.teal} strokeWidth="4.5" />
            <rect x="44" y="100" width="228" height="36" rx="10" fill={C.teal} />
            <text x="158" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">3³(27) &lt; 50 &lt; 4³(64) → 3</text>

            <line x1="389" y1="78" x2="389" y2="168" stroke={C.purple} strokeWidth="4.5" />
            <rect x="298" y="100" width="182" height="36" rx="10" fill={C.purple} />
            <text x="389" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="900">3 ⇄ 7 SWAP!</text>

            <rect x="110" y="186" width="96" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="158" y="226" textAnchor="middle" fill={C.emerald} fontSize="32" fontWeight="900">3</text>

            <rect x="341" y="186" width="96" height="58" rx="14" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="2.5" />
            <text x="389" y="226" textAnchor="middle" fill={C.emerald} fontSize="32" fontWeight="900">7</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.purpleSoft, border: `2px solid ${C.purple}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.purple }}>ONLY 2 PAIRS SWAP IN EXACT CUBE ROOTS</div>
            <div style={{ fontFamily: MONO, fontSize: 21, fontWeight: 900, color: C.ink, marginTop: 4 }}>2 ⇄ 8  •  3 ⇄ 7  (Others copy same!)</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>WHY COVER 3 DIGITS?</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>10³ = 1,000 has 3 zeros ⇒ ∛50,653 = 37 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "decimal_div3") {
    return (
      <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
        <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.sky}`, borderRadius: 24, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span style={{ background: C.sky, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
              DECIMAL CUBE ROOTS • PLACES ÷ 3 RULE
            </span>
            <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>∛0.000512 = 0.08 ✓</span>
          </div>

          <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
            <rect x="20" y="16" width="520" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
            <text x="280" y="41" textAnchor="middle" fill={C.teal} fontSize="13.5" fontWeight="900">∛0.008  ⇒  3 PLACES ÷ 3 = 1 DECIMAL PLACE</text>
            <text x="280" y="66" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">∛8 = 2   ⇒   0.2 ✓</text>

            <rect x="20" y="96" width="520" height="62" rx="14" fill={C.skySoft} stroke={C.sky} strokeWidth="2.5" />
            <text x="280" y="121" textAnchor="middle" fill={C.sky} fontSize="13.5" fontWeight="900">∛0.000512  ⇒  6 PLACES ÷ 3 = 2 DECIMAL PLACES</text>
            <text x="280" y="146" textAnchor="middle" fill={C.ink} fontSize="20" fontWeight="900">∛512 = 8   ⇒   0.08 ✓</text>

            <rect x="20" y="178" width="520" height="68" rx="15" fill={C.coralSoft} stroke={C.coral} strokeWidth="2.5" />
            <text x="280" y="205" textAnchor="middle" fill={C.coral} fontSize="14" fontWeight="900">SIMPLIFICATION TRAP CHECK</text>
            <text x="280" y="231" textAnchor="middle" fill={C.ink} fontSize="15" fontWeight="900">∛0.08 Is NOT 0.2! (Only 2 places — needs 3 or 6!)</text>
          </svg>
        </div>

        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.skySoft, border: `2px solid ${C.sky}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.sky }}>COUNT DECIMAL PLACES &amp; DIVIDE BY 3</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>3 → 1 place  |  6 → 2 places ✓</div>
          </div>
          <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>INSTANT CHECK BACKWARD</div>
            <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>0.08 × 0.08 × 0.08 = 0.000512 ✓</div>
          </div>
        </div>
      </div>
    );
  }

  // approx_ruler (11^3..15^3 anchor ruler)
  return (
    <div style={{ display: "flex", gap: 22, width: "100%", alignItems: "stretch" }}>
      <div style={{ flex: 1.15, background: "#FFFFFF", border: `2.5px solid ${C.gold}`, borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ background: C.gold, color: "#FFFFFF", fontSize: 12, fontWeight: 900, padding: "5px 12px", borderRadius: 10 }}>
            APPROXIMATION CUBE RULER • 11³ TO 15³ ANCHORS
          </span>
          <span style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink }}>∛3,370 ≈ 15 ✓</span>
        </div>

        <svg viewBox="0 0 560 264" width="100%" height={244} style={{ display: "block", fontFamily: MONO }}>
          {[
            ["11³", "1,331", 18],
            ["12³", "1,728", 124],
            ["13³", "2,197", 230],
            ["14³", "2,744", 336],
            ["15³", "3,375", 442],
          ].map(([pw, val, x]) => (
            <g key={pw}>
              <rect x={x} y="16" width="98" height="72" rx="13" fill={C.goldSoft} stroke={C.gold} strokeWidth="2.5" />
              <text x={Number(x) + 49} y="43" textAnchor="middle" fill={C.gold} fontSize="15" fontWeight="900">{pw}</text>
              <text x={Number(x) + 49} y="71" textAnchor="middle" fill={C.ink} fontSize="18" fontWeight="900">{val}</text>
            </g>
          ))}

          <rect x="20" y="106" width="520" height="62" rx="14" fill={C.tealSoft} stroke={C.teal} strokeWidth="2.5" />
          <text x="280" y="132" textAnchor="middle" fill={C.teal} fontSize="13.5" fontWeight="900">SNAP DIRECTLY TO CLOSEST ANCHOR!</text>
          <text x="280" y="157" textAnchor="middle" fill={C.ink} fontSize="19.5" fontWeight="900">∛3,370 ≈ 15   •   ∛2,196 ≈ 13   •   ∛1,740 ≈ 12 ✓</text>

          <rect x="20" y="184" width="520" height="64" rx="15" fill={C.emeraldSoft} stroke={C.emerald} strokeWidth="3" />
          <text x="280" y="210" textAnchor="middle" fill={C.emerald} fontSize="13" fontWeight="900">IN BETWEEN TWO CUBES? ESTIMATE CLEANLY!</text>
          <text x="280" y="235" textAnchor="middle" fill="#065F46" fontSize="16.5" fontWeight="900">
            ∛1,500 sits mid-way (11³..12³) ⇒ ≈ 11.4 ✓
          </text>
        </svg>
      </div>

      <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12 }}>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.goldSoft, border: `2px solid ${C.gold}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.gold }}>ANCHORS SOLVE 90% OF EXAM CUBES</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.ink, marginTop: 4 }}>3,370 is just 5 under 15³ (3,375) ⇒ 15 ✓</div>
        </div>
        <div style={{ padding: "14px 18px", borderRadius: 16, background: C.emeraldSoft, border: `2px solid ${C.emerald}` }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: C.emerald }}>MID-GAP BETWEEN 1,331 &amp; 1,728</div>
          <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 900, color: "#065F46", marginTop: 4 }}>1,500 is ~halfway ⇒ pick 11.4 or 11.5 ✓</div>
        </div>
      </div>
    </div>
  );
};
