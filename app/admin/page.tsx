'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import KpiCard from '@/components/ui/KpiCard'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { BarChart, LineChart, DonutChart } from '@/components/charts/Charts'
import { adminStats, organizations, allOrgAudits, demoUsers } from '@/lib/data/mockData'
import { useState } from 'react'
import AnimatedNumber from '@/components/ui/AnimatedNumber'

const TABS = ['Overview','Organisations','Users','Audits','Compliance','Industry','Settings']

export default function AdminPage() {
  const [tab, setTab] = useState('Overview')

  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Platform Administration</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">FireShield AI™ — Enterprise Control Panel · {new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm">Export Report</button>
          <button className="btn btn-primary text-sm">+ Register Org</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[var(--border)] mb-6">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${
              tab === t ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >{t}</button>
        ))}
      </div>

      {tab === 'Overview'       && <OverviewTab />}
      {tab === 'Organisations'  && <OrgsTab />}
      {tab === 'Users'          && <UsersTab />}
      {tab === 'Audits'         && <AuditsTab />}
      {tab === 'Compliance'     && <ComplianceTab />}
      {tab === 'Industry'       && <IndustryTab />}
      {tab === 'Settings'       && <SettingsTab />}
    </DashboardLayout>
  )
}

function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* KPI strip — Platform Governance Level */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4">
        <KpiCard label="Total Organisations" value={<AnimatedNumber value={adminStats.totalOrgs} />} sub="Registered on platform" accent="blue" />
        <KpiCard label="Total Facilities" value={<AnimatedNumber value={adminStats.totalFacilities} />} sub="Across 6 states" />
        <KpiCard label="Total Buildings" value={<AnimatedNumber value={adminStats.totalBuildings ?? 50} />} sub="Across all facilities" />
        <KpiCard label="Total Users" value={<AnimatedNumber value={adminStats.totalUsers} />} sub="Active platform users" />
        <KpiCard label="Org Admins" value={<AnimatedNumber value={12} />} sub="Organisation administrators" accent="purple" />
        <KpiCard label="Safety Managers" value={<AnimatedNumber value={28} />} sub="HSE team members" accent="blue" />
        <KpiCard label="Auditors" value={<AnimatedNumber value={34} />} sub="Certified auditors" accent="green" />
        <KpiCard label="Total Audits" value={<AnimatedNumber value={adminStats.totalAudits} />} sub="Conducted this year" accent="amber" />
      </div>

      {/* Second KPI row — Distribution & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* State-wise distribution */}
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-1">State-wise Distribution</h3>
          <p className="text-xs text-[var(--text-muted)] mb-3">Organisations by state</p>
          <div className="space-y-2">
            {[{s:'Karnataka',n:4,c:'#fbbf24'},{s:'Maharashtra',n:3,c:'#60a5fa'},{s:'Delhi NCR',n:2,c:'#34d399'},{s:'Tamil Nadu',n:2,c:'#a78bfa'},{s:'Gujarat',n:1,c:'#f87171'},{s:'Haryana',n:1,c:'#fb923c'}].map(r=>(
              <div key={r.s} className="flex items-center gap-2">
                <span className="text-xs text-[var(--text-muted)] w-24 shrink-0">{r.s}</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full"><div className="h-2 rounded-full" style={{width:`${(r.n/4)*100}%`,background:r.c}}/></div>
                <span className="text-xs font-semibold w-4 text-right">{r.n}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Industry distribution */}
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-1">Industry Distribution</h3>
          <p className="text-xs text-[var(--text-muted)] mb-3">Organisations by sector</p>
          <div className="space-y-2">
            {[{s:'Real Estate',n:3},{s:'IT & Technology',n:2},{s:'Healthcare',n:1},{s:'Retail & Commercial',n:1},{s:'Manufacturing',n:1},{s:'Defence & Govt',n:1},{s:'Ports & Logistics',n:1}].map(r=>(
              <div key={r.s} className="flex items-center justify-between">
                <span className="text-xs text-[var(--text-muted)]">{r.s}</span>
                <div className="flex items-center gap-2"><div className="w-16 h-1.5 bg-slate-100 rounded-full"><div className="h-1.5 rounded-full bg-amber-400" style={{width:`${(r.n/3)*100}%`}}/></div><span className="text-xs font-semibold w-3">{r.n}</span></div>
              </div>
            ))}
          </div>
        </div>
        {/* Recent registrations + notifications */}
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-1">Recent Registrations</h3>
          <p className="text-xs text-[var(--text-muted)] mb-3">Last 30 days</p>
          <div className="space-y-2.5">
            {[
              {name:'Lodha Group',type:'Real Estate',date:'19 Jun 2026',state:'Maharashtra'},
              {name:'HDFC Bank HQ',type:'BFSI',date:'17 Jun 2026',state:'Maharashtra'},
              {name:'Vedanta Aluminium',type:'Manufacturing',date:'14 Jun 2026',state:'Odisha'},
              {name:'AIIMS Bhopal',type:'Healthcare',date:'11 Jun 2026',state:'MP'},
            ].map(r=>(
              <div key={r.name} className="flex items-start gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center shrink-0 text-[10px] font-bold text-amber-700 mt-0.5">{r.name[0]}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-[var(--text)] truncate">{r.name}</div>
                  <div className="text-[10px] text-[var(--text-muted)]">{r.type} · {r.state} · {r.date}</div>
                </div>
                <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-medium shrink-0">New</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activities + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-3">Recent Activities</h3>
          <div className="space-y-3">
            {[
              {icon:'🏢',text:'Phoenix Group registered Phoenix Mall of Asia — Bengaluru',time:'2 hrs ago',color:'bg-amber-100'},
              {icon:'👤',text:'New Org Admin created for Lodha Group — Ankit Mehta',time:'4 hrs ago',color:'bg-blue-100'},
              {icon:'📋',text:'Audit AUD-202606-1089 submitted by Priya Nair',time:'6 hrs ago',color:'bg-green-100'},
              {icon:'⚠️',text:'NOC expiry alert — L&T Manufacturing Chennai (30 Jul 2026)',time:'8 hrs ago',color:'bg-red-100'},
              {icon:'✅',text:'Brigade Gateway audit approved — Score: 83.6%',time:'1 day ago',color:'bg-purple-100'},
            ].map((a,i)=>(
              <div key={i} className="flex items-start gap-3">
                <div className={`w-7 h-7 rounded-lg ${a.color} flex items-center justify-center text-sm shrink-0`}>{a.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-[var(--text)]">{a.text}</div>
                  <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[var(--text)]">Notifications</h3>
            <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">4 unread</span>
          </div>
          <div className="space-y-3">
            {[
              {icon:'🔴',title:'Critical: NOC Expired',desc:'Prestige Tech Park NOC expired on 30 Jul 2026',time:'Just now',bg:'bg-red-50 border-red-200'},
              {icon:'🟡',title:'Audit Overdue',desc:'DLF Cyber City quarterly inspection 8 days overdue',time:'1 hr ago',bg:'bg-amber-50 border-amber-200'},
              {icon:'🔵',title:'New Organisation',desc:'Lodha Group onboarded — 3 facilities pending setup',time:'4 hrs ago',bg:'bg-blue-50 border-blue-200'},
              {icon:'🟢',title:'Audit Approved',desc:'BEL Electronics annual audit approved — 79.5%',time:'Yesterday',bg:'bg-green-50 border-green-200'},
            ].map((n,i)=>(
              <div key={i} className={`flex items-start gap-2.5 border rounded-lg p-2.5 ${n.bg}`}>
                <span className="text-base">{n.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[var(--text)]">{n.title}</div>
                  <div className="text-[10px] text-[var(--text-muted)]">{n.desc}</div>
                </div>
                <span className="text-[10px] text-[var(--text-muted)] shrink-0">{n.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-[var(--text)]">Monthly Audit Volume</h3>
              <p className="text-xs text-[var(--text-muted)]">FY 2025–26 · All organisations</p>
            </div>
            <select className="text-xs border border-[var(--border)] rounded px-2 py-1 bg-transparent text-[var(--text-muted)]">
              <option>FY 2025–26</option>
              <option>FY 2024–25</option>
            </select>
          </div>
          <BarChart data={adminStats.auditsByMonth} xKey="month" bars={[{ key:'count', label:'Audits', color:'#fbbf24' }]} />
        </div>
        <div className="card flex flex-col items-center justify-center gap-4">
          <h3 className="font-semibold text-[var(--text)] self-start">Platform Health</h3>
          <div className="flex gap-6">
            <ScoreRing score={adminStats.complianceScore} size={88} label="Compliance" />
            <ScoreRing score={adminStats.riskScore} size={88} label="Risk Score" />
            <ScoreRing score={adminStats.readinessScore} size={88} label="NOC Ready" />
          </div>
        </div>
      </div>

      {/* Compliance trend + risk dist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-1">Compliance Trend</h3>
          <p className="text-xs text-[var(--text-muted)] mb-4">6-month rolling average</p>
          <LineChart data={adminStats.complianceTrend} xKey="month" lines={[{ key:'score', label:'Compliance %', color:'#22c55e' }]} />
        </div>
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-1">Risk Distribution</h3>
          <p className="text-xs text-[var(--text-muted)] mb-4">Facilities by risk level</p>
          <DonutChart data={adminStats.riskDist} nameKey="level" valueKey="count" />
        </div>
      </div>
    </div>
  )
}

function OrgsTab() {
  const [search, setSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState('ALL')
  const filtered = organizations.filter(o =>
    (riskFilter === 'ALL' || o.risk === riskFilter) &&
    o.name.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div className="space-y-4">
      <div className="flex gap-3 items-center">
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search organisations…"
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm flex-1 max-w-xs bg-transparent focus:outline-none focus:border-amber-400"
        />
        <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Risk Levels</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <span className="text-sm text-[var(--text-muted)]">{filtered.length} orgs</span>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Organisation</th><th>Industry</th><th>GST</th><th>Facilities</th>
              <th>Compliance</th><th>Risk</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id}>
                <td>
                  <div className="font-medium text-[var(--text)]">{o.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{o.id}</div>
                </td>
                <td>{o.industry}</td>
                <td className="font-mono text-xs">{o.gst}</td>
                <td className="text-center font-medium">{o.facilities}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full max-w-[80px]">
                      <div className="h-1.5 rounded-full" style={{ width:`${o.compliance}%`, background: o.compliance>=85?'#22c55e':o.compliance>=70?'#f59e0b':'#ef4444' }} />
                    </div>
                    <span className="text-sm font-medium">{o.compliance}%</span>
                  </div>
                </td>
                <td><Badge label={o.risk} /></td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost text-xs px-2 py-1">View</button>
                    <button className="btn btn-outline text-xs px-2 py-1">Audit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Users Tab ────────────────────────────────────────────────────────────────
function UsersTab() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const ROLE_LABEL: Record<string,string> = { admin:'Platform Admin', orgadmin:'Org Admin', manager:'Safety Manager', auditor:'Auditor', govt:'Govt Officer' }
  const ROLE_COLOR: Record<string,string> = { admin:'bg-red-100 text-red-700', orgadmin:'bg-purple-100 text-purple-700', manager:'bg-blue-100 text-blue-700', auditor:'bg-indigo-100 text-indigo-700', govt:'bg-green-100 text-green-700' }
  const allUsers = demoUsers ?? []
  const roles = ['ALL','admin','orgadmin','manager','auditor','govt']
  const filtered = allUsers.filter(u =>
    (roleFilter === 'ALL' || u.role === roleFilter) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
  )
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-3 mb-2">
        {(['admin','orgadmin','manager','auditor','govt'] as const).map(r => (
          <div key={r} className={`card text-center py-3 cursor-pointer border-2 ${roleFilter===r?'border-amber-400':'border-transparent'}`} onClick={()=>setRoleFilter(r)}>
            <div className="text-xl font-black text-[var(--text)]">{allUsers.filter(u=>u.role===r).length}</div>
            <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{ROLE_LABEL[r]}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-3 items-center">
        <div className="relative">
          <span className="absolute left-3 top-2.5 text-slate-400 text-xs">🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or email…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-64"/>
        </div>
        <div className="flex gap-1">
          {roles.map(r=>(
            <button key={r} onClick={()=>setRoleFilter(r)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${roleFilter===r?'bg-amber-400 text-slate-900':'border border-[var(--border)] text-[var(--text-muted)] hover:border-amber-400'}`}>
              {r==='ALL'?'All':ROLE_LABEL[r]}
            </button>
          ))}
        </div>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} users</span>
        <button className="btn btn-primary text-sm">+ Add User</button>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead><tr><th>User</th><th>Role</th><th>Organisation</th><th>Email</th><th>Status</th><th>Last Active</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map((u,i) => (
              <tr key={u.email+i}>
                <td>
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${ROLE_COLOR[u.role]?.replace('text-','bg-').split(' ')[0] ?? 'bg-slate-400'}`}>
                      {u.name?.split(' ').map((n:string)=>n[0]).join('').slice(0,2) ?? 'U'}
                    </div>
                    <div>
                      <div className="font-medium text-sm text-[var(--text)]">{u.name}</div>
                      <div className="text-[10px] text-[var(--text-muted)]">{(u as any).employeeId ?? '—'}</div>
                    </div>
                  </div>
                </td>
                <td><span className={`text-xs font-medium px-2 py-0.5 rounded-full ${ROLE_COLOR[u.role]??'bg-slate-100 text-slate-600'}`}>{ROLE_LABEL[u.role]??u.role}</span></td>
                <td className="text-sm text-[var(--text-muted)]">{u.org ?? '—'}</td>
                <td className="text-xs text-[var(--text-muted)] font-mono">{u.email}</td>
                <td><Badge label={(u as any).status ?? 'ACTIVE'} size="sm" /></td>
                <td className="text-xs text-[var(--text-muted)]">{(u as any).lastActive ?? 'Today'}</td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost text-xs px-2 py-1">Edit</button>
                    <button className="btn btn-outline text-xs px-2 py-1 text-red-500 border-red-200">Disable</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── Compliance Tab ────────────────────────────────────────────────────────────
function ComplianceTab() {
  const NBC_SECTIONS = [
    { id:'NBC-4', title:'Means of Escape & Egress', weight:20, avg:81, orgs:[88,79,83,72,91,84,76,78,69,85] },
    { id:'NBC-5', title:'Fire Detection & Alarm',   weight:18, avg:78, orgs:[84,72,80,69,88,81,74,76,65,82] },
    { id:'NBC-6', title:'Sprinkler Systems',         weight:15, avg:75, orgs:[80,68,77,64,85,78,70,73,62,79] },
    { id:'NBC-7', title:'Hydrant & Hose Reels',     weight:15, avg:72, orgs:[78,65,74,61,82,75,67,70,59,76] },
    { id:'NBC-8', title:'Emergency Lighting & Exits',weight:12, avg:84, orgs:[90,77,86,75,93,87,80,83,72,88] },
    { id:'NBC-9', title:'Fire Pumps & Water Supply', weight:10, avg:79, orgs:[85,72,81,68,89,82,75,78,67,83] },
    { id:'NBC-10','title':'Passive Fire Protection', weight:10, avg:68, orgs:[74,61,70,57,78,71,64,67,56,72] },
  ]
  const ORG_NAMES = ['Phoenix','L&T','Infosys','DLF','Brigade','Prestige','Lodha','Tata','BEL','AIIMS']
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:'Platform Compliance', value:`${adminStats.complianceScore}%`, sub:'Weighted average across all orgs', color:'text-green-600' },
          { label:'Orgs Below 75%', value:'3', sub:'Require immediate attention', color:'text-red-600' },
          { label:'NBC Sections Audited', value:'7', sub:'NBC 2016 Part 4 coverage', color:'text-blue-600' },
        ].map(k=>(
          <div key={k.label} className="card">
            <div className={`text-3xl font-black ${k.color}`}>{k.value}</div>
            <div className="text-sm font-semibold text-[var(--text)] mt-1">{k.label}</div>
            <div className="text-xs text-[var(--text-muted)]">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="font-bold text-[var(--text)] mb-1">NBC 2016 Section-wise Compliance — Platform Average</h3>
        <p className="text-xs text-[var(--text-muted)] mb-4">Weighted scores across all registered organisations</p>
        <div className="space-y-3">
          {NBC_SECTIONS.map(s=>(
            <div key={s.id} className="flex items-center gap-3">
              <span className="text-xs font-mono text-slate-400 w-16 shrink-0">{s.id}</span>
              <span className="text-xs text-[var(--text)] flex-1 min-w-0 truncate">{s.title}</span>
              <div className="w-48 h-2 bg-slate-100 rounded-full shrink-0">
                <div className="h-2 rounded-full" style={{width:`${s.avg}%`, background:s.avg>=80?'#22c55e':s.avg>=65?'#f59e0b':'#ef4444'}}/>
              </div>
              <span className={`text-xs font-bold w-8 text-right shrink-0 ${s.avg>=80?'text-green-600':s.avg>=65?'text-amber-600':'text-red-600'}`}>{s.avg}%</span>
              <span className="text-[10px] text-slate-400 w-12 text-right shrink-0">wt {s.weight}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-[var(--border)]">
          <h3 className="font-bold text-[var(--text)]">Organisation × NBC Section Heatmap</h3>
          <p className="text-xs text-[var(--text-muted)]">Compliance % per section — green ≥80, amber 65–79, red &lt;65</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-slate-50">
                <th className="text-left px-4 py-2 text-slate-500 font-semibold w-32">Organisation</th>
                {NBC_SECTIONS.map(s=><th key={s.id} className="px-2 py-2 text-slate-500 font-semibold text-center">{s.id}</th>)}
                <th className="px-3 py-2 text-slate-500 font-semibold text-center">Overall</th>
              </tr>
            </thead>
            <tbody>
              {ORG_NAMES.map((org,oi)=>{
                const scores = NBC_SECTIONS.map(s=>s.orgs[oi])
                const overall = Math.round(scores.reduce((a,b)=>a+b,0)/scores.length)
                return (
                  <tr key={org} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-2 font-medium text-[var(--text)]">{org}</td>
                    {scores.map((sc,si)=>(
                      <td key={si} className="px-2 py-2 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${sc>=80?'bg-green-100 text-green-700':sc>=65?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>{sc}</span>
                      </td>
                    ))}
                    <td className="px-3 py-2 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black ${overall>=80?'bg-green-100 text-green-700':overall>=65?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>{overall}%</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ─── Industry Analytics Tab ───────────────────────────────────────────────────
const INDUSTRY_DATA = [
  { sector:'Real Estate & Malls',  orgs:3, facilities:14, avgFRI:79, avgCompliance:82, avgRisk:74, criticalFindings:12, color:'#fbbf24', icon:'🏬' },
  { sector:'IT & Technology Parks', orgs:2, facilities:8,  avgFRI:85, avgCompliance:88, avgRisk:83, criticalFindings:4,  color:'#60a5fa', icon:'🖥️' },
  { sector:'Healthcare & Hospitals', orgs:1, facilities:3,  avgFRI:72, avgCompliance:76, avgRisk:68, criticalFindings:19, color:'#f87171', icon:'🏥' },
  { sector:'Manufacturing',          orgs:1, facilities:4,  avgFRI:68, avgCompliance:71, avgRisk:62, criticalFindings:28, color:'#a78bfa', icon:'🏭' },
  { sector:'Defence & Government',   orgs:1, facilities:2,  avgFRI:91, avgCompliance:94, avgRisk:90, criticalFindings:1,  color:'#34d399', icon:'🏛️' },
  { sector:'Ports & Logistics',      orgs:1, facilities:3,  avgFRI:65, avgCompliance:68, avgRisk:60, criticalFindings:33, color:'#fb923c', icon:'⚓' },
  { sector:'BFSI & Banking',         orgs:1, facilities:5,  avgFRI:88, avgCompliance:91, avgRisk:87, criticalFindings:3,  color:'#6ee7b7', icon:'🏦' },
]

const NBC_BY_SECTOR = [
  { section:'Means of Escape', realestate:84, it:90, healthcare:71, manufacturing:66, defence:96, ports:61, bfsi:92 },
  { section:'Detection & Alarm', realestate:80, it:87, healthcare:68, manufacturing:63, defence:93, ports:58, bfsi:89 },
  { section:'Sprinkler Systems', realestate:77, it:84, healthcare:65, manufacturing:60, defence:90, ports:55, bfsi:86 },
  { section:'Hydrant System',    realestate:74, it:81, healthcare:62, manufacturing:57, defence:87, ports:52, bfsi:83 },
  { section:'Emergency Lighting',realestate:86, it:92, healthcare:75, manufacturing:70, defence:97, ports:65, bfsi:94 },
]

function IndustryTab() {
  const [selected, setSelected] = useState<string|null>(null)
  const shown = selected ? INDUSTRY_DATA.filter(d=>d.sector===selected) : INDUSTRY_DATA

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-[var(--text)]">Industry-wise Fire Safety Analytics</h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">Sector compliance, risk exposure, and FRI benchmarks across the platform</p>
        </div>
        {selected && <button onClick={()=>setSelected(null)} className="btn btn-outline text-sm">Clear filter</button>}
      </div>

      {/* Sector cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
        {INDUSTRY_DATA.map(d=>(
          <button key={d.sector} onClick={()=>setSelected(selected===d.sector?null:d.sector)}
            className={`card text-left transition-all hover:shadow-md ${selected===d.sector?'ring-2 ring-amber-400 border-amber-400':''}`}>
            <div className="text-2xl mb-2">{d.icon}</div>
            <div className="text-xs font-semibold text-[var(--text)] leading-tight mb-2">{d.sector}</div>
            <div className="flex items-end justify-between">
              <div>
                <div className={`text-2xl font-black ${d.avgCompliance>=85?'text-green-600':d.avgCompliance>=70?'text-amber-600':'text-red-600'}`}>{d.avgCompliance}%</div>
                <div className="text-[9px] text-[var(--text-muted)]">Compliance</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-slate-600">{d.avgFRI}</div>
                <div className="text-[9px] text-[var(--text-muted)]">FRI</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Benchmark table */}
      <div className="card p-0 overflow-hidden">
        <div className="p-4 border-b border-[var(--border)]">
          <h3 className="font-bold text-[var(--text)]">Sector Benchmark Comparison</h3>
        </div>
        <table className="data-table">
          <thead><tr><th>Sector</th><th>Organisations</th><th>Facilities</th><th>Avg FRI</th><th>Compliance</th><th>Risk Score</th><th>Critical Findings</th><th>Status</th></tr></thead>
          <tbody>
            {shown.map(d=>(
              <tr key={d.sector}>
                <td>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{d.icon}</span>
                    <span className="font-medium text-sm text-[var(--text)]">{d.sector}</span>
                  </div>
                </td>
                <td className="text-center font-medium">{d.orgs}</td>
                <td className="text-center font-medium">{d.facilities}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-14 h-1.5 bg-slate-100 rounded-full">
                      <div className="h-1.5 rounded-full" style={{width:`${d.avgFRI}%`,background:d.color}}/>
                    </div>
                    <span className="font-bold text-sm">{d.avgFRI}</span>
                  </div>
                </td>
                <td>
                  <span className={`text-sm font-bold ${d.avgCompliance>=85?'text-green-600':d.avgCompliance>=70?'text-amber-600':'text-red-600'}`}>{d.avgCompliance}%</span>
                </td>
                <td>
                  <span className={`text-sm font-bold ${d.avgRisk>=80?'text-green-600':d.avgRisk>=65?'text-amber-600':'text-red-600'}`}>{d.avgRisk}</span>
                </td>
                <td>
                  <span className={`text-sm font-bold ${d.criticalFindings===0?'text-green-600':d.criticalFindings<=5?'text-amber-600':'text-red-600'}`}>{d.criticalFindings}</span>
                </td>
                <td>
                  <Badge label={d.avgCompliance>=85?'COMPLIANT':d.avgCompliance>=70?'PARTIAL':'AT_RISK'} size="sm"/>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* NBC section by industry */}
      <div className="card">
        <h3 className="font-bold text-[var(--text)] mb-1">NBC 2016 Compliance by Section × Industry</h3>
        <p className="text-xs text-[var(--text-muted)] mb-4">Average compliance per NBC section for each sector</p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left py-2 pr-4 text-slate-500 font-semibold">NBC Section</th>
                {['Real Estate','IT Parks','Healthcare','Manuf.','Defence','Ports','BFSI'].map(h=>(
                  <th key={h} className="px-2 py-2 text-slate-500 font-semibold text-center">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {NBC_BY_SECTOR.map(row=>(
                <tr key={row.section} className="border-t border-slate-100">
                  <td className="py-2 pr-4 font-medium text-[var(--text)]">{row.section}</td>
                  {[row.realestate,row.it,row.healthcare,row.manufacturing,row.defence,row.ports,row.bfsi].map((v,i)=>(
                    <td key={i} className="px-2 py-2 text-center">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${v>=80?'bg-green-100 text-green-700':v>=65?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>{v}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risk exposure by sector */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-bold text-[var(--text)] mb-4">Critical Findings by Sector</h3>
          <div className="space-y-3">
            {[...INDUSTRY_DATA].sort((a,b)=>b.criticalFindings-a.criticalFindings).map(d=>(
              <div key={d.sector} className="flex items-center gap-3">
                <span className="text-base w-6">{d.icon}</span>
                <span className="text-xs text-[var(--text)] flex-1 truncate">{d.sector}</span>
                <div className="w-32 h-2 bg-slate-100 rounded-full">
                  <div className="h-2 rounded-full bg-red-400 rounded-full" style={{width:`${Math.min((d.criticalFindings/33)*100,100)}%`}}/>
                </div>
                <span className={`text-xs font-bold w-6 text-right ${d.criticalFindings>=20?'text-red-600':d.criticalFindings>=10?'text-amber-600':'text-green-600'}`}>{d.criticalFindings}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="font-bold text-[var(--text)] mb-4">Average FRI Score by Sector</h3>
          <div className="space-y-3">
            {[...INDUSTRY_DATA].sort((a,b)=>b.avgFRI-a.avgFRI).map(d=>(
              <div key={d.sector} className="flex items-center gap-3">
                <span className="text-base w-6">{d.icon}</span>
                <span className="text-xs text-[var(--text)] flex-1 truncate">{d.sector}</span>
                <div className="w-32 h-2 bg-slate-100 rounded-full">
                  <div className="h-2 rounded-full" style={{width:`${d.avgFRI}%`, background:d.color}}/>
                </div>
                <span className={`text-xs font-bold w-6 text-right ${d.avgFRI>=80?'text-green-600':d.avgFRI>=65?'text-amber-600':'text-red-600'}`}>{d.avgFRI}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Settings Tab ─────────────────────────────────────────────────────────────
function SettingsTab() {
  return (
    <div className="max-w-2xl space-y-4">
      {[
        { section:'Platform', items:[
          { label:'Platform Name', value:'FireShield AI™', type:'text' },
          { label:'Support Email', value:'support@fireshield.ai', type:'email' },
          { label:'Default Regulation Set', value:'NBC 2016 (National Building Code)', type:'select' },
        ]},
        { section:'Notifications', items:[
          { label:'NOC Expiry Alert (days before)', value:'90', type:'number' },
          { label:'Audit Overdue Alert (days after)', value:'7', type:'number' },
          { label:'Email Digest Frequency', value:'Daily', type:'select' },
        ]},
        { section:'Security', items:[
          { label:'Session Timeout (minutes)', value:'480', type:'number' },
          { label:'Password Policy', value:'Strong (min 8 chars, mixed case)', type:'select' },
          { label:'MFA Enforcement', value:'Optional', type:'select' },
        ]},
      ].map(group=>(
        <div key={group.section} className="card space-y-3">
          <h3 className="font-bold text-[var(--text)] border-b border-[var(--border)] pb-2">{group.section} Settings</h3>
          {group.items.map(item=>(
            <div key={item.label} className="flex items-center gap-4">
              <label className="text-sm text-[var(--text-muted)] w-56 shrink-0">{item.label}</label>
              {item.type === 'select'
                ? <select defaultValue={item.value} className="border border-[var(--border)] rounded-lg px-3 py-1.5 text-sm bg-transparent flex-1 focus:outline-none focus:border-amber-400"><option>{item.value}</option></select>
                : <input type={item.type} defaultValue={item.value} className="border border-[var(--border)] rounded-lg px-3 py-1.5 text-sm bg-transparent flex-1 focus:outline-none focus:border-amber-400"/>
              }
            </div>
          ))}
        </div>
      ))}
      <button className="btn btn-primary">Save Settings</button>
    </div>
  )
}

// ─── Audits Tab ───────────────────────────────────────────────────────────────
function AuditsTab() {
  const [statusFilter, setStatusFilter] = useState('ALL')
  const filtered = allOrgAudits.filter(a => statusFilter === 'ALL' || a.status === statusFilter)
  return (
    <div className="space-y-4">
      <div className="flex gap-3 items-center">
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Statuses</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="APPROVED">Approved</option>
          <option value="OVERDUE">Overdue</option>
        </select>
        <span className="text-sm text-[var(--text-muted)]">{filtered.length} audits</span>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr><th>Audit No</th><th>Facility</th><th>Organisation</th><th>Type</th><th>Status</th><th>Progress</th><th>Score</th><th>Auditor</th></tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id}>
                <td className="font-mono text-xs font-medium text-blue-600">{a.no}</td>
                <td>
                  <div className="font-medium text-sm text-[var(--text)]">{a.facility}</div>
                  <div className="text-xs text-[var(--text-muted)]">{a.date}</div>
                </td>
                <td className="text-sm">{a.org}</td>
                <td className="text-xs text-[var(--text-muted)]">{a.type}</td>
                <td><Badge label={a.status} /></td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full">
                      <div className="h-1.5 rounded-full bg-amber-400" style={{ width:`${a.total>0?(a.done/a.total)*100:0}%` }} />
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">{a.done}/{a.total}</span>
                  </div>
                </td>
                <td className="font-semibold text-sm">{a.score > 0 ? `${a.score}%` : '—'}</td>
                <td className="text-sm">{a.auditor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
