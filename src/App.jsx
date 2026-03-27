import { useState, useEffect, useCallback, useRef } from "react";

const COLORS = {
  bg: "#0A0E1A",
  surface: "#111827",
  surfaceAlt: "#1A2235",
  border: "#1E293B",
  borderHover: "#334155",
  accent: "#06B6D4",
  accentDim: "#0891B2",
  accentGlow: "rgba(6, 182, 212, 0.15)",
  danger: "#EF4444",
  dangerDim: "rgba(239,68,68,0.12)",
  warning: "#F59E0B",
  warningDim: "rgba(245,158,11,0.12)",
  success: "#10B981",
  successDim: "rgba(16,185,129,0.12)",
  purple: "#8B5CF6",
  purpleDim: "rgba(139,92,246,0.12)",
  text: "#F1F5F9",
  textMuted: "#94A3B8",
  textDim: "#64748B",
};

const font = `'DM Sans', system-ui, -apple-system, sans-serif`;
const fontMono = `'JetBrains Mono', 'Fira Code', monospace`;

// ─── ICONS (inline SVG) ───
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const paths = {
    shield: <path d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" fill="none" stroke={color} strokeWidth="1.5"/>,
    robot: <><rect x="5" y="8" width="14" height="10" rx="2" fill="none" stroke={color} strokeWidth="1.5"/><circle cx="9" cy="13" r="1.5" fill={color}/><circle cx="15" cy="13" r="1.5" fill={color}/><path d="M12 2v4M7 8V6M17 8V6" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></>,
    lock: <><rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke={color} strokeWidth="1.5"/><path d="M8 11V7a4 4 0 018 0v4" fill="none" stroke={color} strokeWidth="1.5"/><circle cx="12" cy="15.5" r="1.5" fill={color}/></>,
    chart: <><path d="M3 3v18h18" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><path d="M7 14l4-4 4 4 4-6" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></>,
    check: <path d="M5 13l4 4L19 7" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>,
    x: <><path d="M6 6l12 12M18 6L6 18" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></>,
    warn: <><path d="M12 2L1 21h22L12 2z" fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/><path d="M12 9v5M12 17v.01" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></>,
    clock: <><circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeWidth="1.5"/><path d="M12 7v5l3 3" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></>,
    user: <><circle cx="12" cy="8" r="4" fill="none" stroke={color} strokeWidth="1.5"/><path d="M4 21v-1a6 6 0 0112 0v1" fill="none" stroke={color} strokeWidth="1.5"/></>,
    layers: <><path d="M12 2L2 7l10 5 10-5-10-5z" fill="none" stroke={color} strokeWidth="1.5"/><path d="M2 12l10 5 10-5" fill="none" stroke={color} strokeWidth="1.5"/><path d="M2 17l10 5 10-5" fill="none" stroke={color} strokeWidth="1.5"/></>,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>,
    play: <path d="M6 4l14 8-14 8V4z" fill={color}/>,
    pause: <><rect x="5" y="4" width="4" height="16" rx="1" fill={color}/><rect x="15" y="4" width="4" height="16" rx="1" fill={color}/></>,
    refresh: <><path d="M1 4v6h6" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"/><path d="M3.51 15a9 9 0 105.64-12.36L1 10" fill="none" stroke={color} strokeWidth="1.5"/></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" fill="none" stroke={color} strokeWidth="1.5"/><circle cx="12" cy="12" r="3" fill="none" stroke={color} strokeWidth="1.5"/></>,
    doc: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" fill="none" stroke={color} strokeWidth="1.5"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></>,
    gate: <><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke={color} strokeWidth="1.5"/><path d="M9 12h6M12 9v6" stroke={color} strokeWidth="1.5" strokeLinecap="round"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none">{paths[name]}</svg>;
};

// ─── BADGE ───
const Badge = ({ children, color = COLORS.accent, bg }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
    fontFamily: fontMono, letterSpacing: 0.5,
    color, background: bg || `${color}18`,
  }}>{children}</span>
);

// ─── PROGRESS BAR ───
const Progress = ({ value, color = COLORS.accent, height = 4 }) => (
  <div style={{ width: "100%", height, background: COLORS.border, borderRadius: height }}>
    <div style={{
      width: `${Math.min(100, Math.max(0, value))}%`, height: "100%", borderRadius: height,
      background: color, transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)",
    }}/>
  </div>
);

// ─── SAMPLE DATA ───
const AGENTS = [
  { id: "AGT-001", name: "ProcureBot Alpha", provider: "AutoProcure Inc.", status: "active", trust: 87, scope: "Office supplies, IT equipment", limit: 5000, monthly: 25000, txCount: 342, created: "2026-01-15" },
  { id: "AGT-002", name: "TravelAssist AI", provider: "Voyager Systems", status: "active", trust: 72, scope: "Travel bookings, Hotels", limit: 10000, monthly: 50000, txCount: 128, created: "2026-02-01" },
  { id: "AGT-003", name: "SubscriptionMgr", provider: "SubStack AI", status: "suspended", trust: 34, scope: "SaaS subscriptions", limit: 2000, monthly: 15000, txCount: 891, created: "2025-11-20" },
  { id: "AGT-004", name: "FacilitiesBot", provider: "SmartOffice AI", status: "pending", trust: 0, scope: "Maintenance, Cleaning", limit: 3000, monthly: 20000, txCount: 0, created: "2026-03-22" },
];

const TRANSACTIONS = [
  { id: "TX-90281", agent: "AGT-001", merchant: "Staples Direct", amount: 487.50, category: "Office Supplies", time: "14:32:07", gates: [1,1,1,1,1], status: "approved", risk: 0.08 },
  { id: "TX-90282", agent: "AGT-002", merchant: "Marriott Hotels", amount: 8750.00, category: "Travel", time: "14:32:11", gates: [1,1,0,0,0], status: "escalated", risk: 0.67 },
  { id: "TX-90283", agent: "AGT-001", merchant: "Unknown Vendor LLC", amount: 12500.00, category: "IT Equipment", time: "14:32:15", gates: [1,0,0,0,0], status: "rejected", risk: 0.92 },
  { id: "TX-90284", agent: "AGT-003", merchant: "Notion Pro", amount: 96.00, category: "SaaS", time: "14:32:18", gates: [0,0,0,0,0], status: "rejected", risk: 0.99 },
  { id: "TX-90285", agent: "AGT-001", merchant: "Amazon Business", amount: 234.80, category: "Office Supplies", time: "14:32:22", gates: [1,1,1,1,1], status: "approved", risk: 0.05 },
  { id: "TX-90286", agent: "AGT-002", merchant: "Delta Airlines", amount: 1890.00, category: "Travel", time: "14:33:01", gates: [1,1,1,1,1], status: "approved", risk: 0.12 },
];

const GATE_NAMES = ["Credential", "Scope", "Fraud", "Compliance", "Budget"];
const GATE_COLORS = [COLORS.purple, COLORS.accent, COLORS.danger, "#3B82F6", COLORS.success];

const AUDIT_LOG = [
  { time: "14:32:07", event: "Transaction approved", detail: "TX-90281 — $487.50 to Staples Direct via AGT-001", level: "info" },
  { time: "14:32:11", event: "Escalation triggered", detail: "TX-90282 — $8,750 exceeds per-txn threshold. Human review requested.", level: "warning" },
  { time: "14:32:15", event: "Transaction rejected", detail: "TX-90283 — Scope violation: Unknown Vendor LLC not in approved merchant list", level: "danger" },
  { time: "14:32:18", event: "Credential failure", detail: "TX-90284 — AGT-003 delegation revoked (agent suspended)", level: "danger" },
  { time: "14:32:22", event: "Transaction approved", detail: "TX-90285 — $234.80 to Amazon Business via AGT-001", level: "info" },
  { time: "14:32:45", event: "Heartbeat check", detail: "AGT-001 delegation confirmed active. Token expires in 2h 14m.", level: "info" },
  { time: "14:33:01", event: "Transaction approved", detail: "TX-90286 — $1,890 to Delta Airlines via AGT-002", level: "info" },
  { time: "14:33:05", event: "Anomaly detected", detail: "AGT-002 velocity spike: 3 transactions in 52 seconds. Monitoring.", level: "warning" },
];

// ─── SIMULATION ENGINE ───
const useSimulation = () => {
  const [simTx, setSimTx] = useState(null);
  const [simStep, setSimStep] = useState(-1);
  const [simResults, setSimResults] = useState([0,0,0,0,0]);
  const timerRef = useRef(null);

  const runSimulation = useCallback((tx) => {
    setSimTx(tx);
    setSimStep(0);
    setSimResults([0,0,0,0,0]);

    const results = [...tx.gates];
    let step = 0;
    const advance = () => {
      if (step < 5) {
        const currentStep = step;
        setSimResults(prev => {
          const next = [...prev];
          next[currentStep] = results[currentStep];
          return next;
        });
        setSimStep(step + 1);
        step++;
        if (results[step - 1] === 0) return; // stop on failure
        timerRef.current = setTimeout(advance, 700);
      }
    };
    timerRef.current = setTimeout(advance, 500);
  }, []);

  const reset = useCallback(() => {
    clearTimeout(timerRef.current);
    setSimTx(null);
    setSimStep(-1);
    setSimResults([0,0,0,0,0]);
  }, []);

  return { simTx, simStep, simResults, runSimulation, reset };
};

// ─── NAV TAB ───
const NavTab = ({ icon, label, active, onClick, count }) => (
  <button onClick={onClick} style={{
    display: "flex", alignItems: "center", gap: 8, padding: "10px 16px",
    background: active ? COLORS.accentGlow : "transparent",
    border: `1px solid ${active ? COLORS.accent : "transparent"}`,
    borderRadius: 10, cursor: "pointer", transition: "all 0.2s",
    color: active ? COLORS.accent : COLORS.textMuted, fontFamily: font,
    fontSize: 13, fontWeight: active ? 600 : 400, whiteSpace: "nowrap",
  }}>
    <Icon name={icon} size={16} color={active ? COLORS.accent : COLORS.textDim}/>
    {label}
    {count != null && <span style={{
      background: active ? COLORS.accent : COLORS.border, color: active ? COLORS.bg : COLORS.textMuted,
      fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 10, fontFamily: fontMono,
    }}>{count}</span>}
  </button>
);

// ─── AGENT CARD ───
const AgentCard = ({ agent, onSelect }) => {
  const statusColors = { active: COLORS.success, suspended: COLORS.danger, pending: COLORS.warning };
  return (
    <div onClick={() => onSelect?.(agent)} style={{
      background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14,
      padding: 20, cursor: "pointer", transition: "all 0.2s",
    }} onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.borderHover; e.currentTarget.style.transform = "translateY(-1px)"; }}
       onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.transform = "none"; }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <Icon name="robot" size={16} color={COLORS.accent}/>
            <span style={{ fontWeight: 600, fontSize: 15, color: COLORS.text, fontFamily: font }}>{agent.name}</span>
          </div>
          <span style={{ fontSize: 12, color: COLORS.textDim, fontFamily: fontMono }}>{agent.id}</span>
        </div>
        <Badge color={statusColors[agent.status]}>{agent.status.toUpperCase()}</Badge>
      </div>
      <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 14, fontFamily: font }}>{agent.provider}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontSize: 11, color: COLORS.textDim, fontFamily: font }}>Trust score</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: agent.trust > 70 ? COLORS.success : agent.trust > 40 ? COLORS.warning : COLORS.danger, fontFamily: fontMono }}>{agent.trust}/100</span>
      </div>
      <Progress value={agent.trust} color={agent.trust > 70 ? COLORS.success : agent.trust > 40 ? COLORS.warning : COLORS.danger}/>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14 }}>
        <div style={{ background: COLORS.surfaceAlt, borderRadius: 8, padding: "8px 10px" }}>
          <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: font, marginBottom: 2 }}>Per-txn limit</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.text, fontFamily: fontMono }}>${agent.limit.toLocaleString()}</div>
        </div>
        <div style={{ background: COLORS.surfaceAlt, borderRadius: 8, padding: "8px 10px" }}>
          <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: font, marginBottom: 2 }}>Monthly cap</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.text, fontFamily: fontMono }}>${agent.monthly.toLocaleString()}</div>
        </div>
      </div>
      <div style={{ marginTop: 12, fontSize: 11, color: COLORS.textDim, fontFamily: font }}>
        <strong style={{ color: COLORS.textMuted }}>Scope:</strong> {agent.scope}
      </div>
    </div>
  );
};

// ─── AGENT DETAIL MODAL ───
const AgentDetail = ({ agent, onClose }) => {
  if (!agent) return null;
  const statusColors = { active: COLORS.success, suspended: COLORS.danger, pending: COLORS.warning };
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex",
      alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(4px)",
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 18,
        padding: 32, width: "90%", maxWidth: 560, maxHeight: "85vh", overflow: "auto",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: COLORS.accentGlow, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="robot" size={22} color={COLORS.accent}/>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.text, fontFamily: font }}>{agent.name}</div>
              <div style={{ fontSize: 12, color: COLORS.textDim, fontFamily: fontMono }}>{agent.id} · {agent.provider}</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <Icon name="x" size={20} color={COLORS.textDim}/>
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Status", value: agent.status.toUpperCase(), color: statusColors[agent.status] },
            { label: "Trust score", value: `${agent.trust}/100`, color: agent.trust > 70 ? COLORS.success : COLORS.warning },
            { label: "Transactions", value: agent.txCount.toLocaleString(), color: COLORS.accent },
          ].map((s, i) => (
            <div key={i} style={{ background: COLORS.surface, borderRadius: 12, padding: "12px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: font, marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: s.color, fontFamily: fontMono }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, fontFamily: font, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Delegation scope</div>
          <div style={{ background: COLORS.surface, borderRadius: 12, padding: 16, border: `1px solid ${COLORS.border}` }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: font }}>Categories</div><div style={{ fontSize: 13, color: COLORS.text, fontFamily: font, marginTop: 4 }}>{agent.scope}</div></div>
              <div><div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: font }}>Per-transaction</div><div style={{ fontSize: 13, color: COLORS.text, fontFamily: fontMono, marginTop: 4 }}>${agent.limit.toLocaleString()}</div></div>
              <div><div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: font }}>Monthly envelope</div><div style={{ fontSize: 13, color: COLORS.text, fontFamily: fontMono, marginTop: 4 }}>${agent.monthly.toLocaleString()}</div></div>
              <div><div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: font }}>Registered</div><div style={{ fontSize: 13, color: COLORS.text, fontFamily: fontMono, marginTop: 4 }}>{agent.created}</div></div>
            </div>
          </div>
        </div>

        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, fontFamily: font, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Credential status</div>
          <div style={{ background: COLORS.surface, borderRadius: 12, padding: 16, border: `1px solid ${COLORS.border}` }}>
            {[
              { label: "Token type", value: "Short-lived JWT (4h rotation)" },
              { label: "Last heartbeat", value: "12 seconds ago" },
              { label: "Attestation", value: "Hardware-bound · TPM verified" },
              { label: "Revocation", value: "Real-time registry active" },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: i < 3 ? `1px solid ${COLORS.border}` : "none" }}>
                <span style={{ fontSize: 12, color: COLORS.textDim, fontFamily: font }}>{r.label}</span>
                <span style={{ fontSize: 12, color: COLORS.text, fontFamily: fontMono }}>{r.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── GATE VISUALIZATION ───
const GateViz = ({ step, results, tx }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {GATE_NAMES.map((name, i) => {
        const active = step > i;
        const passed = active && results[i] === 1;
        const failed = active && results[i] === 0;
        const current = step === i;
        const gateColor = passed ? COLORS.success : failed ? COLORS.danger : current ? GATE_COLORS[i] : COLORS.border;
        return (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "10px 14px",
            background: current ? `${GATE_COLORS[i]}12` : active ? (passed ? COLORS.successDim : COLORS.dangerDim) : COLORS.surface,
            border: `1px solid ${current ? GATE_COLORS[i] : active ? gateColor : COLORS.border}`,
            borderRadius: 10, transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
              background: active ? gateColor : COLORS.surfaceAlt, transition: "all 0.3s",
              fontSize: 12, fontWeight: 700, color: active ? "#fff" : COLORS.textDim, fontFamily: fontMono,
            }}>
              {passed ? "✓" : failed ? "✗" : i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: active ? COLORS.text : COLORS.textMuted, fontFamily: font }}>{name}</div>
              <div style={{ fontSize: 11, color: COLORS.textDim, fontFamily: font }}>
                {current ? "Processing..." : passed ? "Passed" : failed ? "Failed — blocked" : "Waiting"}
              </div>
            </div>
            {current && <div style={{ width: 8, height: 8, borderRadius: "50%", background: GATE_COLORS[i], animation: "pulse 1s infinite" }}/>}
            <span style={{ fontSize: 11, color: COLORS.textDim, fontFamily: fontMono }}>{active ? "< 40ms" : "—"}</span>
          </div>
        );
      })}
    </div>
  );
};

// ─── TRANSACTION ROW ───
const TxRow = ({ tx, onSimulate }) => {
  const statusColor = { approved: COLORS.success, rejected: COLORS.danger, escalated: COLORS.warning }[tx.status];
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "90px 1fr 1fr 100px 80px 90px 40px",
      alignItems: "center", gap: 8, padding: "12px 16px",
      background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10,
      fontSize: 12, fontFamily: font,
    }}>
      <span style={{ fontFamily: fontMono, color: COLORS.textDim, fontSize: 11 }}>{tx.id}</span>
      <span style={{ color: COLORS.text }}>{tx.merchant}</span>
      <span style={{ color: COLORS.textMuted }}>{tx.category}</span>
      <span style={{ fontFamily: fontMono, fontWeight: 600, color: COLORS.text, textAlign: "right" }}>${tx.amount.toLocaleString()}</span>
      <div style={{ display: "flex", gap: 3, justifyContent: "center" }}>
        {tx.gates.map((g, i) => (
          <div key={i} style={{ width: 10, height: 10, borderRadius: 3, background: g ? COLORS.success : COLORS.danger, opacity: 0.8 }}/>
        ))}
      </div>
      <Badge color={statusColor}>{tx.status.toUpperCase()}</Badge>
      <button onClick={() => onSimulate(tx)} style={{
        background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 6,
        cursor: "pointer", padding: 4, display: "flex", alignItems: "center", justifyContent: "center",
      }} title="Replay through gates">
        <Icon name="play" size={12} color={COLORS.accent}/>
      </button>
    </div>
  );
};

// ─── AUDIT LOG ENTRY ───
const AuditEntry = ({ entry }) => {
  const colors = { info: COLORS.accent, warning: COLORS.warning, danger: COLORS.danger };
  const icons = { info: "check", warning: "warn", danger: "x" };
  return (
    <div style={{
      display: "flex", gap: 12, padding: "10px 14px", borderLeft: `2px solid ${colors[entry.level]}`,
      background: COLORS.surface, borderRadius: "0 8px 8px 0",
    }}>
      <div style={{ marginTop: 2 }}><Icon name={icons[entry.level]} size={14} color={colors[entry.level]}/></div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: COLORS.text, fontFamily: font }}>{entry.event}</span>
          <span style={{ fontSize: 10, color: COLORS.textDim, fontFamily: fontMono }}>{entry.time}</span>
        </div>
        <div style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: font, lineHeight: 1.4 }}>{entry.detail}</div>
      </div>
    </div>
  );
};

// ─── STAT CARD ───
const StatCard = ({ icon, label, value, sub, color = COLORS.accent }) => (
  <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "18px 20px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={icon} size={16} color={color}/>
      </div>
      <span style={{ fontSize: 11, color: COLORS.textDim, fontFamily: font, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</span>
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.text, fontFamily: fontMono, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: font, marginTop: 6 }}>{sub}</div>}
  </div>
);

// ─── MAIN APP ───
export default function App() {
  const [view, setView] = useState("dashboard");
  const [selectedAgent, setSelectedAgent] = useState(null);
  const { simTx, simStep, simResults, runSimulation, reset } = useSimulation();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const approvedTx = TRANSACTIONS.filter(t => t.status === "approved");
  const rejectedTx = TRANSACTIONS.filter(t => t.status === "rejected");
  const escalatedTx = TRANSACTIONS.filter(t => t.status === "escalated");

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: font, color: COLORS.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 3px; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
        @keyframes slideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      {/* Header */}
      <div style={{
        borderBottom: `1px solid ${COLORS.border}`, padding: "14px 28px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: `${COLORS.bg}E6`, backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.purple})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="shield" size={20} color="#fff"/>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.3 }}>AgentGuard</div>
            <div style={{ fontSize: 10, color: COLORS.textDim, fontFamily: fontMono, letterSpacing: 0.5 }}>AI AGENT PAYMENT SECURITY PLATFORM</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.success, animation: "pulse 2s infinite" }}/>
            <span style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: fontMono }}>LIVE</span>
          </div>
          <span style={{ fontSize: 12, color: COLORS.textDim, fontFamily: fontMono }}>
            {time.toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div style={{
        padding: "10px 28px", borderBottom: `1px solid ${COLORS.border}`,
        display: "flex", gap: 6, overflowX: "auto",
      }}>
        {[
          { id: "dashboard", icon: "chart", label: "Dashboard", count: null },
          { id: "agents", icon: "robot", label: "Agent registry", count: AGENTS.length },
          { id: "governance", icon: "gate", label: "Governance engine", count: TRANSACTIONS.length },
          { id: "simulation", icon: "layers", label: "Gate simulator", count: null },
          { id: "audit", icon: "doc", label: "Audit trail", count: AUDIT_LOG.length },
        ].map(tab => (
          <NavTab key={tab.id} {...tab} active={view === tab.id} onClick={() => { setView(tab.id); reset(); }}/>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "24px 28px", maxWidth: 1200, margin: "0 auto", animation: "fadeIn 0.3s" }}>

        {/* ─── DASHBOARD ─── */}
        {view === "dashboard" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Command center</h2>
              <p style={{ fontSize: 13, color: COLORS.textMuted }}>Real-time overview of AI agent transaction activity</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
              <StatCard icon="robot" label="Active agents" value={AGENTS.filter(a => a.status === "active").length} sub={`${AGENTS.length} total registered`} color={COLORS.accent}/>
              <StatCard icon="check" label="Approved today" value={approvedTx.length} sub={`$${approvedTx.reduce((s,t)=>s+t.amount,0).toLocaleString()} volume`} color={COLORS.success}/>
              <StatCard icon="warn" label="Escalated" value={escalatedTx.length} sub="Pending human review" color={COLORS.warning}/>
              <StatCard icon="x" label="Rejected" value={rejectedTx.length} sub="Blocked by governance" color={COLORS.danger}/>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {/* Gate performance */}
              <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textMuted, marginBottom: 16, textTransform: "uppercase", letterSpacing: 0.5 }}>Gate pass rates</div>
                {GATE_NAMES.map((name, i) => {
                  const rate = [100, 83, 83, 100, 100][i];
                  return (
                    <div key={i} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontSize: 12, color: COLORS.textMuted, fontFamily: font }}>{name}</span>
                        <span style={{ fontSize: 12, fontWeight: 600, color: GATE_COLORS[i], fontFamily: fontMono }}>{rate}%</span>
                      </div>
                      <Progress value={rate} color={GATE_COLORS[i]} height={5}/>
                    </div>
                  );
                })}
              </div>

              {/* Risk distribution */}
              <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textMuted, marginBottom: 16, textTransform: "uppercase", letterSpacing: 0.5 }}>Risk distribution</div>
                {TRANSACTIONS.map((tx, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <span style={{ fontSize: 11, color: COLORS.textDim, fontFamily: fontMono, width: 70 }}>{tx.id}</span>
                    <div style={{ flex: 1 }}>
                      <Progress value={tx.risk * 100} color={tx.risk > 0.7 ? COLORS.danger : tx.risk > 0.4 ? COLORS.warning : COLORS.success} height={6}/>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, fontFamily: fontMono, width: 35, textAlign: "right",
                      color: tx.risk > 0.7 ? COLORS.danger : tx.risk > 0.4 ? COLORS.warning : COLORS.success,
                    }}>{(tx.risk * 100).toFixed(0)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ─── AGENT REGISTRY ─── */}
        {view === "agents" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Agent registry — KYA</h2>
              <p style={{ fontSize: 13, color: COLORS.textMuted }}>Know Your Agent: registered identities, delegation scopes, and trust scores</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
              {AGENTS.map(agent => <AgentCard key={agent.id} agent={agent} onSelect={setSelectedAgent}/>)}
            </div>
            {selectedAgent && <AgentDetail agent={selectedAgent} onClose={() => setSelectedAgent(null)}/>}
          </div>
        )}

        {/* ─── GOVERNANCE ENGINE ─── */}
        {view === "governance" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Transaction governance</h2>
              <p style={{ fontSize: 13, color: COLORS.textMuted }}>Every agent-initiated transaction passes through all five gates. Click ▶ to replay any transaction.</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 1fr 100px 80px 90px 40px", gap: 8, padding: "0 16px", marginBottom: 8 }}>
              {["ID", "Merchant", "Category", "Amount", "Gates", "Status", ""].map((h, i) => (
                <span key={i} style={{ fontSize: 10, fontWeight: 600, color: COLORS.textDim, fontFamily: font, textTransform: "uppercase", letterSpacing: 0.5, textAlign: i === 3 ? "right" : i === 4 ? "center" : "left" }}>{h}</span>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {TRANSACTIONS.map(tx => <TxRow key={tx.id} tx={tx} onSimulate={(t) => { setView("simulation"); setTimeout(() => runSimulation(t), 300); }}/>)}
            </div>
          </div>
        )}

        {/* ─── GATE SIMULATOR ─── */}
        {view === "simulation" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>5-gate simulator</h2>
              <p style={{ fontSize: 13, color: COLORS.textMuted }}>Watch a transaction pass through each governance gate in real-time</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {/* Left: controls */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, marginBottom: 12, textTransform: "uppercase", letterSpacing: 0.5 }}>Select transaction to simulate</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
                  {TRANSACTIONS.map(tx => (
                    <button key={tx.id} onClick={() => runSimulation(tx)} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8,
                      padding: "10px 14px", background: simTx?.id === tx.id ? COLORS.accentGlow : COLORS.surface,
                      border: `1px solid ${simTx?.id === tx.id ? COLORS.accent : COLORS.border}`,
                      borderRadius: 10, cursor: "pointer", fontFamily: font, color: COLORS.text, fontSize: 12,
                      textAlign: "left", transition: "all 0.2s",
                    }}>
                      <span style={{ fontFamily: fontMono, color: COLORS.textDim, fontSize: 11 }}>{tx.id}</span>
                      <span style={{ flex: 1 }}>{tx.merchant}</span>
                      <span style={{ fontFamily: fontMono, fontWeight: 600 }}>${tx.amount.toLocaleString()}</span>
                      <Badge color={{ approved: COLORS.success, rejected: COLORS.danger, escalated: COLORS.warning }[tx.status]}>
                        {tx.status}
                      </Badge>
                    </button>
                  ))}
                </div>
                {simTx && (
                  <button onClick={reset} style={{
                    display: "flex", alignItems: "center", gap: 6, padding: "8px 16px",
                    background: "none", border: `1px solid ${COLORS.border}`, borderRadius: 8,
                    cursor: "pointer", color: COLORS.textMuted, fontSize: 12, fontFamily: font,
                  }}>
                    <Icon name="refresh" size={14} color={COLORS.textDim}/> Reset simulation
                  </button>
                )}
              </div>

              {/* Right: gate visualization */}
              <div>
                {simTx ? (
                  <div style={{ animation: "slideIn 0.3s" }}>
                    <div style={{
                      background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14,
                      padding: 20, marginBottom: 16,
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 600 }}>{simTx.merchant}</div>
                          <div style={{ fontSize: 11, color: COLORS.textDim, fontFamily: fontMono }}>{simTx.id} · {simTx.agent}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: 20, fontWeight: 700, fontFamily: fontMono }}>${simTx.amount.toLocaleString()}</div>
                          <div style={{ fontSize: 11, color: COLORS.textDim }}>{simTx.category}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: COLORS.textDim }}>
                        <span>Risk score: <strong style={{ color: simTx.risk > 0.7 ? COLORS.danger : simTx.risk > 0.4 ? COLORS.warning : COLORS.success }}>{(simTx.risk * 100).toFixed(0)}%</strong></span>
                        <span>Target: &lt; 200ms total</span>
                      </div>
                    </div>
                    <GateViz step={simStep} results={simResults} tx={simTx}/>
                    {simStep >= 5 || (simStep > 0 && simResults[simStep - 1] === 0) ? (
                      <div style={{
                        marginTop: 16, padding: "14px 18px", borderRadius: 12, textAlign: "center",
                        background: simTx.status === "approved" ? COLORS.successDim : simTx.status === "escalated" ? COLORS.warningDim : COLORS.dangerDim,
                        border: `1px solid ${simTx.status === "approved" ? COLORS.success : simTx.status === "escalated" ? COLORS.warning : COLORS.danger}40`,
                        animation: "slideIn 0.3s",
                      }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: simTx.status === "approved" ? COLORS.success : simTx.status === "escalated" ? COLORS.warning : COLORS.danger, fontFamily: font }}>
                          {simTx.status === "approved" ? "✓ TRANSACTION APPROVED" : simTx.status === "escalated" ? "⚠ ESCALATED TO HUMAN REVIEW" : "✗ TRANSACTION REJECTED"}
                        </div>
                        <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4, fontFamily: font }}>
                          {simStep} of 5 gates evaluated · Total latency: {simStep * 38}ms
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div style={{
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    height: 400, background: COLORS.surface, borderRadius: 14, border: `1px dashed ${COLORS.border}`,
                  }}>
                    <Icon name="layers" size={40} color={COLORS.textDim}/>
                    <div style={{ fontSize: 14, color: COLORS.textMuted, marginTop: 12, fontFamily: font }}>Select a transaction to begin simulation</div>
                    <div style={{ fontSize: 11, color: COLORS.textDim, marginTop: 4 }}>Watch it pass through all five governance gates</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── AUDIT TRAIL ─── */}
        {view === "audit" && (
          <div>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Immutable audit trail</h2>
              <p style={{ fontSize: 13, color: COLORS.textMuted }}>Complete record of every agent action, gate decision, and credential event</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {AUDIT_LOG.map((entry, i) => <AuditEntry key={i} entry={entry}/>)}
              </div>

              <div>
                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20, marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, marginBottom: 14, textTransform: "uppercase", letterSpacing: 0.5 }}>Audit summary</div>
                  {[
                    { label: "Total events", value: AUDIT_LOG.length, color: COLORS.accent },
                    { label: "Approvals", value: AUDIT_LOG.filter(e => e.level === "info").length, color: COLORS.success },
                    { label: "Warnings", value: AUDIT_LOG.filter(e => e.level === "warning").length, color: COLORS.warning },
                    { label: "Rejections", value: AUDIT_LOG.filter(e => e.level === "danger").length, color: COLORS.danger },
                  ].map((s, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 3 ? `1px solid ${COLORS.border}` : "none" }}>
                      <span style={{ fontSize: 12, color: COLORS.textMuted }}>{s.label}</span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: s.color, fontFamily: fontMono }}>{s.value}</span>
                    </div>
                  ))}
                </div>

                <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMuted, marginBottom: 14, textTransform: "uppercase", letterSpacing: 0.5 }}>Compliance status</div>
                  {[
                    { label: "AML screening", status: "Active", ok: true },
                    { label: "Sanctions check", status: "Active", ok: true },
                    { label: "PEP monitoring", status: "Active", ok: true },
                    { label: "SAR reporting", status: "1 pending", ok: false },
                    { label: "Regulatory export", status: "Up to date", ok: true },
                  ].map((c, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: i < 4 ? `1px solid ${COLORS.border}` : "none" }}>
                      <span style={{ fontSize: 12, color: COLORS.textMuted }}>{c.label}</span>
                      <Badge color={c.ok ? COLORS.success : COLORS.warning}>{c.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
