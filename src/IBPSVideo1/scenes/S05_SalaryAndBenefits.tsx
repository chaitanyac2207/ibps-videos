import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, MONO } from "../theme";
import { useSceneTiming } from "../timing";
import { CountUp, GlowCard } from "../ui";

export const S05_SalaryAndBenefits: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { activeCue } = useSceneTiming(f, 4);

  const items = [
    { label: "Starting Basic Pay", value: "₹48,480 / month", highlight: true, showAt: 20 },
    { label: "Dearness Allowance (DA)", value: "Inflation-linked allowance", highlight: false, showAt: 55 },
    { label: "Special Allowance", value: "Added on Basic Pay", highlight: false, showAt: 95 },
    { label: "CCA / HRA", value: "Depends on posting city", highlight: false, showAt: 135 },
    { label: "Other Allowances", value: "As per participating bank", highlight: false, showAt: 175 },
    { label: "Pension & Annual Increments", value: "PF, Pension + yearly pay growth", highlight: false, showAt: 215 },
  ];

  const perks = [
    { icon: "🏥", title: "Medical Coverage", desc: "Comprehensive family health benefits" },
    { icon: "✈️", title: "Leave Travel (LTC)", desc: "Periodic family travel reimbursement" },
    { icon: "🏠", title: "Staff Loans", desc: "Lower-interest Home & Car loans" },
    { icon: "📈", title: "Annual Increments", desc: "Yearly pay rise + promotion jumps" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 24, height: "100%", alignItems: "stretch" }}>
      {/* Left: Item-by-Item Payslip Builder */}
      <GlowCard active={activeCue === "basic_pay" || activeCue === "allowances"} accent={C.gold} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>MONTHLY PAYSLIP BREAKDOWN</span>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.ink }}>Starting IBPS PO Package</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.muted }}>BASIC PAY</div>
              <div style={{ fontSize: 28, color: C.ink, fontWeight: 800 }}>
                about <CountUp target={48480} prefix="₹" startFrame={24} durationFrames={42} />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {items.map((it, idx) => {
              const spr = spring({ frame: f - it.showAt, fps, config: { damping: 14 } });
              return (
                <div
                  key={it.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 16px",
                    borderRadius: 12,
                    background: it.highlight ? C.goldSoft : C.rowBg,
                    border: `1.5px solid ${it.highlight ? C.gold : C.border}`,
                    opacity: spr,
                    transform: `translateY(${(1 - spr) * 14}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: C.teal }}>0{idx + 1}</span>
                    <span style={{ fontSize: 17, fontWeight: 800, color: C.ink }}>{it.label}</span>
                  </div>
                  <span style={{ fontSize: 15, fontWeight: 800, color: it.highlight ? C.gold : C.sub, fontFamily: it.highlight ? MONO : undefined }}>
                    {it.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ background: C.tealSoft, padding: "12px 16px", borderRadius: 12, border: `1.5px solid ${C.teal}40`, display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: C.ink }}>Estimated Total Gross Pay:</span>
          <span style={{ fontSize: 20, fontWeight: 900, color: C.teal, fontFamily: MONO }}>₹70,000 – ₹90,000 / month</span>
        </div>
      </GlowCard>

      {/* Right Column */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "space-between" }}>
        <GlowCard active={activeCue === "gross_net"} accent={C.teal} style={{ padding: "22px 24px" }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>IN-HAND MONTHLY SALARY</span>
          <div style={{ fontSize: 26, fontWeight: 900, color: C.ink, marginTop: 4 }}>
            Take-Home Pay (After Deductions)
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: C.gold, fontFamily: MONO, marginTop: 8 }}>
            ₹55,000 to ₹76,000 / month
          </div>
          <div style={{ fontSize: 14, color: C.sub, marginTop: 8, background: C.rowBg, padding: "10px 14px", borderRadius: 10, border: `1px solid ${C.border}` }}>
            After deductions (Provident Fund, pension contribution &amp; tax) — varies by bank, city &amp; individual deductions
          </div>
        </GlowCard>

        <GlowCard
          active={activeCue === "warning_var"}
          accent={C.gold}
          style={{
            padding: "14px 20px",
            background: C.goldSoft,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span style={{ fontSize: 24 }}>⚠️</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 900, color: C.gold }}>Numbers change by bank, city and year</div>
            <div style={{ fontSize: 13, color: C.ink, fontWeight: 600 }}>Treat these as estimates — always confirm from the bank's official notice.</div>
          </div>
        </GlowCard>

        <GlowCard active={activeCue === "perks"} accent={C.teal} style={{ padding: "20px 24px", flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: C.teal, letterSpacing: 1.2 }}>CAREER PERKS & SECURITY</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.gold }}>Long-Term Banking Benefits</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 14, flex: 1 }}>
            {perks.map((p) => (
              <div
                key={p.title}
                style={{
                  background: C.rowBg,
                  padding: "16px 18px",
                  borderRadius: 14,
                  border: `1.5px solid ${C.border}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ fontSize: 28 }}>{p.icon}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: C.ink, marginTop: 6 }}>{p.title}</div>
                <div style={{ fontSize: 14, color: C.sub, marginTop: 4, lineHeight: 1.35 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </GlowCard>
      </div>
    </div>
  );
};
