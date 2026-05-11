import { useState } from "react";

// ── Brand Colors ──────────────────────────────────────────────
const BRAND = { orange: "#C47B1E", orangeLight: "#D4891A", dark: "#111111", sidebar: "#141414" };

const PRODUCTS = ["Term Life", "Whole Life", "IUL", "Mortgage Protection", "Accidental Death"];
const STATUSES = ["Lead", "Prospect", "Applied", "Underwriting", "Active Client", "Lapsed", "Lost"];
const LEAD_SOURCES = ["Referral", "Cold Call", "Social Media", "Website", "Direct Mail", "Event", "Agent Network", "Other"];
const PRIORITIES = ["High", "Medium", "Low"];

const STATUS_COLORS = {
  "Lead": "#F59E0B", "Prospect": "#3B82F6", "Applied": "#8B5CF6",
  "Underwriting": "#EC4899", "Active Client": "#10B981", "Lapsed": "#F97316", "Lost": "#EF4444",
};

const PRODUCT_ICONS = {
  "Term Life": "⏱", "Whole Life": "🛡", "IUL": "📈",
  "Mortgage Protection": "🏠", "Accidental Death": "⚡",
};

const SAMPLE_CLIENTS = [
  {
    id: 1, firstName: "Marcus", lastName: "Johnson", email: "marcus.j@email.com", phone: "(555) 210-4892",
    dob: "1982-04-15", gender: "Male", status: "Active Client", priority: "High",
    products: ["Term Life", "Mortgage Protection"], leadSource: "Referral",
    address: "2847 Oak Lane, Atlanta, GA 30301", occupation: "Software Engineer",
    income: "$120,000", smoker: false, healthRating: "Preferred Plus",
    beneficiary: "Sarah Johnson (Spouse)", coverageAmount: "$750,000",
    premium: "$89/mo", nextFollowUp: "2026-05-20", notes: "Excellent client, referred 3 others.",
    policyNumber: "TL-2024-00291", createdAt: "2024-01-10", tags: ["VIP", "Referral Source"],
    activities: [
      { date: "2026-04-28", type: "Call", note: "Discussed adding IUL rider." },
      { date: "2026-03-15", type: "Email", note: "Sent annual review documents." },
    ],
    tasks: [{ id: 1, text: "Send annual review", due: "2026-05-20", done: false }],
  },
  {
    id: 2, firstName: "Diana", lastName: "Reyes", email: "dreyes@gmail.com", phone: "(555) 374-9021",
    dob: "1990-09-22", gender: "Female", status: "Prospect", priority: "High",
    products: ["Whole Life", "IUL"], leadSource: "Social Media",
    address: "1102 Maple Dr, Dallas, TX 75201", occupation: "Nurse Practitioner",
    income: "$95,000", smoker: false, healthRating: "Preferred",
    beneficiary: "Miguel Reyes (Spouse)", coverageAmount: "$500,000",
    premium: "TBD", nextFollowUp: "2026-05-12", notes: "Very interested in IUL for retirement.",
    policyNumber: "", createdAt: "2026-03-05", tags: ["Hot Lead"],
    activities: [{ date: "2026-05-01", type: "Meeting", note: "Presented IUL illustration." }],
    tasks: [{ id: 1, text: "Send IUL illustration follow-up", due: "2026-05-12", done: false }],
  },
  {
    id: 3, firstName: "Robert", lastName: "Kim", email: "r.kim@work.net", phone: "(555) 882-3344",
    dob: "1975-12-01", gender: "Male", status: "Applied", priority: "High",
    products: ["Whole Life"], leadSource: "Referral",
    address: "550 Birch Blvd, Chicago, IL 60601", occupation: "Restaurant Owner",
    income: "$200,000", smoker: false, healthRating: "Standard",
    beneficiary: "Jennifer Kim (Spouse)", coverageAmount: "$1,000,000",
    premium: "$210/mo", nextFollowUp: "2026-05-15", notes: "Application submitted. Awaiting paramedical.",
    policyNumber: "APP-2026-00814", createdAt: "2026-04-20", tags: ["High Value"],
    activities: [{ date: "2026-04-20", type: "Application", note: "App submitted to carrier." }],
    tasks: [{ id: 1, text: "Follow up on paramedical exam", due: "2026-05-15", done: false }],
  },
  {
    id: 4, firstName: "Tanya", lastName: "Williams", email: "twilliams@home.com", phone: "(555) 667-1122",
    dob: "1988-06-30", gender: "Female", status: "Lead", priority: "Medium",
    products: ["Mortgage Protection"], leadSource: "Direct Mail",
    address: "3301 Cedar Ave, Houston, TX 77001", occupation: "Teacher",
    income: "$58,000", smoker: false, healthRating: "N/A",
    beneficiary: "", coverageAmount: "", premium: "", nextFollowUp: "2026-05-11",
    notes: "Responded to mortgage protection mailer.",
    policyNumber: "", createdAt: "2026-05-01", tags: ["New Lead"],
    activities: [],
    tasks: [{ id: 1, text: "Initial contact call", due: "2026-05-11", done: false }],
  },
];

function CCLogo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 2L4 9V22C4 32 12 39.5 22 43C32 39.5 40 32 40 22V9L22 2Z" fill={BRAND.orange} />
      <path d="M22 7L8 13V22C8 30 15 36.5 22 39.5C29 36.5 36 30 36 22V13L22 7Z" fill="#1C1C1C" />
      <path d="M22 11L11 16V22C11 28.5 16.5 33.5 22 36C27.5 33.5 33 28.5 33 22V16L22 11Z"
        fill="none" stroke={BRAND.orange} strokeWidth="1.2" strokeOpacity="0.5" />
      <path d="M29 16.5C26 14 21 14 18.5 17C16 20 16 25 18.5 28C21 31 26 31 29 28.5"
        stroke={BRAND.orange} strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Avatar({ name, size = 36 }) {
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  const palette = ["#7B4F2E", "#2D5A3D", "#3D3580", "#6B2737", "#1A5276", "#5A3E1B"];
  const bg = palette[name.charCodeAt(0) % palette.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: bg, flexShrink: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#fff", fontWeight: 800, fontSize: size * 0.35, letterSpacing: "0.02em"
    }}>{initials}</div>
  );
}

function Badge({ text, color }) {
  return (
    <span style={{
      background: color + "22", color, border: `1px solid ${color}44`,
      borderRadius: 6, padding: "2px 9px", fontSize: 11, fontWeight: 700,
      letterSpacing: "0.03em", whiteSpace: "nowrap", display: "inline-block"
    }}>{text}</span>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: "18px 22px",
      border: "1px solid #E5EAF0", flex: 1, minWidth: 130,
      borderTop: `3px solid ${accent}`
    }}>
      <div style={{ fontSize: 28, fontWeight: 900, color: "#0D1B2A" }}>{value}</div>
      <div style={{ fontSize: 11, color: "#64748B", fontWeight: 600, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
      {sub && <div style={{ fontSize: 10, color: accent, fontWeight: 700, marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.6)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16
    }} onClick={onClose}>
      <div style={{
        background: "#fff", borderRadius: 16, width: "100%", maxWidth: 740,
        maxHeight: "90vh", overflowY: "auto", boxShadow: "0 30px 90px rgba(0,0,0,0.3)"
      }} onClick={e => e.stopPropagation()}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "20px 26px 14px", borderBottom: "1px solid #E5EAF0",
          position: "sticky", top: 0, background: "#fff", zIndex: 1
        }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: "#0D1B2A" }}>{title}</div>
          <button onClick={onClose} style={{
            background: "#F1F5F9", border: "none", borderRadius: 8, width: 30, height: 30,
            cursor: "pointer", color: "#64748B", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center"
          }}>✕</button>
        </div>
        <div style={{ padding: "18px 26px 26px" }}>{children}</div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%", padding: "9px 12px", border: "1.5px solid #D1D5DB",
  borderRadius: 8, fontSize: 13, color: "#0D1B2A", outline: "none",
  background: "#FAFAFA", boxSizing: "border-box", fontFamily: "inherit"
};
const selectStyle = { ...inputStyle, cursor: "pointer" };

function Field({ label, req, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#374151", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>
        {label}{req && <span style={{ color: "#EF4444" }}> *</span>}
      </label>
      {children}
    </div>
  );
}

export default function CanyonCrestCRM() {
  const [clients, setClients] = useState(SAMPLE_CLIENTS);
  const [view, setView] = useState("dashboard");
  const [selectedClient, setSelectedClient] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterProduct, setFilterProduct] = useState("All");
  const [activeTab, setActiveTab] = useState("overview");
  const [newNote, setNewNote] = useState("");
  const [newTask, setNewTask] = useState("");

  const emptyForm = {
    firstName: "", lastName: "", email: "", phone: "", dob: "", gender: "Male",
    status: "Lead", priority: "Medium", products: [], leadSource: "",
    address: "", occupation: "", income: "", smoker: false, healthRating: "Preferred",
    beneficiary: "", coverageAmount: "", premium: "", nextFollowUp: "", notes: "", policyNumber: "", tags: ""
  };
  const [form, setForm] = useState(emptyForm);

  const filtered = clients.filter(c => {
    const name = `${c.firstName} ${c.lastName}`.toLowerCase();
    return (
      (name.includes(search.toLowerCase()) || c.email.includes(search.toLowerCase()) || c.phone.includes(search)) &&
      (filterStatus === "All" || c.status === filterStatus) &&
      (filterProduct === "All" || c.products.includes(filterProduct))
    );
  });

  const stats = {
    total: clients.length,
    active: clients.filter(c => c.status === "Active Client").length,
    leads: clients.filter(c => c.status === "Lead").length,
    applied: clients.filter(c => c.status === "Applied").length,
    prospects: clients.filter(c => c.status === "Prospect").length,
    highPriority: clients.filter(c => c.priority === "High").length,
  };

  const pipelineGroups = STATUSES.reduce((acc, s) => { acc[s] = clients.filter(c => c.status === s); return acc; }, {});

  function setField(k, v) { setForm(f => ({ ...f, [k]: v })); }
  function toggleProd(p) { setForm(f => ({ ...f, products: f.products.includes(p) ? f.products.filter(x => x !== p) : [...f.products, p] })); }

  function saveClient() {
    setClients(cs => [...cs, { ...form, id: Date.now(), tags: form.tags ? form.tags.split(",").map(t => t.trim()) : [], activities: [], tasks: [], createdAt: new Date().toISOString().split("T")[0] }]);
    setShowAdd(false); setForm(emptyForm);
  }

  function logActivity(type) {
    if (!newNote.trim()) return;
    const entry = { date: new Date().toISOString().split("T")[0], type, note: newNote };
    setClients(cs => cs.map(c => c.id === selectedClient.id ? { ...c, activities: [entry, ...c.activities] } : c));
    setSelectedClient(sc => ({ ...sc, activities: [entry, ...sc.activities] }));
    setNewNote("");
  }

  function addTask() {
    if (!newTask.trim()) return;
    const t = { id: Date.now(), text: newTask, due: selectedClient.nextFollowUp || "", done: false };
    setClients(cs => cs.map(c => c.id === selectedClient.id ? { ...c, tasks: [...(c.tasks || []), t] } : c));
    setSelectedClient(sc => ({ ...sc, tasks: [...(sc.tasks || []), t] }));
    setNewTask("");
  }

  function toggleTask(id) {
    setClients(cs => cs.map(c => c.id === selectedClient.id ? { ...c, tasks: c.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) } : c));
    setSelectedClient(sc => ({ ...sc, tasks: sc.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t) }));
  }

  function updateStatus(id, status) { setClients(cs => cs.map(c => c.id === id ? { ...c, status } : c)); }

  const nav = [
    { key: "dashboard", label: "Dashboard", icon: "▣" },
    { key: "clients",   label: "Clients",   icon: "◉" },
    { key: "pipeline",  label: "Pipeline",  icon: "◫" },
    { key: "followups", label: "Follow-Ups",icon: "⊡" },
    { key: "reports",   label: "Reports",   icon: "◱" },
  ];

  const btnOrange = {
    background: `linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orangeLight})`,
    color: "#fff", border: "none", borderRadius: 9, padding: "9px 20px",
    fontWeight: 700, fontSize: 13, cursor: "pointer",
    boxShadow: `0 2px 10px ${BRAND.orange}55`, fontFamily: "inherit"
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#F0F4F9", overflow: "hidden" }}>
      <div style={{ width: 230, background: BRAND.sidebar, display: "flex", flexDirection: "column", flexShrink: 0, height: "100vh", borderRight: "1px solid #242424" }}>
        <div style={{ padding: "20px 18px 16px", borderBottom: "1px solid #252525" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <CCLogo size={44} />
            <div>
              <div style={{ color: "#FFFFFF", fontWeight: 900, fontSize: 12.5, letterSpacing: "0.08em", lineHeight: 1.2 }}>CANYON CREST</div>
              <div style={{ color: BRAND.orange, fontSize: 9, fontWeight: 700, letterSpacing: "0.18em", marginTop: 1 }}>INSURANCE AGENCY</div>
            </div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: "12px 10px" }}>
          {nav.map(item => {
            const active = view === item.key;
            return (
              <button key={item.key} onClick={() => setView(item.key)} style={{
                display: "flex", alignItems: "center", gap: 10, width: "100%",
                padding: "10px 12px", marginBottom: 2, border: "none", borderRadius: 8,
                cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                background: active ? `${BRAND.orange}20` : "transparent",
                color: active ? BRAND.orange : "#888",
                fontWeight: active ? 700 : 400, fontSize: 13,
                borderLeft: `3px solid ${active ? BRAND.orange : "transparent"}`,
                transition: "all 0.13s"
              }}>
                <span style={{ fontSize: 14 }}>{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </nav>
        <div style={{ padding: "14px 18px", borderTop: "1px solid #252525", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: BRAND.orange, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 12, color: "#fff", flexShrink: 0 }}>CC</div>
          <div>
            <div style={{ color: "#DDD", fontSize: 11, fontWeight: 700 }}>Canyon Crest</div>
            <div style={{ color: "#555", fontSize: 10 }}>Agent Portal</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ background: "#fff", borderBottom: "1px solid #E5EAF0", height: 60, padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#0D1B2A" }}>{nav.find(n => n.key === view)?.label}</div>
          <button onClick={() => setShowAdd(true)} style={btnOrange}>+ Add Client</button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "22px 26px" }}>
          {view === "dashboard" && (
            <div>
              <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                <StatCard label="Total Contacts" value={stats.total} sub="All records" accent={BRAND.orange} />
                <StatCard label="Active Clients" value={stats.active} sub="Policies in force" accent="#10B981" />
                <StatCard label="New Leads" value={stats.leads} sub="To contact" accent={BRAND.orangeLight} />
                <StatCard label="Applied" value={stats.applied} sub="In underwriting" accent="#8B5CF6" />
                <StatCard label="Prospects" value={stats.prospects} sub="Nurturing" accent="#3B82F6" />
                <StatCard label="High Priority" value={stats.highPriority} sub="Need attention" accent="#EF4444" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #E5EAF0" }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#0D1B2A", marginBottom: 14 }}>Products in Portfolio</div>
                  {PRODUCTS.map(p => {
                    const n = clients.filter(c => c.products.includes(p)).length;
                    const pct = clients.length ? Math.round((n / clients.length) * 100) : 0;
                    return (
                      <div key={p} style={{ marginBottom: 11 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                          <span style={{ fontSize: 12, color: "#374151", fontWeight: 600 }}>{PRODUCT_ICONS[p]} {p}</span>
                          <span style={{ fontSize: 12, fontWeight: 800, color: "#0D1B2A" }}>{n}</span>
                        </div>
                        <div style={{ background: "#F1F5F9", borderRadius: 99, height: 5 }}>
                          <div style={{ width: `${pct}%`, height: "100%", background: BRAND.orange, borderRadius: 99 }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #E5EAF0" }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#0D1B2A", marginBottom: 14 }}>Pipeline Status</div>
                  {STATUSES.map(s => (
                    <div key={s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 9, height: 9, borderRadius: 3, background: STATUS_COLORS[s], flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: "#374151", fontWeight: 600 }}>{s}</span>
                      </div>
                      <Badge text={clients.filter(c => c.status === s).length} color={STATUS_COLORS[s]} />
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #E5EAF0" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0D1B2A", marginBottom: 14 }}>Recent Clients</div>
                {clients.slice(0, 5).map(c => (
                  <div key={c.id} onClick={() => { setSelectedClient(c); setShowDetail(true); }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0", borderBottom: "1px solid #F1F5F9", cursor: "pointer" }}>
                    <Avatar name={`${c.firstName} ${c.lastName}`} size={36} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#0D1B2A" }}>{c.firstName} {c.lastName}</div>
                      <div style={{ fontSize: 11, color: "#94A3B8" }}>{c.products.join(", ") || "No products"}</div>
                    </div>
                    <Badge text={c.status} color={STATUS_COLORS[c.status]} />
                    <div style={{ fontSize: 11, color: "#94A3B8" }}>📅 {c.nextFollowUp || "—"}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === "clients" && (
            <div>
              <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Search clients..." style={{ ...inputStyle, maxWidth: 260, background: "#fff" }} />
                <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ ...selectStyle, maxWidth: 155, background: "#fff" }}>
                  <option value="All">All Statuses</option>
                  {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
                <select value={filterProduct} onChange={e => setFilterProduct(e.target.value)} style={{ ...selectStyle, maxWidth: 175, background: "#fff" }}>
                  <option value="All">All Products</option>
                  {PRODUCTS.map(p => <option key={p}>{p}</option>)}
                </select>
                <div style={{ marginLeft: "auto", fontSize: 12, color: "#64748B", alignSelf: "center", fontWeight: 600 }}>{filtered.length} record{filtered.length !== 1 ? "s" : ""}</div>
              </div>
              <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E5EAF0", overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr 1fr 1fr", padding: "9px 16px", background: "#F8FAFC", borderBottom: "1px solid #E5EAF0", fontSize: 10, fontWeight: 800, color: "#94A3B8", letterSpacing: "0.07em", textTransform: "uppercase" }}>
                  <div>Client</div><div>Products</div><div>Contact</div><div>Status</div><div>Priority</div><div>Follow-Up</div>
                </div>
                {filtered.map((c, i) => (
                  <div key={c.id} onClick={() => { setSelectedClient(c); setShowDetail(true); setActiveTab("overview"); }} style={{ display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr 1fr 1fr", padding: "12px 16px", borderBottom: i < filtered.length - 1 ? "1px solid #F1F5F9" : "none", cursor: "pointer", alignItems: "center", background: "#fff", transition: "background 0.1s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#F8FAFC"}
                    onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
                    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                      <Avatar name={`${c.firstName} ${c.lastName}`} size={34} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#0D1B2A" }}>{c.firstName} {c.lastName}</div>
                        <div style={{ fontSize: 11, color: "#94A3B8" }}>{c.occupation}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                      {c.products.map(p => (<span key={p} style={{ fontSize: 9, background: `${BRAND.orange}18`, color: BRAND.orange, borderRadius: 4, padding: "2px 6px", fontWeight: 700 }}>{PRODUCT_ICONS[p]} {p}</span>))}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: "#374151" }}>{c.email}</div>
                      <div style={{ fontSize: 11, color: "#94A3B8" }}>{c.phone}</div>
                    </div>
                    <Badge text={c.status} color={STATUS_COLORS[c.status]} />
                    <div style={{ fontSize: 12, fontWeight: 700, color: c.priority === "High" ? "#EF4444" : c.priority === "Medium" ? "#F59E0B" : "#10B981" }}>{c.priority}</div>
                    <div style={{ fontSize: 12, color: "#374151" }}>{c.nextFollowUp || "—"}</div>
                  </div>
                ))}
                {filtered.length === 0 && <div style={{ textAlign: "center", padding: 36, color: "#94A3B8", fontSize: 13 }}>No clients found.</div>}
              </div>
            </div>
          )}

          {view === "pipeline" && (
            <div style={{ overflowX: "auto" }}>
              <div style={{ display: "flex", gap: 12, minWidth: 900, paddingBottom: 8 }}>
                {STATUSES.map(status => (
                  <div key={status} style={{ flex: 1, minWidth: 165 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 9, padding: "5px 10px", background: "#fff", borderRadius: 8, border: "1px solid #E5EAF0" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ width: 8, height: 8, borderRadius: 2, background: STATUS_COLORS[status] }} />
                        <span style={{ fontSize: 11, fontWeight: 700, color: "#374151" }}>{status}</span>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 800, color: STATUS_COLORS[status] }}>{pipelineGroups[status].length}</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                      {pipelineGroups[status].map(c => (
                        <div key={c.id} onClick={() => { setSelectedClient(c); setShowDetail(true); setActiveTab("overview"); }} style={{ background: "#fff", borderRadius: 10, padding: "12px 13px", border: "1px solid #E5EAF0", borderLeft: `3px solid ${STATUS_COLORS[status]}`, cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
                            <Avatar name={`${c.firstName} ${c.lastName}`} size={28} />
                            <div>
                              <div style={{ fontSize: 12, fontWeight: 700, color: "#0D1B2A" }}>{c.firstName} {c.lastName}</div>
                              <div style={{ fontSize: 10, color: "#94A3B8" }}>{c.leadSource}</div>
                            </div>
                          </div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginBottom: 7 }}>
                            {c.products.map(p => (<span key={p} style={{ fontSize: 9, background: `${BRAND.orange}18`, color: BRAND.orange, borderRadius: 4, padding: "2px 5px", fontWeight: 700 }}>{p}</span>))}
                          </div>
                          {c.nextFollowUp && <div style={{ fontSize: 10, color: "#64748B" }}>📅 {c.nextFollowUp}</div>}
                          <div style={{ marginTop: 7 }}>
                            <select onClick={e => e.stopPropagation()} value={c.status} onChange={e => updateStatus(c.id, e.target.value)} style={{ ...selectStyle, fontSize: 10, padding: "4px 7px" }}>
                              {STATUSES.map(s => <option key={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>
                      ))}
                      {pipelineGroups[status].length === 0 && (<div style={{ background: "#F8FAFC", borderRadius: 9, padding: 12, textAlign: "center", fontSize: 10, color: "#CBD5E1", border: "1px dashed #E2E8F0" }}>Empty</div>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === "followups" && (
            <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E5EAF0", overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid #E5EAF0" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0D1B2A" }}>Upcoming Follow-Ups</div>
                <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>Sorted by soonest date</div>
              </div>
              {[...clients].filter(c => c.nextFollowUp).sort((a, b) => a.nextFollowUp.localeCompare(b.nextFollowUp)).map((c, i, arr) => {
                const overdue = c.nextFollowUp < "2026-05-10";
                return (
                  <div key={c.id} onClick={() => { setSelectedClient(c); setShowDetail(true); setActiveTab("tasks"); }} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 20px", borderBottom: i < arr.length - 1 ? "1px solid #F1F5F9" : "none", cursor: "pointer" }}>
                    <div style={{ width: 46, textAlign: "center", background: overdue ? "#FEF2F2" : `${BRAND.orange}18`, borderRadius: 9, padding: "5px 4px" }}>
                      <div style={{ fontSize: 18, fontWeight: 900, color: overdue ? "#EF4444" : BRAND.orange }}>{c.nextFollowUp.split("-")[2]}</div>
                      <div style={{ fontSize: 9, fontWeight: 700, color: overdue ? "#EF4444" : BRAND.orangeLight, letterSpacing: "0.05em" }}>{new Date(c.nextFollowUp + "T12:00:00").toLocaleString("default", { month: "short" }).toUpperCase()}</div>
                    </div>
                    <Avatar name={`${c.firstName} ${c.lastName}`} size={36} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#0D1B2A" }}>{c.firstName} {c.lastName}</div>
                      <div style={{ fontSize: 11, color: "#64748B" }}>{c.notes?.slice(0, 60) || "No notes"}</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                      <Badge text={c.status} color={STATUS_COLORS[c.status]} />
                      {overdue && <span style={{ fontSize: 10, color: "#EF4444", fontWeight: 700 }}>OVERDUE</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {view === "reports" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #E5EAF0" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0D1B2A", marginBottom: 14 }}>Lead Source Breakdown</div>
                {LEAD_SOURCES.map(src => {
                  const n = clients.filter(c => c.leadSource === src).length;
                  if (!n) return null;
                  return (<div key={src} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9, fontSize: 13 }}><span style={{ color: "#374151", fontWeight: 500 }}>{src}</span><Badge text={n} color={BRAND.orange} /></div>);
                })}
              </div>
              <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #E5EAF0" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0D1B2A", marginBottom: 14 }}>Health Rating Distribution</div>
                {["Preferred Plus", "Preferred", "Standard", "N/A"].map(r => (
                  <div key={r} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9 }}>
                    <span style={{ fontSize: 13, color: "#374151", fontWeight: 500 }}>{r}</span>
                    <Badge text={clients.filter(c => c.healthRating === r).length} color="#3B82F6" />
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: "1px solid #E5EAF0", gridColumn: "1/-1" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0D1B2A", marginBottom: 14 }}>Priority × Status Matrix</div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: "#F8FAFC" }}>
                      <th style={{ padding: "8px 12px", textAlign: "left", color: "#64748B", fontWeight: 700, borderBottom: "1px solid #E5EAF0" }}>Status</th>
                      {PRIORITIES.map(p => <th key={p} style={{ padding: "8px 12px", color: "#64748B", fontWeight: 700, borderBottom: "1px solid #E5EAF0" }}>{p}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {STATUSES.map(s => (
                      <tr key={s}>
                        <td style={{ padding: "8px 12px", borderBottom: "1px solid #F1F5F9" }}><Badge text={s} color={STATUS_COLORS[s]} /></td>
                        {PRIORITIES.map(p => {
                          const n = clients.filter(c => c.status === s && c.priority === p).length;
                          return <td key={p} style={{ padding: "8px 12px", textAlign: "center", fontWeight: n ? 800 : 400, color: n ? "#0D1B2A" : "#CBD5E1", borderBottom: "1px solid #F1F5F9" }}>{n || "—"}</td>;
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {showAdd && (
        <Modal title="Add New Client" onClose={() => setShowAdd(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Field label="First Name" req><input style={inputStyle} value={form.firstName} onChange={e => setField("firstName", e.target.value)} placeholder="John" /></Field>
            <Field label="Last Name" req><input style={inputStyle} value={form.lastName} onChange={e => setField("lastName", e.target.value)} placeholder="Doe" /></Field>
            <Field label="Email"><input style={inputStyle} value={form.email} onChange={e => setField("email", e.target.value)} placeholder="john@email.com" /></Field>
            <Field label="Phone"><input style={inputStyle} value={form.phone} onChange={e => setField("phone", e.target.value)} placeholder="(555) 000-0000" /></Field>
            <Field label="Date of Birth"><input type="date" style={inputStyle} value={form.dob} onChange={e => setField("dob", e.target.value)} /></Field>
            <Field label="Gender"><select style={selectStyle} value={form.gender} onChange={e => setField("gender", e.target.value)}><option>Male</option><option>Female</option><option>Other</option></select></Field>
            <Field label="Status"><select style={selectStyle} value={form.status} onChange={e => setField("status", e.target.value)}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></Field>
            <Field label="Priority"><select style={selectStyle} value={form.priority} onChange={e => setField("priority", e.target.value)}>{PRIORITIES.map(p => <option key={p}>{p}</option>)}</select></Field>
            <Field label="Lead Source"><select style={selectStyle} value={form.leadSource} onChange={e => setField("leadSource", e.target.value)}><option value="">Select...</option>{LEAD_SOURCES.map(s => <option key={s}>{s}</option>)}</select></Field>
            <Field label="Occupation"><input style={inputStyle} value={form.occupation} onChange={e => setField("occupation", e.target.value)} placeholder="e.g. Teacher" /></Field>
            <Field label="Annual Income"><input style={inputStyle} value={form.income} onChange={e => setField("income", e.target.value)} placeholder="$60,000" /></Field>
            <Field label="Health Rating"><select style={selectStyle} value={form.healthRating} onChange={e => setField("healthRating", e.target.value)}>{["Preferred Plus", "Preferred", "Standard Plus", "Standard", "Substandard", "N/A"].map(r => <option key={r}>{r}</option>)}</select></Field>
          </div>
          <Field label="Address"><input style={inputStyle} value={form.address} onChange={e => setField("address", e.target.value)} placeholder="123 Main St, City, State ZIP" /></Field>
          <Field label="Products Interested In" req>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}>
              {PRODUCTS.map(p => (<button key={p} onClick={() => toggleProd(p)} style={{ padding: "7px 13px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 12, border: `2px solid ${form.products.includes(p) ? BRAND.orange : "#E2E8F0"}`, background: form.products.includes(p) ? `${BRAND.orange}18` : "#fff", color: form.products.includes(p) ? BRAND.orange : "#64748B" }}>{PRODUCT_ICONS[p]} {p}</button>))}
            </div>
          </Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 16px" }}>
            <Field label="Beneficiary"><input style={inputStyle} value={form.beneficiary} onChange={e => setField("beneficiary", e.target.value)} placeholder="Name (Relationship)" /></Field>
            <Field label="Coverage Amount"><input style={inputStyle} value={form.coverageAmount} onChange={e => setField("coverageAmount", e.target.value)} placeholder="$500,000" /></Field>
            <Field label="Premium"><input style={inputStyle} value={form.premium} onChange={e => setField("premium", e.target.value)} placeholder="$89/mo" /></Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 16px" }}>
            <Field label="Policy Number"><input style={inputStyle} value={form.policyNumber} onChange={e => setField("policyNumber", e.target.value)} placeholder="Optional" /></Field>
            <Field label="Next Follow-Up"><input type="date" style={inputStyle} value={form.nextFollowUp} onChange={e => setField("nextFollowUp", e.target.value)} /></Field>
          </div>
          <Field label="Tags (comma separated)"><input style={inputStyle} value={form.tags} onChange={e => setField("tags", e.target.value)} placeholder="VIP, Referral Source, Hot Lead" /></Field>
          <Field label="Notes"><textarea style={{ ...inputStyle, height: 68, resize: "vertical" }} value={form.notes} onChange={e => setField("notes", e.target.value)} placeholder="Initial notes..." /></Field>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 8 }}>
            <button onClick={() => setShowAdd(false)} style={{ ...inputStyle, width: "auto", padding: "9px 18px", cursor: "pointer", fontWeight: 700, background: "#F1F5F9" }}>Cancel</button>
            <button onClick={saveClient} disabled={!form.firstName || !form.lastName} style={{ ...btnOrange, opacity: form.firstName && form.lastName ? 1 : 0.5, cursor: form.firstName && form.lastName ? "pointer" : "not-allowed" }}>Save Client</button>
          </div>
        </Modal>
      )}

      {showDetail && selectedClient && (
        <Modal title={`${selectedClient.firstName} ${selectedClient.lastName}`} onClose={() => setShowDetail(false)}>
          <div style={{ display: "flex", gap: 2, marginBottom: 18, borderBottom: "1px solid #E5EAF0" }}>
            {["overview", "policy", "activities", "tasks"].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: "8px 16px", border: "none", background: "none", cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 12, textTransform: "capitalize", color: activeTab === tab ? BRAND.orange : "#64748B", borderBottom: `2px solid ${activeTab === tab ? BRAND.orange : "transparent"}`, letterSpacing: "0.02em" }}>{tab}</button>
            ))}
          </div>
          {activeTab === "overview" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18, background: "#F8FAFC", borderRadius: 11, padding: 14 }}>
                <Avatar name={`${selectedClient.firstName} ${selectedClient.lastName}`} size={52} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 19, fontWeight: 900, color: "#0D1B2A" }}>{selectedClient.firstName} {selectedClient.lastName}</div>
                  <div style={{ fontSize: 12, color: "#64748B" }}>{selectedClient.occupation}</div>
                  <div style={{ display: "flex", gap: 5, marginTop: 6, flexWrap: "wrap" }}>
                    <Badge text={selectedClient.status} color={STATUS_COLORS[selectedClient.status]} />
                    <Badge text={selectedClient.priority + " Priority"} color={selectedClient.priority === "High" ? "#EF4444" : selectedClient.priority === "Medium" ? "#F59E0B" : "#10B981"} />
                    {selectedClient.tags?.map(t => <Badge key={t} text={t} color="#8B5CF6" />)}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 10, color: "#94A3B8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Lead Source</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#374151" }}>{selectedClient.leadSource}</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
                {[["📧 Email", selectedClient.email], ["📱 Phone", selectedClient.phone], ["🎂 DOB", selectedClient.dob], ["⚧ Gender", selectedClient.gender], ["📍 Address", selectedClient.address], ["💰 Income", selectedClient.income], ["🚬 Smoker", selectedClient.smoker ? "Yes" : "No"], ["❤️ Health Rating", selectedClient.healthRating], ["👤 Beneficiary", selectedClient.beneficiary || "—"], ["📅 Follow-Up", selectedClient.nextFollowUp || "—"]].map(([label, val]) => (
                  <div key={label} style={{ background: "#F8FAFC", borderRadius: 9, padding: "9px 12px" }}>
                    <div style={{ fontSize: 10, color: "#94A3B8", fontWeight: 700, marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</div>
                    <div style={{ fontSize: 13, color: "#0D1B2A", fontWeight: 600 }}>{val || "—"}</div>
                  </div>
                ))}
              </div>
              {selectedClient.notes && (<div style={{ marginTop: 12, background: "#FFFBEB", borderRadius: 9, padding: "11px 13px", border: "1px solid #FDE68A" }}><div style={{ fontSize: 10, color: "#92400E", fontWeight: 700, marginBottom: 3, textTransform: "uppercase", letterSpacing: "0.04em" }}>📝 Notes</div><div style={{ fontSize: 13, color: "#374151" }}>{selectedClient.notes}</div></div>)}
            </div>
          )}
          {activeTab === "policy" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ gridColumn: "1/-1" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 9, textTransform: "uppercase", letterSpacing: "0.05em" }}>Products</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {selectedClient.products.length ? selectedClient.products.map(p => (<div key={p} style={{ background: `${BRAND.orange}15`, borderRadius: 9, padding: "9px 14px", border: `1px solid ${BRAND.orange}40` }}><div style={{ fontSize: 18 }}>{PRODUCT_ICONS[p]}</div><div style={{ fontSize: 11, fontWeight: 700, color: BRAND.orange, marginTop: 3 }}>{p}</div></div>)) : <div style={{ color: "#94A3B8", fontSize: 13 }}>No products assigned</div>}
                </div>
              </div>
              {[["Policy #", selectedClient.policyNumber], ["Coverage", selectedClient.coverageAmount], ["Premium", selectedClient.premium], ["Beneficiary", selectedClient.beneficiary], ["Health Rating", selectedClient.healthRating], ["Created", selectedClient.createdAt]].map(([label, val]) => (<div key={label} style={{ background: "#F8FAFC", borderRadius: 9, padding: "9px 12px" }}><div style={{ fontSize: 10, color: "#94A3B8", fontWeight: 700, marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</div><div style={{ fontSize: 13, color: "#0D1B2A", fontWeight: 700 }}>{val || "—"}</div></div>))}
              <div style={{ gridColumn: "1/-1" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>Update Status</div>
                <select style={selectStyle} value={selectedClient.status} onChange={e => { updateStatus(selectedClient.id, e.target.value); setSelectedClient(sc => ({ ...sc, status: e.target.value })); }}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select>
              </div>
            </div>
          )}
          {activeTab === "activities" && (
            <div>
              <textarea value={newNote} onChange={e => setNewNote(e.target.value)} placeholder="Log activity note..." style={{ ...inputStyle, height: 58, marginBottom: 8, resize: "vertical" }} />
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 16 }}>
                {["Call", "Email", "Meeting", "Text", "Application", "Quote Sent"].map(type => (<button key={type} onClick={() => logActivity(type)} style={{ background: `${BRAND.orange}15`, color: BRAND.orange, border: `1px solid ${BRAND.orange}40`, borderRadius: 8, padding: "6px 13px", fontSize: 12, fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}>+ {type}</button>))}
              </div>
              {(selectedClient.activities || []).length === 0 && <div style={{ color: "#94A3B8", fontSize: 13, textAlign: "center", padding: 20 }}>No activities yet.</div>}
              {(selectedClient.activities || []).map((a, i) => (<div key={i} style={{ display: "flex", gap: 11, padding: "11px 0", borderBottom: "1px solid #F1F5F9" }}><div style={{ width: 34, height: 34, background: `${BRAND.orange}15`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{a.type === "Call" ? "📞" : a.type === "Email" ? "✉️" : a.type === "Meeting" ? "🤝" : a.type === "Text" ? "💬" : "📋"}</div><div><div style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>{a.type} — <span style={{ color: "#94A3B8", fontWeight: 400 }}>{a.date}</span></div><div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>{a.note}</div></div></div>))}
            </div>
          )}
          {activeTab === "tasks" && (
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Add a task..." style={{ ...inputStyle, flex: 1 }} onKeyDown={e => e.key === "Enter" && addTask()} />
                <button onClick={addTask} style={btnOrange}>Add</button>
              </div>
              {(selectedClient.tasks || []).length === 0 && <div style={{ color: "#94A3B8", fontSize: 13, textAlign: "center", padding: 20 }}>No tasks yet.</div>}
              {(selectedClient.tasks || []).map(task => (<div key={task.id} onClick={() => toggleTask(task.id)} style={{ display: "flex", alignItems: "center", gap: 11, padding: "11px 13px", background: task.done ? "#F8FAFC" : "#fff", borderRadius: 9, marginBottom: 7, border: "1px solid #E5EAF0", cursor: "pointer" }}><div style={{ width: 19, height: 19, borderRadius: 5, flexShrink: 0, border: `2px solid ${task.done ? "#10B981" : "#D1D5DB"}`, background: task.done ? "#10B981" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11 }}>{task.done ? "✓" : ""}</div><div style={{ flex: 1, fontSize: 13, color: task.done ? "#94A3B8" : "#0D1B2A", fontWeight: 600, textDecoration: task.done ? "line-through" : "none" }}>{task.text}</div>{task.due && <div style={{ fontSize: 11, color: "#94A3B8" }}>Due: {task.due}</div>}</div>))}
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}

