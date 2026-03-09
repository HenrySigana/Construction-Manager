import { useState } from "react";

// ── THEME ─────────────────────────────────────────────────────────────────────
const T = {
  bg:      "#0e0f0f",
  panel:   "#141617",
  card:    "#1a1d1e",
  border:  "#2a2e30",
  border2: "#363b3e",
  text:    "#f0ede8",
  muted:   "#8a9099",
  dim:     "#4a5158",
  amber:   "#f59e0b",
  orange:  "#ea580c",
  steel:   "#64748b",
  green:   "#22c55e",
  red:     "#ef4444",
  blue:    "#3b82f6",
  gold:    "#d97706",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${T.bg}; font-family: 'Outfit', sans-serif; color: ${T.text}; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${T.panel}; }
  ::-webkit-scrollbar-thumb { background: ${T.border2}; border-radius: 2px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.4; }
  }
  .fade-up { animation: fadeUp 0.5s ease both; }
  .fade-up-1 { animation: fadeUp 0.5s 0.05s ease both; }
  .fade-up-2 { animation: fadeUp 0.5s 0.10s ease both; }
  .fade-up-3 { animation: fadeUp 0.5s 0.15s ease both; }
  .fade-up-4 { animation: fadeUp 0.5s 0.20s ease both; }
  .fade-up-5 { animation: fadeUp 0.5s 0.25s ease both; }

  .nav-btn {
    background: none; border: none; cursor: pointer;
    font-family: 'Bebas Neue', sans-serif;
    letter-spacing: 2px; font-size: 15px;
    padding: 10px 20px; border-radius: 4px;
    transition: all 0.2s;
  }
  .nav-btn:hover { background: rgba(245,158,11,0.08); }
  .nav-btn.active { background: ${T.amber}; color: #000; }

  .card-hover {
    transition: transform 0.2s, border-color 0.2s;
    cursor: pointer;
  }
  .card-hover:hover {
    transform: translateY(-2px);
    border-color: ${T.amber}44 !important;
  }

  .prog-bar {
    height: 4px; border-radius: 2px;
    background: ${T.border};
    overflow: hidden;
  }
  .prog-fill {
    height: 100%; border-radius: 2px;
    transition: width 0.8s cubic-bezier(.4,0,.2,1);
  }

  .tag {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 2px 8px; border-radius: 3px;
    font-size: 10px; font-weight: 600;
    letter-spacing: 0.05em; text-transform: uppercase;
  }

  .log-card {
    border-left: 3px solid ${T.border};
    transition: border-color 0.2s, background 0.2s;
  }
  .log-card:hover { border-left-color: ${T.amber}; background: #1e2123; }

  .milestone-line {
    position: relative;
  }
  .milestone-line::before {
    content: '';
    position: absolute;
    left: 15px; top: 32px; bottom: -8px;
    width: 1px;
    background: linear-gradient(to bottom, ${T.border2}, transparent);
  }

  .weather-chip {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 3px 10px; border-radius: 99px;
    font-size: 11px; font-weight: 500;
    background: rgba(100,116,139,0.15);
    border: 1px solid rgba(100,116,139,0.25);
    color: ${T.muted};
  }
`;

// ── DATA ──────────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: "P001", name: "Sigana Residence", location: "Karen, Nairobi",
    type: "Residential", phase: "Structural", progress: 38,
    budget: 4200000, spent: 1850000,
    start: "2026-03-01", end: "2026-09-30",
    workers: 12, tasks: 24, doneTasks: 9,
    status: "On Track", manager: "John Kamau",
    phases: [
      { name:"Foundation", pct:100, color:T.green },
      { name:"Framing",    pct:65,  color:T.amber },
      { name:"Roofing",    pct:0,   color:T.dim   },
      { name:"Finishing",  pct:0,   color:T.dim   },
    ]
  },
  {
    id: "P002", name: "Westlands Plaza", location: "Westlands, Nairobi",
    type: "Commercial", phase: "Foundation", progress: 15,
    budget: 18500000, spent: 2100000,
    start: "2026-02-10", end: "2027-04-30",
    workers: 34, tasks: 52, doneTasks: 8,
    status: "On Track", manager: "Grace Njeri",
    phases: [
      { name:"Excavation", pct:100, color:T.green },
      { name:"Foundation",  pct:40,  color:T.amber },
      { name:"Superstr.",   pct:0,   color:T.dim   },
      { name:"Envelope",    pct:0,   color:T.dim   },
    ]
  },
  {
    id: "P003", name: "Kilimani Apartments", location: "Kilimani, Nairobi",
    type: "Residential", phase: "Finishing", progress: 82,
    budget: 9800000, spent: 8200000,
    start: "2025-06-01", end: "2026-04-30",
    workers: 18, tasks: 61, doneTasks: 50,
    status: "Delayed", manager: "Ali Hassan",
    phases: [
      { name:"Structure", pct:100, color:T.green },
      { name:"MEP",       pct:100, color:T.green },
      { name:"Interior",  pct:90,  color:T.amber },
      { name:"Handover",  pct:20,  color:T.orange },
    ]
  },
];

const LOGS = [
  {
    id: "L001", project: "Sigana Residence", date: "2026-03-09",
    weather: "☀️ Sunny", temp: "24°C",
    title: "Wall framing commenced — Ground floor",
    description: "Began timber wall framing for ground floor. 6 wall panels completed on the north and east elevations. Structural engineer visited site and approved footing inspection report.",
    workers: 8, hours: 9,
    activities: ["Wall framing", "Footing inspection", "Material offloading"],
    issues: null, photos: 4,
    author: "John Kamau", status: "Good Progress"
  },
  {
    id: "L002", project: "Kilimani Apartments", date: "2026-03-09",
    weather: "⛅ Partly Cloudy", temp: "21°C",
    title: "Interior tiling — Units 3A, 3B, 4A",
    description: "Tiling crew completed bathroom floors in units 3A and 3B. Unit 4A 60% complete. Minor delay due to grout delivery arriving 2hrs late.",
    workers: 6, hours: 8,
    activities: ["Floor tiling", "Wall tiling bathrooms", "Grouting"],
    issues: "Grout delivery delayed by 2 hours", photos: 7,
    author: "Sarah Auma", status: "Minor Delay"
  },
  {
    id: "L003", project: "Westlands Plaza", date: "2026-03-08",
    weather: "🌧️ Light Rain", temp: "18°C",
    title: "Foundation concrete pour — Block C",
    description: "Poured 45m³ of concrete for Block C strip foundation. Rain slowed operations by approx 1.5hrs in the afternoon but pour completed before evening. Curing compound applied.",
    workers: 14, hours: 11,
    activities: ["Concrete pour", "Curing compound", "Rebar inspection"],
    issues: "Rain caused 1.5hr delay in afternoon pour", photos: 12,
    author: "Peter Otieno", status: "Completed"
  },
  {
    id: "L004", project: "Sigana Residence", date: "2026-03-08",
    weather: "☀️ Sunny", temp: "26°C",
    title: "Roofing timber delivery & storage",
    description: "Received 200 pieces of roof timber from supplier. All pieces inspected and stored under cover. Foreman confirmed no warped or damaged pieces. Ready for installation next week.",
    workers: 4, hours: 5,
    activities: ["Material receiving", "Quality inspection", "Storage arrangement"],
    issues: null, photos: 3,
    author: "Mike Waweru", status: "Good Progress"
  },
  {
    id: "L005", project: "Kilimani Apartments", date: "2026-03-07",
    weather: "🌤️ Mostly Sunny", temp: "23°C",
    title: "Electrical final fix — Upper floors",
    description: "Electrical team completed final fix wiring on floors 4 and 5. All switch plates, sockets and light fittings installed. Electrician sign-off pending county inspector visit scheduled for March 12.",
    workers: 5, hours: 9,
    activities: ["Final fix wiring", "Socket installation", "Light fittings"],
    issues: null, photos: 6,
    author: "Ali Hassan", status: "Good Progress"
  },
];

const MILESTONES = {
  P001: [
    { name:"Site Clearing",       date:"2026-03-01", done:true,   phase:"Pre-Construction" },
    { name:"Foundation Complete",  date:"2026-03-12", done:true,   phase:"Foundation" },
    { name:"Ground Floor Slab",   date:"2026-03-25", done:false,  phase:"Structure", current:true },
    { name:"First Floor Slab",    date:"2026-04-10", done:false,  phase:"Structure" },
    { name:"Roof Structure",      date:"2026-04-28", done:false,  phase:"Roofing" },
    { name:"Roofing Complete",    date:"2026-05-10", done:false,  phase:"Roofing" },
    { name:"Rough-in MEP",        date:"2026-05-25", done:false,  phase:"MEP" },
    { name:"Interior Finishes",   date:"2026-07-15", done:false,  phase:"Finishing" },
    { name:"Landscaping",         date:"2026-09-01", done:false,  phase:"External" },
    { name:"Handover",            date:"2026-09-30", done:false,  phase:"Handover" },
  ],
  P002: [
    { name:"Site Investigations", date:"2026-01-15", done:true,   phase:"Pre-Construction" },
    { name:"Excavation Complete", date:"2026-02-28", done:true,   phase:"Earthworks" },
    { name:"Foundation Block A",  date:"2026-03-20", done:false,  phase:"Foundation", current:true },
    { name:"Foundation Block B",  date:"2026-04-05", done:false,  phase:"Foundation" },
    { name:"Foundation Block C",  date:"2026-04-20", done:false,  phase:"Foundation" },
    { name:"Ground Floor Columns",date:"2026-05-30", done:false,  phase:"Structure" },
    { name:"1st Floor Complete",  date:"2026-07-30", done:false,  phase:"Structure" },
    { name:"Roof Level",          date:"2026-11-30", done:false,  phase:"Structure" },
    { name:"MEP Rough-in",        date:"2027-01-30", done:false,  phase:"MEP" },
    { name:"Handover",            date:"2027-04-30", done:false,  phase:"Handover" },
  ],
  P003: [
    { name:"Site Setup",          date:"2025-06-01", done:true,   phase:"Pre-Construction" },
    { name:"Foundation Done",     date:"2025-07-15", done:true,   phase:"Foundation" },
    { name:"Structure Complete",  date:"2025-10-30", done:true,   phase:"Structure" },
    { name:"MEP Rough-in Done",   date:"2025-12-20", done:true,   phase:"MEP" },
    { name:"Interior Plaster",    date:"2026-01-30", done:true,   phase:"Finishing" },
    { name:"Tiling Complete",     date:"2026-03-15", done:false,  phase:"Finishing", current:true },
    { name:"Painting Done",       date:"2026-03-30", done:false,  phase:"Finishing" },
    { name:"Final Fix MEP",       date:"2026-04-10", done:false,  phase:"MEP Final" },
    { name:"Snagging",            date:"2026-04-20", done:false,  phase:"Handover" },
    { name:"Handover",            date:"2026-04-30", done:false,  phase:"Handover" },
  ],
};

// ── HELPERS ───────────────────────────────────────────────────────────────────
const fmtKES = n => `KES ${(n/1000000).toFixed(1)}M`;
const fmtPct = n => `${n}%`;
const statusColor = s => s==="On Track"?T.green:s==="Delayed"?T.red:s==="Completed"?T.green:T.amber;
const logStatusColor = s => s==="Good Progress"?T.green:s==="Minor Delay"?T.amber:s==="Completed"?T.blue:T.orange;

// ── COMPONENTS ────────────────────────────────────────────────────────────────
const Divider = () => <div style={{height:1,background:T.border,margin:"0"}}/>;

function Tag({label,color}){
  return <span className="tag" style={{background:color+"22",color,border:`1px solid ${color}44`}}>{label}</span>;
}

function StatPill({icon,value,label}){
  return <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",background:T.card,borderRadius:6,border:`1px solid ${T.border}`}}>
    <span style={{fontSize:16}}>{icon}</span>
    <div>
      <div style={{fontFamily:"'Bebas Neue'",fontSize:18,color:T.text,lineHeight:1}}>{value}</div>
      <div style={{fontSize:10,color:T.muted,textTransform:"uppercase",letterSpacing:"0.06em"}}>{label}</div>
    </div>
  </div>;
}

// ── VIEW 1: PROJECT DASHBOARD ─────────────────────────────────────────────────
function Dashboard({onSelectProject,selectedProject}){
  const total = PROJECTS.length;
  const onTrack = PROJECTS.filter(p=>p.status==="On Track").length;
  const totalBudget = PROJECTS.reduce((s,p)=>s+p.budget,0);
  const totalSpent = PROJECTS.reduce((s,p)=>s+p.spent,0);
  const totalWorkers = PROJECTS.reduce((s,p)=>s+p.workers,0);

  return <div style={{padding:"28px 32px"}}>
    {/* Header */}
    <div className="fade-up" style={{marginBottom:28}}>
      <div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:6}}>
        <h1 style={{fontFamily:"'Bebas Neue'",fontSize:42,letterSpacing:3,color:T.text,lineHeight:1}}>PROJECT DASHBOARD</h1>
        <div style={{height:2,flex:1,background:`linear-gradient(to right, ${T.amber}, transparent)`,alignSelf:"center"}}/>
      </div>
      <p style={{color:T.muted,fontSize:13}}>Active construction portfolio — Nairobi Region · March 2026</p>
    </div>

    {/* Top stats */}
    <div className="fade-up-1" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:28}}>
      {[
        {icon:"🏗️",value:total,label:"Active Projects",accent:T.amber},
        {icon:"✅",value:`${onTrack}/${total}`,label:"On Track",accent:T.green},
        {icon:"💰",value:fmtKES(totalSpent),label:"Total Spent",accent:T.gold},
        {icon:"👷",value:totalWorkers,label:"Workers Deployed",accent:T.blue},
      ].map((s,i)=><div key={i} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"18px 20px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:s.accent}}/>
        <div style={{fontSize:24,marginBottom:8}}>{s.icon}</div>
        <div style={{fontFamily:"'Bebas Neue'",fontSize:32,color:s.accent,lineHeight:1,marginBottom:4}}>{s.value}</div>
        <div style={{fontSize:11,color:T.muted,textTransform:"uppercase",letterSpacing:"0.08em"}}>{s.label}</div>
      </div>)}
    </div>

    {/* Project cards */}
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      {PROJECTS.map((p,i)=>{
        const budgetPct = Math.round((p.spent/p.budget)*100);
        const isSelected = selectedProject?.id===p.id;
        return <div key={p.id} className={`card-hover fade-up-${i+2}`}
          onClick={()=>onSelectProject(isSelected?null:p)}
          style={{background:T.card,border:`1px solid ${isSelected?T.amber:T.border}`,borderRadius:10,overflow:"hidden",transition:"all 0.25s"}}>

          {/* Card top bar */}
          <div style={{height:3,background:`linear-gradient(to right, ${p.progress>80?T.green:p.progress>40?T.amber:T.orange}, transparent)`}}/>

          <div style={{padding:"20px 24px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:5}}>
                  <h2 style={{fontFamily:"'Bebas Neue'",fontSize:22,letterSpacing:1,color:T.text}}>{p.name}</h2>
                  <Tag label={p.status} color={statusColor(p.status)}/>
                  <Tag label={p.type} color={T.steel}/>
                </div>
                <div style={{color:T.muted,fontSize:12}}>📍 {p.location} · 👤 {p.manager} · 📅 {p.start} → {p.end}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'Bebas Neue'",fontSize:38,color:p.progress>80?T.green:p.progress>40?T.amber:T.orange,lineHeight:1}}>{p.progress}%</div>
                <div style={{fontSize:10,color:T.muted,textTransform:"uppercase",letterSpacing:"0.08em"}}>Overall</div>
              </div>
            </div>

            {/* Main progress bar */}
            <div className="prog-bar" style={{marginBottom:14}}>
              <div className="prog-fill" style={{width:`${p.progress}%`,background:`linear-gradient(to right, ${T.amber}, ${T.orange})`}}/>
            </div>

            {/* Phase mini bars */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:16}}>
              {p.phases.map((ph,j)=><div key={j}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:10,color:T.muted}}>{ph.name}</span>
                  <span style={{fontSize:10,color:ph.color,fontWeight:600}}>{ph.pct}%</span>
                </div>
                <div className="prog-bar"><div className="prog-fill" style={{width:`${ph.pct}%`,background:ph.color}}/></div>
              </div>)}
            </div>

            {/* Bottom stats row */}
            <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
              <StatPill icon="💰" value={fmtKES(p.budget)} label="Budget"/>
              <StatPill icon="📊" value={`${budgetPct}%`} label="Spent"/>
              <StatPill icon="👷" value={p.workers} label="Workers"/>
              <StatPill icon="✅" value={`${p.doneTasks}/${p.tasks}`} label="Tasks Done"/>
              <div style={{marginLeft:"auto",color:T.muted,fontSize:12}}>
                Current Phase: <span style={{color:T.amber,fontWeight:600}}>{p.phase}</span>
              </div>
            </div>
          </div>
        </div>;
      })}
    </div>
  </div>;
}

// ── VIEW 2: DAILY PROGRESS LOG ────────────────────────────────────────────────
function DailyLog(){
  const [filter,setFilter]=useState("All");
  const projects = ["All",...new Set(LOGS.map(l=>l.project))];
  const filtered = filter==="All"?LOGS:LOGS.filter(l=>l.project===filter);

  return <div style={{padding:"28px 32px"}}>
    <div className="fade-up" style={{marginBottom:28}}>
      <div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:6}}>
        <h1 style={{fontFamily:"'Bebas Neue'",fontSize:42,letterSpacing:3,color:T.text,lineHeight:1}}>DAILY PROGRESS LOG</h1>
        <div style={{height:2,flex:1,background:`linear-gradient(to right, ${T.orange}, transparent)`,alignSelf:"center"}}/>
      </div>
      <p style={{color:T.muted,fontSize:13}}>Site activity feed — all projects · Updated today</p>
    </div>

    {/* Filter tabs */}
    <div className="fade-up-1" style={{display:"flex",gap:8,marginBottom:24,flexWrap:"wrap"}}>
      {projects.map(pr=><button key={pr} onClick={()=>setFilter(pr)}
        style={{padding:"6px 14px",borderRadius:4,border:`1px solid ${filter===pr?T.amber:T.border}`,background:filter===pr?T.amber+"18":"transparent",color:filter===pr?T.amber:T.muted,cursor:"pointer",fontSize:12,fontWeight:500,fontFamily:"'Outfit'",transition:"all 0.2s"}}>
        {pr}
      </button>)}
    </div>

    {/* Summary bar */}
    <div className="fade-up-2" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:24}}>
      {[
        {label:"Entries Today",value:filtered.filter(l=>l.date==="2026-03-09").length,icon:"📋",color:T.amber},
        {label:"Total Workers Logged",value:filtered.reduce((s,l)=>s+l.workers,0),icon:"👷",color:T.blue},
        {label:"Photos Uploaded",value:filtered.reduce((s,l)=>s+l.photos,0),icon:"📷",color:T.green},
      ].map((s,i)=><div key={i} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"14px 18px",display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:22}}>{s.icon}</span>
        <div>
          <div style={{fontFamily:"'Bebas Neue'",fontSize:26,color:s.color,lineHeight:1}}>{s.value}</div>
          <div style={{fontSize:10,color:T.muted,textTransform:"uppercase",letterSpacing:"0.07em"}}>{s.label}</div>
        </div>
      </div>)}
    </div>

    {/* Log entries */}
    <div style={{display:"flex",flexDirection:"column",gap:12}}>
      {filtered.map((log,i)=><div key={log.id} className={`log-card fade-up-${Math.min(i+3,5)}`}
        style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"20px 24px"}}>

        {/* Log header */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
              <span style={{fontFamily:"'Bebas Neue'",fontSize:16,color:T.amber,letterSpacing:1}}>{log.project}</span>
              <span style={{color:T.dim}}>·</span>
              <span style={{color:T.muted,fontSize:12}}>{log.date}</span>
              <span className="weather-chip">{log.weather} {log.temp}</span>
              <Tag label={log.status} color={logStatusColor(log.status)}/>
            </div>
            <h3 style={{color:T.text,fontSize:15,fontWeight:600}}>{log.title}</h3>
          </div>
          <div style={{display:"flex",gap:8,flexShrink:0}}>
            <div style={{textAlign:"center",padding:"8px 12px",background:T.panel,borderRadius:6,border:`1px solid ${T.border}`}}>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:20,color:T.text,lineHeight:1}}>{log.workers}</div>
              <div style={{fontSize:9,color:T.muted,textTransform:"uppercase"}}>Workers</div>
            </div>
            <div style={{textAlign:"center",padding:"8px 12px",background:T.panel,borderRadius:6,border:`1px solid ${T.border}`}}>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:20,color:T.text,lineHeight:1}}>{log.hours}h</div>
              <div style={{fontSize:9,color:T.muted,textTransform:"uppercase"}}>Hours</div>
            </div>
            <div style={{textAlign:"center",padding:"8px 12px",background:T.panel,borderRadius:6,border:`1px solid ${T.border}`}}>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:20,color:T.text,lineHeight:1}}>{log.photos}</div>
              <div style={{fontSize:9,color:T.muted,textTransform:"uppercase"}}>Photos</div>
            </div>
          </div>
        </div>

        {/* Description */}
        <p style={{color:T.muted,fontSize:13,lineHeight:1.7,marginBottom:14}}>{log.description}</p>

        {/* Activities */}
        <div style={{marginBottom:log.issues?12:0}}>
          <div style={{fontSize:10,color:T.dim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>Activities Completed</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {log.activities.map((a,j)=><span key={j} style={{padding:"3px 10px",borderRadius:3,background:T.panel,border:`1px solid ${T.border}`,color:T.muted,fontSize:11}}>{a}</span>)}
          </div>
        </div>

        {/* Issues */}
        {log.issues&&<div style={{marginTop:12,padding:"10px 14px",background:"#ef444410",border:`1px solid ${T.red}33`,borderRadius:6,display:"flex",alignItems:"flex-start",gap:8}}>
          <span style={{color:T.red,fontSize:14,flexShrink:0}}>⚠️</span>
          <div>
            <div style={{fontSize:10,color:T.red,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:2}}>Issue Logged</div>
            <div style={{fontSize:12,color:"#fca5a5"}}>{log.issues}</div>
          </div>
        </div>}

        {/* Footer */}
        <div style={{marginTop:14,paddingTop:12,borderTop:`1px solid ${T.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:12,color:T.dim}}>Logged by <span style={{color:T.muted,fontWeight:500}}>{log.author}</span></div>
          <button style={{padding:"5px 12px",background:"none",border:`1px solid ${T.border}`,borderRadius:4,color:T.muted,fontSize:11,cursor:"pointer",fontFamily:"'Outfit'"}}>View Photos →</button>
        </div>
      </div>)}
    </div>
  </div>;
}

// ── VIEW 3: PROJECT TIMELINE ──────────────────────────────────────────────────
function Timeline(){
  const [active,setActive]=useState("P001");
  const project = PROJECTS.find(p=>p.id===active);
  const milestones = MILESTONES[active];
  const doneCount = milestones.filter(m=>m.done).length;
  const currentIdx = milestones.findIndex(m=>m.current);

  // Group by phase
  const phases = [...new Set(milestones.map(m=>m.phase))];

  return <div style={{padding:"28px 32px"}}>
    <div className="fade-up" style={{marginBottom:28}}>
      <div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:6}}>
        <h1 style={{fontFamily:"'Bebas Neue'",fontSize:42,letterSpacing:3,color:T.text,lineHeight:1}}>PROJECT TIMELINE</h1>
        <div style={{height:2,flex:1,background:`linear-gradient(to right, ${T.blue}, transparent)`,alignSelf:"center"}}/>
      </div>
      <p style={{color:T.muted,fontSize:13}}>Milestones & phase tracking · Visual schedule overview</p>
    </div>

    {/* Project selector */}
    <div className="fade-up-1" style={{display:"flex",gap:10,marginBottom:24}}>
      {PROJECTS.map(p=><button key={p.id} onClick={()=>setActive(p.id)}
        style={{flex:1,padding:"12px 16px",borderRadius:8,border:`1px solid ${active===p.id?T.amber:T.border}`,background:active===p.id?T.amber+"12":T.card,cursor:"pointer",fontFamily:"'Outfit'",textAlign:"left",transition:"all 0.2s"}}>
        <div style={{fontFamily:"'Bebas Neue'",fontSize:15,letterSpacing:1,color:active===p.id?T.amber:T.text,marginBottom:2}}>{p.name}</div>
        <div style={{fontSize:10,color:T.muted}}>{p.location}</div>
      </button>)}
    </div>

    {/* Project header */}
    <div className="fade-up-2" style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"20px 24px",marginBottom:24,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(to right, ${T.amber}, ${T.orange})`}}/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h2 style={{fontFamily:"'Bebas Neue'",fontSize:26,letterSpacing:1,color:T.text,marginBottom:4}}>{project.name}</h2>
          <div style={{color:T.muted,fontSize:12}}>📅 {project.start} → {project.end} · 👤 {project.manager}</div>
        </div>
        <div style={{display:"flex",gap:16,alignItems:"center"}}>
          <div style={{textAlign:"center"}}>
            <div style={{fontFamily:"'Bebas Neue'",fontSize:32,color:T.amber,lineHeight:1}}>{doneCount}/{milestones.length}</div>
            <div style={{fontSize:10,color:T.muted,textTransform:"uppercase"}}>Milestones Done</div>
          </div>
          <div style={{textAlign:"center"}}>
            <div style={{fontFamily:"'Bebas Neue'",fontSize:32,color:project.status==="Delayed"?T.red:T.green,lineHeight:1}}>{project.status}</div>
            <div style={{fontSize:10,color:T.muted,textTransform:"uppercase"}}>Status</div>
          </div>
        </div>
      </div>
      {/* Timeline strip */}
      <div style={{marginTop:16}}>
        <div style={{display:"flex",gap:2,height:8,borderRadius:4,overflow:"hidden"}}>
          {milestones.map((m,i)=><div key={i} style={{flex:1,background:m.done?T.green:m.current?T.amber:T.border,transition:"background 0.3s"}}/>)}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
          <span style={{fontSize:10,color:T.dim}}>Start</span>
          <span style={{fontSize:10,color:T.amber}}>▲ NOW ({currentIdx+1}/{milestones.length})</span>
          <span style={{fontSize:10,color:T.dim}}>Handover</span>
        </div>
      </div>
    </div>

    {/* Milestones list */}
    <div className="fade-up-3" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,alignItems:"start"}}>
      {/* Left: milestone list */}
      <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"20px 24px"}}>
        <div style={{fontFamily:"'Bebas Neue'",fontSize:16,letterSpacing:2,color:T.muted,marginBottom:16}}>MILESTONE TRACKER</div>
        <div style={{position:"relative"}}>
          {milestones.map((m,i)=><div key={i} className="milestone-line" style={{display:"flex",gap:14,marginBottom:i<milestones.length-1?16:0,paddingBottom:i<milestones.length-1?16:0}}>
            {/* Dot */}
            <div style={{flexShrink:0,width:32,height:32,borderRadius:"50%",
              background:m.done?T.green:m.current?T.amber:T.panel,
              border:`2px solid ${m.done?T.green:m.current?T.amber:T.border}`,
              display:"flex",alignItems:"center",justifyContent:"center",
              boxShadow:m.current?`0 0 12px ${T.amber}66`:m.done?`0 0 8px ${T.green}44`:"none",
              zIndex:1,position:"relative"}}>
              {m.done?<span style={{fontSize:13}}>✓</span>:m.current?<span style={{fontSize:10,color:"#000",fontWeight:700}}>NOW</span>:<span style={{fontSize:10,color:T.dim}}>{i+1}</span>}
            </div>
            {/* Content */}
            <div style={{flex:1,paddingTop:4}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:m.done?T.muted:m.current?T.amber:T.text,textDecoration:m.done?"line-through":"none",marginBottom:2}}>{m.name}</div>
                  <div style={{fontSize:10,color:T.dim}}>{m.phase}</div>
                </div>
                <div style={{fontSize:11,color:m.done?T.green:m.current?T.amber:T.dim,fontWeight:m.current?700:400,flexShrink:0,marginLeft:8}}>{m.date}</div>
              </div>
            </div>
          </div>)}
        </div>
      </div>

      {/* Right: phase breakdown + stats */}
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {/* Phase progress */}
        <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"20px 24px"}}>
          <div style={{fontFamily:"'Bebas Neue'",fontSize:16,letterSpacing:2,color:T.muted,marginBottom:16}}>PHASE COMPLETION</div>
          {project.phases.map((ph,i)=><div key={i} style={{marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontSize:13,fontWeight:500,color:T.text}}>{ph.name}</span>
              <span style={{fontFamily:"'Bebas Neue'",fontSize:16,color:ph.color}}>{ph.pct}%</span>
            </div>
            <div className="prog-bar" style={{height:8}}>
              <div className="prog-fill" style={{width:`${ph.pct}%`,background:ph.pct===100?`linear-gradient(to right,${T.green},#16a34a)`:ph.pct>0?`linear-gradient(to right,${T.amber},${T.orange})`:T.border}}/>
            </div>
          </div>)}
        </div>

        {/* Key dates */}
        <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"20px 24px"}}>
          <div style={{fontFamily:"'Bebas Neue'",fontSize:16,letterSpacing:2,color:T.muted,marginBottom:14}}>KEY DATES</div>
          {[
            {label:"Project Start",date:project.start,icon:"🚀",color:T.blue},
            {label:"Next Milestone",date:milestones.find(m=>!m.done)?.date||"—",icon:"🎯",color:T.amber},
            {label:"Projected End",date:project.end,icon:"🏁",color:project.status==="Delayed"?T.red:T.green},
          ].map((d,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:12,marginBottom:i<2?12:0,paddingBottom:i<2?12:0,borderBottom:i<2?`1px solid ${T.border}`:"none"}}>
            <span style={{fontSize:20}}>{d.icon}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:10,color:T.dim,textTransform:"uppercase",letterSpacing:"0.07em"}}>{d.label}</div>
              <div style={{fontSize:14,fontWeight:600,color:d.color,marginTop:1}}>{d.date}</div>
            </div>
          </div>)}
        </div>

        {/* Budget snapshot */}
        <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"20px 24px"}}>
          <div style={{fontFamily:"'Bebas Neue'",fontSize:16,letterSpacing:2,color:T.muted,marginBottom:14}}>BUDGET SNAPSHOT</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[
              {label:"Allocated",value:fmtKES(project.budget),color:T.text},
              {label:"Spent",value:fmtKES(project.spent),color:T.amber},
              {label:"Remaining",value:fmtKES(project.budget-project.spent),color:T.green},
              {label:"% Used",value:fmtPct(Math.round(project.spent/project.budget*100)),color:T.orange},
            ].map((b,i)=><div key={i} style={{padding:"10px 12px",background:T.panel,borderRadius:6,border:`1px solid ${T.border}`}}>
              <div style={{fontSize:9,color:T.dim,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:3}}>{b.label}</div>
              <div style={{fontFamily:"'Bebas Neue'",fontSize:20,color:b.color,lineHeight:1}}>{b.value}</div>
            </div>)}
          </div>
        </div>
      </div>
    </div>
  </div>;
}

// ── ROOT APP ──────────────────────────────────────────────────────────────────
export default function App(){
  const [view,setView]=useState("dashboard");
  const [selectedProject,setSelectedProject]=useState(null);

  return <>
    <style>{css}</style>
    <div style={{minHeight:"100vh",background:T.bg,display:"flex",flexDirection:"column"}}>

      {/* Top nav */}
      <nav style={{background:T.panel,borderBottom:`1px solid ${T.border}`,padding:"0 32px",display:"flex",alignItems:"center",gap:4,position:"sticky",top:0,zIndex:100}}>
        {/* Logo */}
        <div style={{display:"flex",alignItems:"center",gap:10,marginRight:24,padding:"14px 0"}}>
          <div style={{width:32,height:32,background:`linear-gradient(135deg,${T.amber},${T.orange})`,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16}}>🏗️</div>
          <div>
            <div style={{fontFamily:"'Bebas Neue'",fontSize:18,letterSpacing:3,color:T.text,lineHeight:1}}>BUILDTRACK</div>
            <div style={{fontSize:9,color:T.dim,letterSpacing:"0.1em",textTransform:"uppercase"}}>Construction Manager</div>
          </div>
        </div>

        {/* Nav items */}
        {[
          {k:"dashboard",l:"Dashboard",icon:"⬛"},
          {k:"log",l:"Daily Log",icon:"📋"},
          {k:"timeline",l:"Timeline",icon:"📅"},
        ].map(n=><button key={n.k} className={`nav-btn${view===n.k?" active":""}`} onClick={()=>setView(n.k)} style={{color:view===n.k?"#000":T.muted}}>
          {n.icon} {n.l}
        </button>)}

        {/* Right side */}
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:12}}>
          <div style={{display:"flex",alignItems:"center",gap:6,padding:"5px 10px",background:T.card,borderRadius:4,border:`1px solid ${T.border}`}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:T.green,animation:"pulse 2s infinite"}}/>
            <span style={{fontSize:11,color:T.muted}}>3 projects live</span>
          </div>
          <div style={{width:32,height:32,background:`linear-gradient(135deg,${T.amber}44,${T.orange}44)`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,border:`1px solid ${T.amber}44`}}>H</div>
        </div>
      </nav>

      {/* View content */}
      <div style={{flex:1,overflowY:"auto"}}>
        {view==="dashboard"&&<Dashboard onSelectProject={setSelectedProject} selectedProject={selectedProject}/>}
        {view==="log"&&<DailyLog/>}
        {view==="timeline"&&<Timeline/>}
      </div>

      {/* Bottom bar */}
      <div style={{background:T.panel,borderTop:`1px solid ${T.border}`,padding:"8px 32px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:11,color:T.dim}}>BuildTrack © 2026 — Nairobi, Kenya</span>
        <span style={{fontSize:11,color:T.dim}}>Last sync: Today 10:07 AM</span>
      </div>
    </div>
  </>;
}
