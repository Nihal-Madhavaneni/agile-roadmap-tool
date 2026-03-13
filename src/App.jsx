import { useState } from "react";

const QUARTERS = ["Q1 2025", "Q2 2025", "Q3 2025", "Q4 2025"];

const initialFeatures = [
  { id: 1, title: "LLM Chatbot — Intent Detection v2", epic: "AI Enablement", reach: 9, impact: 9, confidence: 8, effort: 5, regulatory: true, techDebt: false, revenue: true, quarter: "Q1 2025", status: "shipped", team: "Platform" },
  { id: 2, title: "Legacy .NET → Spring Boot Migration (Auth)", epic: "Modernization", reach: 7, impact: 8, confidence: 9, effort: 8, regulatory: false, techDebt: true, revenue: false, quarter: "Q1 2025", status: "shipped", team: "Core" },
  { id: 3, title: "Regulatory Compliance — CFPB Data Fields", epic: "Compliance", reach: 10, impact: 10, confidence: 10, effort: 4, regulatory: true, techDebt: false, revenue: false, quarter: "Q1 2025", status: "shipped", team: "Compliance" },
  { id: 4, title: "Self-Service Analytics Dashboard", epic: "Data & Analytics", reach: 8, impact: 7, confidence: 8, effort: 5, regulatory: false, techDebt: false, revenue: true, quarter: "Q2 2025", status: "in-progress", team: "Analytics" },
  { id: 5, title: "API Latency SLA Monitoring", epic: "Operational Excellence", reach: 6, impact: 8, confidence: 9, effort: 3, regulatory: false, techDebt: true, revenue: false, quarter: "Q2 2025", status: "in-progress", team: "DevOps" },
  { id: 6, title: "Duplicate Detection — AI Scoring Engine", epic: "AI Enablement", reach: 7, impact: 9, confidence: 7, effort: 7, regulatory: false, techDebt: false, revenue: true, quarter: "Q2 2025", status: "in-progress", team: "Platform" },
  { id: 7, title: "Document Management Microservice Migration", epic: "Modernization", reach: 6, impact: 7, confidence: 8, effort: 9, regulatory: false, techDebt: true, revenue: false, quarter: "Q3 2025", status: "planned", team: "Core" },
  { id: 8, title: "Customer Profile Enrichment API", epic: "Customer Experience", reach: 9, impact: 8, confidence: 7, effort: 6, regulatory: false, techDebt: false, revenue: true, quarter: "Q3 2025", status: "planned", team: "CRM" },
  { id: 9, title: "A/B Testing Framework — Onboarding Flows", epic: "Customer Experience", reach: 8, impact: 7, confidence: 6, effort: 5, regulatory: false, techDebt: false, revenue: true, quarter: "Q3 2025", status: "planned", team: "UX" },
  { id: 10, title: "Notification Engine Replatform", epic: "Modernization", reach: 7, impact: 6, confidence: 7, effort: 8, regulatory: false, techDebt: true, revenue: false, quarter: "Q4 2025", status: "planned", team: "Comms" },
  { id: 11, title: "AI Governance Dashboard — Model Metrics", epic: "AI Enablement", reach: 5, impact: 9, confidence: 8, effort: 4, regulatory: true, techDebt: false, revenue: false, quarter: "Q4 2025", status: "planned", team: "Platform" },
  { id: 12, title: "Reporting Service Cloud Migration", epic: "Modernization", reach: 6, impact: 7, confidence: 7, effort: 9, regulatory: false, techDebt: true, revenue: false, quarter: "Q4 2025", status: "planned", team: "Analytics" },
];

const EPICS = ["All", "AI Enablement", "Modernization", "Compliance", "Data & Analytics", "Operational Excellence", "Customer Experience"];
const EPIC_COLORS = {
  "AI Enablement": { bg: "#fff0eb", text: "#e05c2a", border: "#fbd0c0" },
  "Modernization": { bg: "#ebf5ff", text: "#1a6cc4", border: "#b8d9f8" },
  "Compliance": { bg: "#fef9eb", text: "#b45309", border: "#fde68a" },
  "Data & Analytics": { bg: "#f0fdf4", text: "#15803d", border: "#bbf7d0" },
  "Operational Excellence": { bg: "#f5f3ff", text: "#6d28d9", border: "#ddd6fe" },
  "Customer Experience": { bg: "#fff1f2", text: "#be123c", border: "#fecdd3" },
};
const STATUS_META = {
  shipped: { color: "#15803d", bg: "#f0fdf4", label: "Shipped" },
  "in-progress": { color: "#d97706", bg: "#fffbeb", label: "In Progress" },
  planned: { color: "#6b7280", bg: "#f9fafb", label: "Planned" },
};

function rice(f) {
  return Math.round((f.reach * f.impact * f.confidence) / f.effort);
}

export default function App() {
  const [features, setFeatures] = useState(initialFeatures);
  const [activeTab, setActiveTab] = useState("roadmap");
  const [filterEpic, setFilterEpic] = useState("All");
  const [sortBy, setSortBy] = useState("rice");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", epic: "AI Enablement", reach: 5, impact: 5, confidence: 5, effort: 5, regulatory: false, techDebt: false, revenue: false, quarter: "Q3 2025", team: "" });

  const scored = features
    .map(f => ({ ...f, rice: rice(f) }))
    .sort((a, b) => sortBy === "rice" ? b.rice - a.rice : sortBy === "effort" ? a.effort - b.effort : b.impact - a.impact);

  const filtered = filterEpic === "All" ? scored : scored.filter(f => f.epic === filterEpic);

  const addFeature = () => {
    if (!form.title.trim()) return;
    setFeatures(prev => [...prev, { ...form, id: Date.now(), status: "planned" }]);
    setForm({ title: "", epic: "AI Enablement", reach: 5, impact: 5, confidence: 5, effort: 5, regulatory: false, techDebt: false, revenue: false, quarter: "Q3 2025", team: "" });
    setShowForm(false);
  };

  const maxRice = Math.max(...scored.map(f => f.rice));

  return (
    <div style={{ minHeight: "100vh", background: "#fafaf8", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", color: "#111" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        @keyframes barIn { from { width: 0; } to { width: var(--w); } }
        .tab { background:none; border:none; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500; padding:10px 20px; color:#9ca3af; border-bottom:2px solid transparent; transition:all 0.2s; }
        .tab:hover { color:#111; }
        .tab.active { color:#e05c2a; border-bottom-color:#e05c2a; }
        .card { background:#fff; border:1px solid #e5e7eb; border-radius:8px; animation: fadeUp 0.35s ease forwards; }
        .card:hover { border-color:#d1d5db; box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
        .feature-row { padding:14px 20px; border-bottom:1px solid #f3f4f6; display:grid; grid-template-columns: 2fr 120px 80px 80px 70px 70px; gap:12px; align-items:center; transition:background 0.15s; cursor:default; }
        .feature-row:hover { background:#fafaf8; }
        .feature-row:last-child { border-bottom:none; }
        .pill { display:inline-flex; align-items:center; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; letter-spacing:0.02em; }
        .score-bar { height:5px; background:#f3f4f6; border-radius:3px; overflow:hidden; margin-top:4px; }
        .score-fill { height:100%; border-radius:3px; animation: barIn 0.8s ease forwards; background: linear-gradient(90deg, #e05c2a, #f59e0b); }
        .quarter-col { }
        .q-header { font-family:'Playfair Display',serif; font-size:13px; font-weight:700; color:#111; margin-bottom:12px; padding-bottom:8px; border-bottom:2px solid #111; letter-spacing:0.01em; }
        .q-card { background:#fff; border:1px solid #e5e7eb; border-radius:6px; padding:12px; margin-bottom:8px; animation: fadeUp 0.3s ease forwards; transition: box-shadow 0.2s; }
        .q-card:hover { box-shadow: 0 2px 10px rgba(0,0,0,0.08); }
        .input-field { width:100%; padding:8px 12px; border:1px solid #e5e7eb; border-radius:6px; font-family:'DM Sans',sans-serif; font-size:13px; color:#111; background:#fafaf8; outline:none; transition:border 0.2s; }
        .input-field:focus { border-color:#e05c2a; }
        .slider { width:100%; accent-color:#e05c2a; }
        .btn-primary { background:#111; color:#fff; border:none; padding:10px 22px; border-radius:6px; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:600; cursor:pointer; transition:background 0.2s; }
        .btn-primary:hover { background:#333; }
        .btn-ghost { background:none; color:#6b7280; border:1px solid #e5e7eb; padding:8px 18px; border-radius:6px; font-family:'DM Sans',sans-serif; font-size:13px; cursor:pointer; transition:all 0.2s; }
        .btn-ghost:hover { border-color:#111; color:#111; }
        .filter-btn { background:none; border:1px solid #e5e7eb; padding:6px 14px; border-radius:20px; font-family:'DM Sans',sans-serif; font-size:12px; font-weight:500; cursor:pointer; color:#6b7280; transition:all 0.2s; }
        .filter-btn:hover { border-color:#111; color:#111; }
        .filter-btn.active { background:#111; color:#fff; border-color:#111; }
        select.input-field { cursor:pointer; }
        label { font-size:12px; font-weight:600; color:#374151; letter-spacing:0.03em; text-transform:uppercase; display:block; margin-bottom:5px; }
      `}</style>

      {/* Header */}
      <div style={{ background:"#fff", borderBottom:"1px solid #e5e7eb", padding:"20px 32px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"22px", fontWeight:800, letterSpacing:"-0.01em" }}>
            Product <span style={{ color:"#e05c2a" }}>Roadmap</span>
          </div>
          <div style={{ fontSize:"12px", color:"#9ca3af", marginTop:"2px", fontWeight:500 }}>
            RICE-scored · {features.length} features · FY2025
          </div>
        </div>
        <div style={{ display:"flex", gap:"10px", alignItems:"center" }}>
          {[
            { label: "Total Features", val: features.length, color: "#111" },
            { label: "Regulatory", val: features.filter(f=>f.regulatory).length, color: "#b45309" },
            { label: "Revenue", val: features.filter(f=>f.revenue).length, color: "#15803d" },
            { label: "Tech Debt", val: features.filter(f=>f.techDebt).length, color: "#6d28d9" },
          ].map((s,i) => (
            <div key={i} style={{ textAlign:"center", padding:"8px 16px", borderLeft: i>0 ? "1px solid #f3f4f6" : "none" }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"20px", fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:"10px", color:"#9ca3af", fontWeight:600, letterSpacing:"0.05em", textTransform:"uppercase" }}>{s.label}</div>
            </div>
          ))}
          <button className="btn-primary" onClick={() => setShowForm(!showForm)} style={{ marginLeft:"8px" }}>
            {showForm ? "✕ Cancel" : "+ Add Feature"}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background:"#fff", borderBottom:"1px solid #e5e7eb", padding:"0 32px", display:"flex", gap:"4px" }}>
        {["roadmap", "backlog", "scoring"].map(t => (
          <button key={t} className={`tab ${activeTab===t?"active":""}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ padding:"28px 32px", maxWidth:"1280px" }}>

        {/* Add Feature Form */}
        {showForm && (
          <div className="card" style={{ padding:"24px", marginBottom:"24px", borderColor:"#e05c2a", animation:"fadeUp 0.25s ease" }}>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"16px", fontWeight:700, marginBottom:"20px" }}>New Feature</div>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:"16px", marginBottom:"16px" }}>
              <div>
                <label>Feature Title</label>
                <input className="input-field" placeholder="e.g. AI-powered onboarding assistant" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
              </div>
              <div>
                <label>Epic</label>
                <select className="input-field" value={form.epic} onChange={e=>setForm({...form,epic:e.target.value})}>
                  {EPICS.slice(1).map(e=><option key={e}>{e}</option>)}
                </select>
              </div>
              <div>
                <label>Quarter</label>
                <select className="input-field" value={form.quarter} onChange={e=>setForm({...form,quarter:e.target.value})}>
                  {QUARTERS.map(q=><option key={q}>{q}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"16px", marginBottom:"16px" }}>
              {[
                { key:"reach", label:"Reach (1-10)", desc:"Users affected" },
                { key:"impact", label:"Impact (1-10)", desc:"Business value" },
                { key:"confidence", label:"Confidence (1-10)", desc:"Certainty of estimates" },
                { key:"effort", label:"Effort (1-10)", desc:"Engineering cost" },
              ].map(s => (
                <div key={s.key}>
                  <label>{s.label}</label>
                  <div style={{ fontSize:"11px", color:"#9ca3af", marginBottom:"6px" }}>{s.desc}</div>
                  <input type="range" min={1} max={10} className="slider" value={form[s.key]} onChange={e=>setForm({...form,[s.key]:+e.target.value})} />
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"18px", fontWeight:800, color: s.key==="effort"?"#6d28d9":"#e05c2a" }}>{form[s.key]}</div>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:"24px", marginBottom:"20px", alignItems:"center" }}>
              {[
                { key:"regulatory", label:"🏛 Regulatory Mandate" },
                { key:"revenue", label:"💰 Revenue Driver" },
                { key:"techDebt", label:"🔧 Tech Debt" },
              ].map(c => (
                <label key={c.key} style={{ display:"flex", alignItems:"center", gap:"8px", textTransform:"none", fontSize:"13px", color:"#374151", cursor:"pointer" }}>
                  <input type="checkbox" checked={form[c.key]} onChange={e=>setForm({...form,[c.key]:e.target.checked})} style={{ accentColor:"#e05c2a", width:"15px", height:"15px" }} />
                  {c.label}
                </label>
              ))}
              <div style={{ marginLeft:"auto", padding:"10px 16px", background:"#f9fafb", borderRadius:"6px", textAlign:"center" }}>
                <div style={{ fontSize:"10px", color:"#9ca3af", fontWeight:600, letterSpacing:"0.05em", textTransform:"uppercase" }}>RICE Score</div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"24px", fontWeight:800, color:"#e05c2a" }}>
                  {Math.round((form.reach * form.impact * form.confidence) / form.effort)}
                </div>
              </div>
            </div>
            <div style={{ display:"flex", gap:"10px" }}>
              <button className="btn-primary" onClick={addFeature}>Add to Backlog</button>
              <button className="btn-ghost" onClick={()=>setShowForm(false)}>Cancel</button>
            </div>
          </div>
        )}

        {/* ROADMAP TAB */}
        {activeTab === "roadmap" && (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"20px" }}>
            {QUARTERS.map((q, qi) => {
              const qFeatures = features.filter(f => f.quarter === q).map(f=>({...f,rice:rice(f)})).sort((a,b)=>b.rice-a.rice);
              return (
                <div key={q} style={{ animationDelay:`${qi*0.08}s`, animation:"fadeUp 0.4s ease forwards" }}>
                  <div className="q-header" style={{ color: qi<2?"#111":"#6b7280" }}>
                    {q}
                    <span style={{ fontSize:"11px", fontWeight:500, color:"#9ca3af", marginLeft:"8px", fontFamily:"'DM Sans',sans-serif" }}>
                      {qFeatures.length} items
                    </span>
                  </div>
                  {qFeatures.map((f, fi) => {
                    const ec = EPIC_COLORS[f.epic] || { bg:"#f9fafb", text:"#374151", border:"#e5e7eb" };
                    const sm = STATUS_META[f.status];
                    return (
                      <div key={f.id} className="q-card" style={{ animationDelay:`${fi*0.05}s` }}>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"8px" }}>
                          <span className="pill" style={{ background:ec.bg, color:ec.text, border:`1px solid ${ec.border}`, fontSize:"10px" }}>{f.epic}</span>
                          <span style={{ fontSize:"11px", fontWeight:700, color:ec.text }}>#{f.rice}</span>
                        </div>
                        <div style={{ fontSize:"12px", fontWeight:600, color:"#111", lineHeight:"1.4", marginBottom:"8px" }}>{f.title}</div>
                        <div style={{ display:"flex", gap:"6px", flexWrap:"wrap", marginBottom:"8px" }}>
                          {f.regulatory && <span style={{ fontSize:"9px", padding:"2px 6px", background:"#fef9eb", color:"#b45309", border:"1px solid #fde68a", borderRadius:"3px", fontWeight:700 }}>REG</span>}
                          {f.revenue && <span style={{ fontSize:"9px", padding:"2px 6px", background:"#f0fdf4", color:"#15803d", border:"1px solid #bbf7d0", borderRadius:"3px", fontWeight:700 }}>REV</span>}
                          {f.techDebt && <span style={{ fontSize:"9px", padding:"2px 6px", background:"#f5f3ff", color:"#6d28d9", border:"1px solid #ddd6fe", borderRadius:"3px", fontWeight:700 }}>DEBT</span>}
                        </div>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                          <span style={{ fontSize:"10px", color:"#9ca3af" }}>{f.team}</span>
                          <span className="pill" style={{ background:sm.bg, color:sm.color, fontSize:"10px" }}>{sm.label}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}

        {/* BACKLOG TAB */}
        {activeTab === "backlog" && (
          <div>
            <div style={{ display:"flex", gap:"8px", marginBottom:"20px", flexWrap:"wrap", alignItems:"center" }}>
              <span style={{ fontSize:"12px", fontWeight:600, color:"#9ca3af", marginRight:"4px" }}>FILTER:</span>
              {EPICS.map(e => (
                <button key={e} className={`filter-btn ${filterEpic===e?"active":""}`} onClick={()=>setFilterEpic(e)}>{e}</button>
              ))}
              <div style={{ marginLeft:"auto", display:"flex", gap:"8px", alignItems:"center" }}>
                <span style={{ fontSize:"12px", color:"#9ca3af", fontWeight:600 }}>SORT:</span>
                {[["rice","RICE Score"],["impact","Impact"],["effort","Effort"]].map(([k,l])=>(
                  <button key={k} className={`filter-btn ${sortBy===k?"active":""}`} onClick={()=>setSortBy(k)}>{l}</button>
                ))}
              </div>
            </div>
            <div className="card" style={{ overflow:"hidden" }}>
              <div style={{ display:"grid", gridTemplateColumns:"2fr 120px 80px 80px 70px 70px", gap:"12px", padding:"10px 20px", background:"#fafaf8", borderBottom:"1px solid #f3f4f6" }}>
                {["Feature","Epic","RICE","Quarter","Status","Effort"].map(h=>(
                  <div key={h} style={{ fontSize:"10px", fontWeight:700, color:"#9ca3af", letterSpacing:"0.08em", textTransform:"uppercase" }}>{h}</div>
                ))}
              </div>
              {filtered.map((f, i) => {
                const ec = EPIC_COLORS[f.epic] || { bg:"#f9fafb", text:"#374151", border:"#e5e7eb" };
                const sm = STATUS_META[f.status];
                return (
                  <div key={f.id} className="feature-row" style={{ animationDelay:`${i*0.04}s` }}>
                    <div>
                      <div style={{ fontSize:"13px", fontWeight:600, color:"#111", marginBottom:"4px" }}>{f.title}</div>
                      <div style={{ display:"flex", gap:"6px" }}>
                        {f.regulatory && <span style={{ fontSize:"9px", padding:"1px 5px", background:"#fef9eb", color:"#b45309", borderRadius:"3px", fontWeight:700 }}>REG</span>}
                        {f.revenue && <span style={{ fontSize:"9px", padding:"1px 5px", background:"#f0fdf4", color:"#15803d", borderRadius:"3px", fontWeight:700 }}>REV</span>}
                        {f.techDebt && <span style={{ fontSize:"9px", padding:"1px 5px", background:"#f5f3ff", color:"#6d28d9", borderRadius:"3px", fontWeight:700 }}>DEBT</span>}
                      </div>
                    </div>
                    <span className="pill" style={{ background:ec.bg, color:ec.text, border:`1px solid ${ec.border}`, fontSize:"10px", whiteSpace:"nowrap" }}>{f.epic}</span>
                    <div>
                      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"16px", fontWeight:800, color:"#e05c2a" }}>{f.rice}</div>
                      <div className="score-bar"><div className="score-fill" style={{ "--w":`${(f.rice/maxRice)*100}%` }} /></div>
                    </div>
                    <div style={{ fontSize:"12px", color:"#6b7280" }}>{f.quarter}</div>
                    <span className="pill" style={{ background:sm.bg, color:sm.color, fontSize:"10px" }}>{sm.label}</span>
                    <div style={{ fontSize:"12px", color:"#6b7280" }}>{f.effort}/10</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SCORING TAB */}
        {activeTab === "scoring" && (
          <div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px", marginBottom:"20px" }}>
              {/* RICE explanation */}
              <div className="card" style={{ padding:"24px" }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"17px", fontWeight:800, marginBottom:"16px" }}>RICE Scoring Framework</div>
                {[
                  { label:"Reach", formula:"How many users impacted per quarter?", color:"#e05c2a", score:"× 1–10" },
                  { label:"Impact", formula:"How much does it move business metrics?", color:"#f59e0b", score:"× 1–10" },
                  { label:"Confidence", formula:"How certain are the estimates?", color:"#15803d", score:"× 1–10" },
                  { label:"Effort", formula:"Engineering person-months required", color:"#6d28d9", score:"÷ 1–10" },
                ].map((r,i) => (
                  <div key={i} style={{ display:"flex", gap:"14px", padding:"12px 0", borderBottom: i<3?"1px solid #f3f4f6":"none", alignItems:"flex-start" }}>
                    <div style={{ width:"28px", height:"28px", borderRadius:"50%", background:r.color, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:800, flexShrink:0 }}>{r.label[0]}</div>
                    <div>
                      <div style={{ fontSize:"13px", fontWeight:700, color:"#111", marginBottom:"2px" }}>{r.label} <span style={{ color:r.color }}>{r.score}</span></div>
                      <div style={{ fontSize:"11px", color:"#9ca3af" }}>{r.formula}</div>
                    </div>
                  </div>
                ))}
                <div style={{ marginTop:"16px", padding:"14px", background:"#fafaf8", borderRadius:"6px", fontFamily:"'Playfair Display',serif", fontSize:"13px", color:"#374151", textAlign:"center" }}>
                  RICE = (Reach × Impact × Confidence) / Effort
                </div>
              </div>

              {/* Top 5 by RICE */}
              <div className="card" style={{ padding:"24px" }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"17px", fontWeight:800, marginBottom:"16px" }}>Top 5 — Priority Ranking</div>
                {scored.slice(0,5).map((f,i) => {
                  const ec = EPIC_COLORS[f.epic] || { bg:"#f9fafb", text:"#374151" };
                  return (
                    <div key={f.id} style={{ display:"flex", gap:"14px", padding:"12px 0", borderBottom:i<4?"1px solid #f3f4f6":"none", alignItems:"center" }}>
                      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"22px", fontWeight:800, color:"#e5e7eb", minWidth:"28px" }}>0{i+1}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:"12px", fontWeight:600, color:"#111", marginBottom:"4px" }}>{f.title}</div>
                        <span className="pill" style={{ background:ec.bg, color:ec.text, fontSize:"10px" }}>{f.epic}</span>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"20px", fontWeight:800, color:"#e05c2a" }}>{f.rice}</div>
                        <div style={{ fontSize:"10px", color:"#9ca3af" }}>RICE</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Distribution by Epic */}
            <div className="card" style={{ padding:"24px" }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"17px", fontWeight:800, marginBottom:"16px" }}>Backlog Distribution by Epic</div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"16px" }}>
                {EPICS.slice(1).map(ep => {
                  const epFeatures = features.filter(f=>f.epic===ep);
                  const ec = EPIC_COLORS[ep] || { bg:"#f9fafb", text:"#374151", border:"#e5e7eb" };
                  const avgRice = epFeatures.length ? Math.round(epFeatures.reduce((a,f)=>a+rice(f),0)/epFeatures.length) : 0;
                  return (
                    <div key={ep} style={{ padding:"16px", background:ec.bg, border:`1px solid ${ec.border}`, borderRadius:"8px" }}>
                      <div style={{ fontSize:"11px", fontWeight:700, color:ec.text, letterSpacing:"0.04em", marginBottom:"8px" }}>{ep.toUpperCase()}</div>
                      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:"26px", fontWeight:800, color:ec.text }}>{epFeatures.length}</div>
                      <div style={{ fontSize:"11px", color:ec.text, opacity:0.7 }}>features · avg RICE: {avgRice}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
