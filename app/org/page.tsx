'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import KpiCard from '@/components/ui/KpiCard'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { BarChart } from '@/components/charts/Charts'
import { mockFacilities, mockAudits, mockCAs, facilityDocuments } from '@/lib/data/mockData'
import { useState } from 'react'
import { Building2, Users, FileCheck, AlertTriangle, CheckCircle, Clock, Plus, Download, Eye } from 'lucide-react'

const PHOENIX = mockFacilities.filter(f => f.org === 'Phoenix Group')
const ORG_AUDITS = mockAudits
const ORG_CAS = mockCAs.filter(c => PHOENIX.some(f => f.id === c.facilityId))
const FRI_DATA = PHOENIX.slice(0, 5).map(f => ({ name: f.name.replace('Phoenix ', '').replace(' Bengaluru', ''), fri: f.fri }))

const TABS = ['Overview', 'Facilities', 'Team', 'Audits', 'Documents', 'Equipment']

const TEAM = [
  { name: 'Arjun Sharma',    role: 'Safety Manager', facility: 'Phoenix Marketcity Bengaluru', status: 'ACTIVE',   email: 'arjun.sharma@phoenix.com',   exp: '8 yrs', qual: 'B.E. Fire, NEBOSH' },
  { name: 'Kavitha Nair',    role: 'Safety Manager', facility: 'Mall of Asia Bengaluru',       status: 'ACTIVE',   email: 'kavitha.nair@phoenix.com',   exp: '6 yrs', qual: 'M.Tech Safety'    },
  { name: 'Meera Pillai',    role: 'Safety Manager', facility: 'Phoenix Marketcity Pune',      status: 'ACTIVE',   email: 'meera.pillai@phoenix.com',   exp: '5 yrs', qual: 'NEBOSH, IOSH'    },
  { name: 'Sanjay Reddy',    role: 'Safety Manager', facility: 'Palladium Mumbai',             status: 'ACTIVE',   email: 'sanjay.reddy@phoenix.com',   exp: '7 yrs', qual: 'B.E. Fire'       },
  { name: 'Rohit Verma',     role: 'Safety Manager', facility: 'Citadel Indore',               status: 'ACTIVE',   email: 'rohit.verma@phoenix.com',    exp: '4 yrs', qual: 'Diploma Fire'    },
  { name: 'Priya Nair',      role: 'Auditor',        facility: 'All Phoenix Facilities',       status: 'ACTIVE',   email: 'priya.nair@auditcorp.in',    exp: '9 yrs', qual: 'B.E. Fire, ISO 9001 LA' },
  { name: 'Mohammed Irfan',  role: 'Auditor',        facility: 'Phoenix Marketcity Bengaluru', status: 'ACTIVE',   email: 'irfan.m@auditcorp.in',       exp: '5 yrs', qual: 'Diploma Fire'    },
  { name: 'Deepa Rajan',     role: 'Auditor',        facility: 'Phoenix Marketcity Pune',      status: 'ACTIVE',   email: 'deepa.rajan@auditcorp.in',   exp: '4 yrs', qual: 'B.Sc Safety'     },
  { name: 'Amol Patil',      role: 'Auditor',        facility: 'Palladium Mumbai',             status: 'ON_LEAVE', email: 'amol.patil@auditcorp.in',    exp: '3 yrs', qual: 'Diploma Fire'    },
  { name: 'Sumit Gupta',     role: 'Auditor',        facility: 'Citadel Indore',               status: 'ACTIVE',   email: 'sumit.gupta@auditcorp.in',   exp: '2 yrs', qual: 'B.E. Safety'     },
]

const EQUIPMENT = [
  { name: 'Fire Extinguisher (ABC)', facility: 'Phoenix Marketcity Bengaluru', qty: 248, lastService: '15 Mar 2026', nextService: '15 Mar 2027', status: 'OK' },
  { name: 'Hydrant Hose Reel',       facility: 'Phoenix Marketcity Bengaluru', qty: 42,  lastService: '10 Jan 2026', nextService: '10 Jan 2027', status: 'OK' },
  { name: 'Sprinkler Heads',         facility: 'Phoenix Marketcity Bengaluru', qty: 1840,lastService: '12 Apr 2026', nextService: '12 Apr 2027', status: 'OK' },
  { name: 'Smoke Detector',          facility: 'Phoenix Marketcity Bengaluru', qty: 386, lastService: '01 Feb 2026', nextService: '01 Feb 2027', status: 'OK' },
  { name: 'Emergency Light',         facility: 'Phoenix Marketcity Pune',      qty: 124, lastService: '05 Apr 2026', nextService: '05 Apr 2027', status: 'WARNING' },
  { name: 'Fire Alarm Panel',        facility: 'Mall of Asia Bengaluru',       qty: 4,   lastService: '20 Mar 2026', nextService: '20 Mar 2027', status: 'WARNING' },
  { name: 'Fire Pump (Electric)',     facility: 'Palladium Mumbai',             qty: 2,   lastService: '28 Feb 2026', nextService: '28 Feb 2027', status: 'OK' },
  { name: 'Diesel Pump (Standby)',    facility: 'Palladium Mumbai',             qty: 1,   lastService: '28 Feb 2026', nextService: '28 Feb 2027', status: 'OK' },
]

export default function OrgPage() {
  const [tab, setTab] = useState('Overview')
  const [showCreateUser, setShowCreateUser] = useState(false)

  const openCAs = ORG_CAS.filter(c => c.status === 'OPEN' || c.status === 'IN_PROGRESS').length
  const critCAs = ORG_CAS.filter(c => c.severity === 'CRITICAL' && c.status === 'OPEN').length
  const avgCompliance = Math.round(PHOENIX.reduce((s, f) => s + f.compliance, 0) / PHOENIX.length)
  const expiringNOC = PHOENIX.filter(f => f.noc === 'Expiring' || f.noc === 'Expired').length
  const auditsDone = ORG_AUDITS.filter(a => a.status === 'APPROVED').length
  const auditsPending = ORG_AUDITS.filter(a => a.status === 'SCHEDULED' || a.status === 'IN_PROGRESS').length
  const expiredDocs = facilityDocuments.filter(d => d.status === 'EXPIRED').length

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-1">Organisation Admin · Phoenix Group</div>
          <h1 className="text-xl font-bold text-[var(--text)]">Organisation Dashboard</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Retail & Commercial · GST: 29AACCP1234M1Z5 · CIN: U74999KA2003PLC032564</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm flex items-center gap-1.5"><Download size={13}/>Export Report</button>
          <button onClick={() => setShowCreateUser(true)} className="btn btn-outline text-sm flex items-center gap-1.5"><Plus size={13}/>Create User</button>
          <button className="btn btn-primary text-sm flex items-center gap-1.5"><Plus size={13}/>Schedule Audit</button>
        </div>
      </div>

      {/* Org info strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          {icon:'🏢',label:'Registered Address',val:'Nesco IT Park, Goregaon, Mumbai, Maharashtra — 400063'},
          {icon:'🌐',label:'Industry Type',val:'Retail & Commercial · Regional Shopping Centre'},
          {icon:'📞',label:'Emergency Contact',val:'+91 22 6789 1234 · Vikram Mehta (Safety Head)'},
          {icon:'📋',label:'Authorised Rep.',val:'Shishir Shrivastava, MD & CEO, Phoenix Mills Ltd.'},
        ].map(item=>(
          <div key={item.label} className="card py-3 px-4">
            <div className="text-base mb-1">{item.icon}</div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-0.5">{item.label}</div>
            <div className="text-xs text-[var(--text)] font-medium leading-snug">{item.val}</div>
          </div>
        ))}
      </div>

      {expiringNOC > 0 && (
        <div className="mb-5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3">
          <AlertTriangle size={16} className="text-red-500 shrink-0"/>
          <div className="text-sm text-red-800"><strong>{expiringNOC} facilities</strong> have NOC expiring or expired. Initiate renewal immediately.</div>
          <button className="ml-auto text-xs bg-red-500 text-white px-3 py-1.5 rounded-lg font-medium shrink-0">Initiate Renewal</button>
        </div>
      )}
      {expiredDocs > 0 && (
        <div className="mb-5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-3">
          <FileCheck size={16} className="text-amber-500 shrink-0"/>
          <div className="text-sm text-amber-800"><strong>{expiredDocs} document{expiredDocs>1?'s':''}</strong> have expired and need to be renewed. Upload updated certificates.</div>
          <button className="ml-auto text-xs bg-amber-500 text-white px-3 py-1.5 rounded-lg font-medium shrink-0">View Documents</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[var(--border)] mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px shrink-0 ${
              tab === t ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}>{t}</button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {tab === 'Overview' && (
        <div className="space-y-6">
          {/* KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <KpiCard label="Avg Compliance" value={`${avgCompliance}%`} accent="green" trend={{ dir: 'up', val: '+2% vs last quarter' }} />
            <KpiCard label="Facilities" value={PHOENIX.length} sub="Active · Phoenix Group" />
            <KpiCard label="Buildings" value={8} sub="Across all facilities" />
            <KpiCard label="Team Members" value={TEAM.length} sub={`${TEAM.filter(t=>t.role==='Safety Manager').length} Mgrs + ${TEAM.filter(t=>t.role==='Auditor').length} Auditors`} />
            <KpiCard label="Open CAPAs" value={openCAs} accent="amber" sub={`${critCAs} critical`} />
            <KpiCard label="NOC Expiring" value={expiringNOC} accent="red" sub="Immediate action needed" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="card text-center py-4">
              <CheckCircle size={20} className="text-green-500 mx-auto mb-1"/>
              <div className="text-2xl font-black text-[var(--text)]">{auditsDone}</div>
              <div className="text-xs text-[var(--text-muted)]">Audits Completed</div>
            </div>
            <div className="card text-center py-4">
              <Clock size={20} className="text-amber-500 mx-auto mb-1"/>
              <div className="text-2xl font-black text-[var(--text)]">{auditsPending}</div>
              <div className="text-xs text-[var(--text-muted)]">Audits Pending</div>
            </div>
            <div className="card text-center py-4">
              <FileCheck size={20} className="text-blue-500 mx-auto mb-1"/>
              <div className="text-2xl font-black text-[var(--text)]">{facilityDocuments.filter(d=>d.status==='VALID').length}</div>
              <div className="text-xs text-[var(--text-muted)]">Valid Documents</div>
            </div>
            <div className="card text-center py-4">
              <AlertTriangle size={20} className="text-red-500 mx-auto mb-1"/>
              <div className="text-2xl font-black text-[var(--text)]">{expiredDocs}</div>
              <div className="text-xs text-[var(--text-muted)]">Expired Docs</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">FRI Scores by Facility</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">Fire Readiness Index · June 2026</p>
              <BarChart data={FRI_DATA} xKey="name" bars={[{ key: 'fri', label: 'FRI Score', color: '#fbbf24' }]} />
            </div>
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-3">Facility Status</h3>
              <div className="space-y-2">
                {PHOENIX.map(f => (
                  <div key={f.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer">
                    <ScoreRing score={f.fri} size={40} strokeWidth={5} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-[var(--text)] truncate">{f.name}</div>
                      <div className="text-xs text-[var(--text-muted)]">{f.city} · {f.type}</div>
                    </div>
                    <Badge label={f.noc === 'Valid' ? 'VALID' : f.noc === 'Expiring' ? 'EXPIRING' : 'EXPIRED'} size="sm" />
                    <Badge label={f.risk} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="card">
            <h3 className="font-semibold text-[var(--text)] mb-3">Recent Activities</h3>
            <div className="space-y-3">
              {[
                { icon: '📋', text: 'Audit AUD-202606-1089 in progress — Phoenix Bengaluru · 43% complete', time: '2 hrs ago', color: 'bg-blue-100' },
                { icon: '⚠️', text: 'CRITICAL: Exit staircase obstruction found — B2 car park, Phoenix Bengaluru', time: '3 hrs ago', color: 'bg-red-100' },
                { icon: '✅', text: 'Citadel Indore audit approved — Score: 88.1% · Self Audit', time: '1 day ago', color: 'bg-green-100' },
                { icon: '📄', text: 'Electrical Safety Certificate expired — Phoenix Bengaluru · Upload renewal', time: '2 days ago', color: 'bg-amber-100' },
                { icon: '👤', text: 'New auditor Deepa Rajan assigned to Phoenix Marketcity Pune', time: '3 days ago', color: 'bg-purple-100' },
              ].map((a, i) => (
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
        </div>
      )}

      {/* FACILITIES TAB */}
      {tab === 'Facilities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {PHOENIX.map(f => (
            <div key={f.id} className="card hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0 mr-2">
                  <div className="font-semibold text-[var(--text)]">{f.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{f.city}, {f.state} · {f.type}</div>
                </div>
                <ScoreRing score={f.fri} size={52} strokeWidth={6} />
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <div><span className="text-[var(--text-muted)]">Floors: </span><span className="font-medium">{f.floors}F + {f.basements}B</span></div>
                <div><span className="text-[var(--text-muted)]">Area: </span><span className="font-medium">{f.area}</span></div>
                <div><span className="text-[var(--text-muted)]">Occupancy: </span><span className="font-medium">{f.occupancy.toLocaleString()}</span></div>
                <div><span className="text-[var(--text-muted)]">NOC Exp: </span><span className="font-medium">{f.nocExpiry}</span></div>
                <div><span className="text-[var(--text-muted)]">Facility Head: </span><span className="font-medium">{f.head}</span></div>
                <div><span className="text-[var(--text-muted)]">Coordinator: </span><span className="font-medium">{f.coordinator}</span></div>
              </div>
              <div className="flex gap-1.5 mb-3">
                <Badge label={f.noc === 'Valid' ? 'NOC VALID' : f.noc === 'Expiring' ? 'NOC EXPIRING' : 'NOC EXPIRED'} size="sm" />
                <Badge label={f.risk} size="sm" />
              </div>
              <div className="flex gap-2">
                <button className="btn btn-ghost text-xs flex-1 py-1.5 flex items-center justify-center gap-1"><Eye size={11}/>View</button>
                <button className="btn btn-outline text-xs flex-1 py-1.5">Schedule Audit</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TEAM TAB */}
      {tab === 'Team' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-[var(--text-muted)]">{TEAM.length} members · Phoenix Group</div>
            <button onClick={() => setShowCreateUser(true)} className="btn btn-primary text-sm flex items-center gap-1.5"><Plus size={13}/>Create User</button>
          </div>
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead>
                <tr><th>Name</th><th>Role</th><th>Facility</th><th>Qualification</th><th>Experience</th><th>Status</th><th>Email</th></tr>
              </thead>
              <tbody>
                {TEAM.map((m, i) => (
                  <tr key={i}>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white ${m.role==='Auditor'?'bg-indigo-500':'bg-blue-500'}`}>{m.name.split(' ').map(n=>n[0]).join('')}</div>
                        <span className="font-medium text-[var(--text)] text-sm">{m.name}</span>
                      </div>
                    </td>
                    <td><span className={`text-xs font-medium px-2 py-0.5 rounded-full ${m.role === 'Auditor' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'}`}>{m.role}</span></td>
                    <td className="text-sm text-[var(--text-muted)] max-w-[160px] truncate">{m.facility}</td>
                    <td className="text-xs text-[var(--text-muted)]">{m.qual}</td>
                    <td className="text-xs text-center">{m.exp}</td>
                    <td><Badge label={m.status} size="sm" /></td>
                    <td className="text-xs text-[var(--text-muted)]">{m.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AUDITS TAB */}
      {tab === 'Audits' && (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>Audit No</th><th>Facility</th><th>Type</th><th>Status</th><th>Date</th><th>Progress</th><th>Score</th><th>Auditor</th></tr>
            </thead>
            <tbody>
              {ORG_AUDITS.map(a => (
                <tr key={a.id}>
                  <td className="font-mono text-xs text-blue-600 font-medium">{a.no}</td>
                  <td className="font-medium text-sm text-[var(--text)]">{a.facility}</td>
                  <td className="text-xs text-[var(--text-muted)]">{a.type}</td>
                  <td><Badge label={a.status} size="sm" /></td>
                  <td className="text-sm">{a.date}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full"><div className="h-1.5 rounded-full bg-amber-400" style={{ width: `${a.total > 0 ? (a.done / a.total) * 100 : 0}%` }} /></div>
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
      )}

      {/* DOCUMENTS TAB */}
      {tab === 'Documents' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4 mb-2">
            <div className="card text-center py-4"><div className="text-2xl font-black text-green-600">{facilityDocuments.filter(d=>d.status==='VALID').length}</div><div className="text-xs text-[var(--text-muted)]">Valid</div></div>
            <div className="card text-center py-4"><div className="text-2xl font-black text-red-500">{facilityDocuments.filter(d=>d.status==='EXPIRED').length}</div><div className="text-xs text-[var(--text-muted)]">Expired</div></div>
            <div className="card text-center py-4"><div className="text-2xl font-black text-amber-500">2</div><div className="text-xs text-[var(--text-muted)]">Pending Upload</div></div>
          </div>
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead><tr><th>Document</th><th>Type</th><th>Uploaded</th><th>Expiry</th><th>Size</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {facilityDocuments.map(d=>(
                  <tr key={d.id}>
                    <td><div className="font-medium text-sm text-[var(--text)]">{d.name}</div><div className="text-xs text-[var(--text-muted)]">{d.facility}</div></td>
                    <td><span className={`text-xs font-mono px-1.5 py-0.5 rounded font-medium ${d.type==='CAD'?'bg-blue-100 text-blue-700':d.type==='BIM'?'bg-purple-100 text-purple-700':'bg-slate-100 text-slate-600'}`}>{d.type}</span></td>
                    <td className="text-xs">{d.uploaded}</td>
                    <td className="text-xs">{d.expiry}</td>
                    <td className="text-xs">{d.size}</td>
                    <td><Badge label={d.status} size="sm"/></td>
                    <td>
                      <div className="flex gap-1">
                        <button className="btn btn-ghost text-xs px-2 py-1">Preview</button>
                        {d.status==='EXPIRED'&&<button className="btn btn-outline text-xs px-2 py-1 text-red-600 border-red-200">Renew</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EQUIPMENT TAB */}
      {tab === 'Equipment' && (
        <div className="space-y-4">
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead><tr><th>Equipment</th><th>Facility</th><th>Qty</th><th>Last Service</th><th>Next Service</th><th>Status</th></tr></thead>
              <tbody>
                {EQUIPMENT.map((e,i)=>(
                  <tr key={i}>
                    <td className="font-medium text-sm text-[var(--text)]">{e.name}</td>
                    <td className="text-xs text-[var(--text-muted)]">{e.facility}</td>
                    <td className="text-center font-semibold">{e.qty.toLocaleString()}</td>
                    <td className="text-xs">{e.lastService}</td>
                    <td className="text-xs">{e.nextService}</td>
                    <td><span className={`text-xs font-medium px-2 py-0.5 rounded-full ${e.status==='OK'?'bg-green-100 text-green-700':'bg-amber-100 text-amber-700'}`}>{e.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create User Modal */}
      {showCreateUser && <CreateUserModal onClose={() => setShowCreateUser(false)} />}
    </DashboardLayout>
  )
}

// ─── Create User Modal ────────────────────────────────────────────────────────
function CreateUserModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<Record<string, string>>({ role: 'Safety Manager', assignmentType: 'single' })
  const [done, setDone] = useState(false)
  const f = (k: string) => form[k] ?? ''
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))
  const PHOENIX_FACILITIES = PHOENIX.map(p => p.name)

  if (done) return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><Users size={24} className="text-green-600" /></div>
        <h3 className="font-bold text-lg mb-2">User Created</h3>
        <p className="text-slate-500 text-sm mb-6">{f('name') || 'The user'} has been created as <strong>{f('role')}</strong>. Login credentials have been sent to {f('email') || 'their email'}.</p>
        <button onClick={onClose} className="btn btn-primary w-full">Done</button>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-slate-900 rounded-t-2xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center"><Users size={15} className="text-slate-900" /></div>
            <div className="text-white font-bold text-sm">Create Team Member</div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">✕</button>
        </div>

        <div className="p-6 space-y-4">
          {/* Role selection */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-2">Role *</label>
            <div className="flex gap-2">
              {['Safety Manager', 'Auditor'].map(r => (
                <button key={r} onClick={() => set('role', r)}
                  className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors ${f('role') === r ? 'bg-amber-400 border-amber-400 text-slate-900' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div><label className="text-xs font-semibold text-slate-600 block mb-1">Full Name *</label><input value={f('name')} onChange={e => set('name', e.target.value)} placeholder="e.g. Anand Krishnan" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" /></div>
            <div><label className="text-xs font-semibold text-slate-600 block mb-1">Employee ID *</label><input value={f('empId')} onChange={e => set('empId', e.target.value)} placeholder="e.g. PHX-2026-0142" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" /></div>
            <div><label className="text-xs font-semibold text-slate-600 block mb-1">Designation</label><input value={f('desig')} onChange={e => set('desig', e.target.value)} placeholder="e.g. Fire Safety Officer" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" /></div>
            <div><label className="text-xs font-semibold text-slate-600 block mb-1">Department</label><input value={f('dept')} onChange={e => set('dept', e.target.value)} placeholder="e.g. HSE & Compliance" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" /></div>
            <div><label className="text-xs font-semibold text-slate-600 block mb-1">Email *</label><input type="email" value={f('email')} onChange={e => set('email', e.target.value)} placeholder="name@phoenix.com" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" /></div>
            <div><label className="text-xs font-semibold text-slate-600 block mb-1">Mobile Number *</label><input value={f('mobile')} onChange={e => set('mobile', e.target.value)} placeholder="+91 98xxxxxxxx" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" /></div>
            <div><label className="text-xs font-semibold text-slate-600 block mb-1">Qualifications</label><input value={f('qual')} onChange={e => set('qual', e.target.value)} placeholder="e.g. NEBOSH, B.E. Fire" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" /></div>
            <div><label className="text-xs font-semibold text-slate-600 block mb-1">Experience</label><input value={f('exp')} onChange={e => set('exp', e.target.value)} placeholder="e.g. 5 years" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" /></div>
          </div>

          {/* Facility assignment */}
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-2">Facility Assignment *</label>
            <div className="flex gap-2 mb-3">
              {['single', 'multi'].map(t => (
                <button key={t} onClick={() => set('assignmentType', t)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${f('assignmentType') === t ? 'bg-amber-400 border-amber-400 text-slate-900' : 'border-slate-200 text-slate-600'}`}>
                  {t === 'single' ? 'Single Facility' : 'Multi-Facility'}
                </button>
              ))}
            </div>
            {f('assignmentType') === 'single' ? (
              <select value={f('facility')} onChange={e => set('facility', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 bg-white">
                <option value="">Select facility</option>
                {PHOENIX_FACILITIES.map(fac => <option key={fac}>{fac}</option>)}
              </select>
            ) : (
              <div className="space-y-1.5">
                {PHOENIX_FACILITIES.map(fac => (
                  <label key={fac} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                    <input type="checkbox" className="w-3.5 h-3.5 accent-amber-500" />
                    {fac}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button onClick={() => setDone(true)} className="btn btn-primary flex-1">Create User</button>
          <button onClick={onClose} className="btn btn-outline flex-1">Cancel</button>
        </div>
      </div>
    </div>
  )
}
