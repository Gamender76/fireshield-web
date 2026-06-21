'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import KpiCard from '@/components/ui/KpiCard'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { BarChart, LineChart } from '@/components/charts/Charts'
import { useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const OFFICER = { name:'A.K. Sharma', jurisdiction:'Bengaluru Urban', state:'Karnataka', dept:'Karnataka State Fire & Emergency Services' }

const BUILDINGS = [
  { id:'BNG001', name:'Phoenix Marketcity', type:'Shopping Mall',   zone:'Whitefield',     fri:82.1, noc:'Valid',    nocExp:'27 Mar 2027', floors:4, occupancy:35000, risk:'HIGH',   lastInsp:'12 Jun 2026' },
  { id:'BNG002', name:'Prestige Tech Park', type:'IT Park',         zone:'Sarjapur Road',  fri:85.8, noc:'Expiring', nocExp:'30 Jul 2026', floors:12,occupancy:8000,  risk:'MEDIUM', lastInsp:'02 May 2026' },
  { id:'BNG003', name:'UB City',            type:'Mixed Use',       zone:'CBD',            fri:91.2, noc:'Valid',    nocExp:'01 Mar 2027', floors:13,occupancy:12000, risk:'LOW',    lastInsp:'20 May 2026' },
  { id:'BNG004', name:'Forum Mall',         type:'Shopping Mall',   zone:'Koramangala',    fri:77.3, noc:'Valid',    nocExp:'15 Jan 2027', floors:5, occupancy:25000, risk:'HIGH',   lastInsp:'05 Jun 2026' },
  { id:'BNG005', name:'Manyata Tech Park',  type:'IT Park',         zone:'Hebbal',         fri:88.6, noc:'Valid',    nocExp:'20 Nov 2026', floors:8, occupancy:40000, risk:'MEDIUM', lastInsp:'18 May 2026' },
  { id:'BNG006', name:'Manipal Hospital',   type:'Hospital',        zone:'Old Airport Road',fri:93.4, noc:'Valid',   nocExp:'10 Apr 2027', floors:10,occupancy:2000,  risk:'HIGH',   lastInsp:'01 Jun 2026' },
  { id:'BNG007', name:'BEL Complex',        type:'Manufacturing',   zone:'Jalahalli',      fri:79.5, noc:'Valid',    nocExp:'01 Mar 2027', floors:5, occupancy:6000,  risk:'MEDIUM', lastInsp:'05 Jun 2026' },
  { id:'BNG008', name:'Gopalan Mall',       type:'Shopping Mall',   zone:'Banashankari',   fri:68.2, noc:'Expired',  nocExp:'01 May 2026', floors:4, occupancy:18000, risk:'HIGH',   lastInsp:'10 Apr 2026' },
  { id:'BNG009', name:'Embassy Manyata',    type:'IT Campus',       zone:'Hebbal',         fri:90.1, noc:'Valid',    nocExp:'30 Sep 2026', floors:12,occupancy:30000, risk:'LOW',    lastInsp:'25 May 2026' },
  { id:'BNG010', name:'Orion Mall',         type:'Shopping Mall',   zone:'Rajajinagar',    fri:74.8, noc:'Valid',    nocExp:'30 Aug 2026', floors:5, occupancy:22000, risk:'HIGH',   lastInsp:'08 Jun 2026' },
]

const SUBMISSIONS = [
  { no:'AUD-202606-1089', org:'Phoenix Group',     facility:'Phoenix Marketcity', date:'14 Jun 2026', score:78.4, type:'Fire Safety Audit',    status:'PENDING'  },
  { no:'AUD-202606-2015', org:'Apollo Hospitals',  facility:'Apollo Chennai',     date:'12 Jun 2026', score:88.7, type:'NABH Compliance Audit', status:'APPROVED' },
  { no:'AUD-202606-1096', org:'Phoenix Group',     facility:'Mall of Asia',       date:'14 Jun 2026', score:81.5, type:'Fire Safety Audit',    status:'PENDING'  },
  { no:'AUD-202605-3022', org:'Infosys Limited',   facility:'Infosys Mysuru',     date:'09 Jun 2026', score:84.3, type:'Annual Fire Audit',    status:'RETURNED' },
  { no:'AUD-202606-4011', org:'DLF Limited',       facility:'DLF Cyber City',     date:'11 Jun 2026', score:61.2, type:'Quarterly Inspection', status:'PENDING'  },
  { no:'AUD-202606-5009', org:'Prestige Group',    facility:'Prestige Tech Park', date:'13 Jun 2026', score:85.8, type:'NOC Renewal Audit',    status:'APPROVED' },
]

const ZONE_DATA = [
  { zone:'Whitefield',     score:76 },{ zone:'Koramangala', score:82 },{ zone:'Hebbal',       score:87 },
  { zone:'CBD',            score:90 },{ zone:'Sarjapur Road',score:78 },{ zone:'Rajajinagar', score:71 },
  { zone:'Jayanagar',      score:85 },{ zone:'Yelahanka',    score:68 },{ zone:'Jalahalli',   score:79 },{ zone:'Bommanahalli',score:74 },
]

const NOC_TREND = [
  { month:'Jan',issued:12 },{ month:'Feb',issued:18 },{ month:'Mar',issued:22 },
  { month:'Apr',issued:15 },{ month:'May',issued:20 },{ month:'Jun',issued:17 },
]

const TABS = ['Overview','Buildings','NOC Tracker','Submissions','Analytics']

export default function GovtPage() {
  const [tab, setTab] = useState('Overview')
  const [search, setSearch] = useState('')
  const [noticeModal, setNoticeModal] = useState<string | null>(null)
  const [approveId, setApproveId] = useState<string | null>(null)

  const filteredBuildings = BUILDINGS.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.zone.toLowerCase().includes(search.toLowerCase())
  )

  const expired = BUILDINGS.filter(b => b.noc === 'Expired').length
  const expiring = BUILDINGS.filter(b => b.noc === 'Expiring').length
  const highRisk = BUILDINGS.filter(b => b.risk === 'HIGH').length

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-1">{OFFICER.dept} · {OFFICER.jurisdiction}</div>
          <h1 className="text-xl font-bold text-[var(--text)]">Government Jurisdiction Dashboard</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Shri {OFFICER.name} · IFoS · {OFFICER.state}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm">Download Report</button>
          <button className="btn btn-danger text-sm">Issue Circular</button>
        </div>
      </div>

      {(expired > 0 || expiring > 0) && (
        <div className="mb-5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3">
          <span className="text-red-500 text-lg">🚨</span>
          <div className="text-sm text-red-800">
            <strong>{expired} NOC Expired</strong> and <strong>{expiring} NOC Expiring</strong> in Bengaluru Urban. Enforcement action may be required.
          </div>
        </div>
      )}

      <div className="flex gap-1 border-b border-[var(--border)] mb-6">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${
              tab === t ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}>{t}</button>
        ))}
      </div>

      {tab === 'Overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard label="Total Buildings" value={BUILDINGS.length} sub={`${OFFICER.jurisdiction}`} />
            <KpiCard label="NOC Expired" value={expired} accent="red" sub="Immediate enforcement" />
            <KpiCard label="NOC Expiring" value={expiring} accent="amber" sub="Within 90 days" />
            <KpiCard label="High Risk" value={highRisk} accent="red" sub="Priority inspection" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">Compliance by Zone</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">Average FRI — Bengaluru Urban zones</p>
              <BarChart data={ZONE_DATA} xKey="zone" bars={[{ key:'score', label:'Avg FRI', color:'#3b82f6' }]} height={220} />
            </div>
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">NOC Issuance Trend</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">Monthly NOC issued — FY 2026</p>
              <LineChart data={NOC_TREND} xKey="month" lines={[{ key:'issued', label:'NOC Issued', color:'#22c55e' }]} height={220} />
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold text-[var(--text)] mb-3">High-Risk Buildings Requiring Attention</h3>
            <div className="space-y-2">
              {BUILDINGS.filter(b => b.risk === 'HIGH' || b.noc === 'Expired').slice(0,5).map(b => (
                <div key={b.id} className="flex items-center gap-4 p-3 rounded-lg bg-red-50 border border-red-100">
                  <ScoreRing score={b.fri} size={44} strokeWidth={5} />
                  <div className="flex-1">
                    <div className="font-medium text-[var(--text)] text-sm">{b.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{b.zone} · {b.type} · Last: {b.lastInsp}</div>
                  </div>
                  <Badge label={b.noc === 'Valid' ? 'VALID' : b.noc === 'Expiring' ? 'EXPIRING' : 'EXPIRED'} size="sm" />
                  <Badge label={b.risk} size="sm" />
                  <button onClick={() => setNoticeModal(b.name)} className="btn btn-danger text-xs px-3 py-1.5">Issue Notice</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'Buildings' && (
        <div className="space-y-4">
          <div className="flex gap-3">
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search buildings, zones…"
              className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm flex-1 max-w-sm bg-transparent focus:outline-none focus:border-amber-400" />
            <span className="text-sm text-[var(--text-muted)] self-center">{filteredBuildings.length} buildings</span>
          </div>
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead>
                <tr><th>Building ID</th><th>Name</th><th>Type</th><th>Zone</th><th>FRI</th><th>NOC Status</th><th>NOC Expiry</th><th>Risk</th><th>Last Inspection</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {filteredBuildings.map(b => (
                  <tr key={b.id}>
                    <td className="font-mono text-xs text-[var(--text-muted)]">{b.id}</td>
                    <td className="font-medium text-[var(--text)]">{b.name}</td>
                    <td className="text-sm">{b.type}</td>
                    <td className="text-sm">{b.zone}</td>
                    <td>
                      <span className={`font-bold text-sm ${b.fri >= 85 ? 'text-green-600' : b.fri >= 70 ? 'text-amber-600' : 'text-red-600'}`}>{b.fri}</span>
                    </td>
                    <td><Badge label={b.noc === 'Valid' ? 'VALID' : b.noc === 'Expiring' ? 'EXPIRING' : 'EXPIRED'} size="sm" /></td>
                    <td className="text-sm">{b.nocExp}</td>
                    <td><Badge label={b.risk} size="sm" /></td>
                    <td className="text-sm">{b.lastInsp}</td>
                    <td>
                      <div className="flex gap-1">
                        <button className="btn btn-ghost text-xs px-2 py-1">View</button>
                        <button onClick={() => setNoticeModal(b.name)} className="btn btn-danger text-xs px-2 py-1">Notice</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'Submissions' && (
        <div className="space-y-4">
          <h2 className="font-semibold text-[var(--text)]">Audit Report Submissions — Pending Review</h2>
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead>
                <tr><th>Audit No</th><th>Organisation</th><th>Facility</th><th>Type</th><th>Date</th><th>Score</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {SUBMISSIONS.map((s, i) => (
                  <tr key={i}>
                    <td className="font-mono text-xs text-blue-600 font-medium">{s.no}</td>
                    <td className="text-sm font-medium text-[var(--text)]">{s.org}</td>
                    <td className="text-sm">{s.facility}</td>
                    <td className="text-xs text-[var(--text-muted)]">{s.type}</td>
                    <td className="text-sm">{s.date}</td>
                    <td className={`font-bold text-sm ${s.score >= 85 ? 'text-green-600' : s.score >= 70 ? 'text-amber-600' : 'text-red-600'}`}>{s.score}%</td>
                    <td><Badge label={s.status} size="sm" /></td>
                    <td>
                      {s.status === 'PENDING' ? (
                        <div className="flex gap-1">
                          <button onClick={() => setApproveId(s.no)} className="btn btn-primary text-xs px-2 py-1">Approve NOC</button>
                          <button className="btn btn-outline text-xs px-2 py-1">Return</button>
                        </div>
                      ) : (
                        <button className="btn btn-ghost text-xs px-2 py-1">View</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'NOC Tracker' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="card border-l-4 border-l-red-500">
              <h3 className="font-semibold text-red-700 mb-3">Expired</h3>
              {BUILDINGS.filter(b => b.noc === 'Expired').map(b => (
                <div key={b.id} className="flex items-center justify-between py-2 border-b border-red-100 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-[var(--text)]">{b.name}</div>
                    <div className="text-xs text-red-600">Expired: {b.nocExp}</div>
                  </div>
                  <button onClick={() => setNoticeModal(b.name)} className="btn btn-danger text-xs px-2 py-1">Notice</button>
                </div>
              ))}
              {BUILDINGS.filter(b => b.noc === 'Expired').length === 0 && <div className="text-sm text-[var(--text-muted)]">None</div>}
            </div>
            <div className="card border-l-4 border-l-amber-400">
              <h3 className="font-semibold text-amber-700 mb-3">Expiring ≤ 90 days</h3>
              {BUILDINGS.filter(b => b.noc === 'Expiring').map(b => (
                <div key={b.id} className="flex items-center justify-between py-2 border-b border-amber-100 last:border-0">
                  <div>
                    <div className="text-sm font-medium text-[var(--text)]">{b.name}</div>
                    <div className="text-xs text-amber-600">Expires: {b.nocExp}</div>
                  </div>
                  <button className="btn btn-outline text-xs px-2 py-1">Remind</button>
                </div>
              ))}
              {BUILDINGS.filter(b => b.noc === 'Expiring').length === 0 && <div className="text-sm text-[var(--text-muted)]">None</div>}
            </div>
            <div className="card border-l-4 border-l-green-500">
              <h3 className="font-semibold text-green-700 mb-3">Valid</h3>
              {BUILDINGS.filter(b => b.noc === 'Valid').slice(0,5).map(b => (
                <div key={b.id} className="py-2 border-b border-green-50 last:border-0">
                  <div className="text-sm font-medium text-[var(--text)]">{b.name}</div>
                  <div className="text-xs text-green-600">Until: {b.nocExp}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'Analytics' && <GovtAnalyticsInline />}

      {/* Issue Notice Modal */}
      {noticeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-bold text-lg text-slate-800 mb-1">Issue Enforcement Notice</h3>
            <p className="text-sm text-slate-500 mb-4">{noticeModal}</p>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm mb-3">
              <option>Show Cause Notice — Fire Safety Violation</option>
              <option>Closure Order — Extreme Fire Hazard</option>
              <option>NOC Cancellation Notice</option>
              <option>Corrective Action Demand</option>
            </select>
            <textarea rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm mb-4 resize-none"
              placeholder="Specific violations and clauses (NBC 2016, Section ...)…" />
            <div className="flex gap-3">
              <button className="btn btn-danger flex-1">Issue Notice</button>
              <button onClick={() => setNoticeModal(null)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Approve NOC Modal */}
      {approveId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-bold text-lg text-slate-800 mb-1">Approve NOC</h3>
            <p className="text-sm text-slate-500 mb-4">Audit: {approveId}</p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 text-sm text-green-800">
              Issuing NOC approval will send a digital certificate to the organisation and update the KSFE registry.
            </div>
            <div className="mb-3">
              <label className="text-xs font-medium text-slate-600 block mb-1">NOC Validity Period</label>
              <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                <option>1 Year</option><option>2 Years</option><option>3 Years</option>
              </select>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setApproveId(null)} className="btn btn-primary flex-1">Approve & Issue NOC</button>
              <button onClick={() => setApproveId(null)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}

// ─── Inline Analytics (replaces Coming Soon) ─────────────────────────────────
const ANA_ZONE_DATA = [
  { zone:'Whitefield',    score:78, buildings:42, critical:3,  color:'#f59e0b' },
  { zone:'Koramangala',   score:65, buildings:31, critical:7,  color:'#ef4444' },
  { zone:'MG Road',       score:82, buildings:28, critical:2,  color:'#22c55e' },
  { zone:'Indiranagar',   score:71, buildings:35, critical:4,  color:'#f59e0b' },
  { zone:'Hebbal',        score:59, buildings:24, critical:9,  color:'#ef4444' },
  { zone:'Yelahanka',     score:74, buildings:19, critical:2,  color:'#f59e0b' },
  { zone:'JP Nagar',      score:68, buildings:27, critical:5,  color:'#ef4444' },
]

const ANA_NOC_TREND = [
  { month:'Jan', issued:12, renewed:8  }, { month:'Feb', issued:15, renewed:11 },
  { month:'Mar', issued:10, renewed:9  }, { month:'Apr', issued:18, renewed:14 },
  { month:'May', issued:14, renewed:12 }, { month:'Jun', issued:11, renewed:10 },
]

const AUDIT_TREND = [
  { month:'Jan', completed:18, failed:4 }, { month:'Feb', completed:22, failed:3 },
  { month:'Mar', completed:19, failed:6 }, { month:'Apr', completed:25, failed:3 },
  { month:'May', completed:21, failed:5 }, { month:'Jun', completed:17, failed:2 },
]

const ENFORCEMENT = [
  { zone:'Koramangala', notices:12, closures:2, fines:3, trend:'up'   },
  { zone:'Hebbal',      notices:18, closures:4, fines:5, trend:'up'   },
  { zone:'Whitefield',  notices:6,  closures:0, fines:1, trend:'down' },
  { zone:'Indiranagar', notices:9,  closures:1, fines:2, trend:'flat' },
  { zone:'MG Road',     notices:4,  closures:0, fines:0, trend:'down' },
]

function GovtAnalyticsInline() {
  const [atab, setAtab] = useState('Overview')
  const ATABS = ['Overview', 'Zone Comparison', 'Enforcement', 'NOC Analytics']

  return (
    <div className="space-y-4">
      <div className="flex gap-1 border-b border-[var(--border)] mb-4">
        {ATABS.map(t => (
          <button key={t} onClick={() => setAtab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors ${atab===t?'border-amber-400 text-[var(--text)]':'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
            {t}
          </button>
        ))}
      </div>

      {atab === 'Overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[{l:'Total Buildings',v:'1,284',sub:'Bengaluru Urban',c:'blue'},{l:'Audits This Month',v:'24',sub:'+3 vs last month',c:'green'},{l:'NOC Issued YTD',v:'842',sub:'FY 2025–26',c:'amber'},{l:'Pending Clearance',v:'38',sub:'Awaiting inspection',c:'red'}].map(k=>(
              <div key={k.l} className="card">
                <div className="text-xs text-[var(--text-muted)] mb-1">{k.l}</div>
                <div className={`text-2xl font-black ${k.c==='blue'?'text-blue-600':k.c==='green'?'text-green-600':k.c==='amber'?'text-amber-500':'text-red-600'}`}>{k.v}</div>
                <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{k.sub}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">Monthly Audit Activity</h3>
              <p className="text-xs text-[var(--text-muted)] mb-3">Completed vs failed — FY 2025–26</p>
              <BarChart data={AUDIT_TREND} xKey="month" bars={[{key:'completed',label:'Completed',color:'#22c55e'},{key:'failed',label:'Failed',color:'#ef4444'}]} />
            </div>
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">Zone Compliance Overview</h3>
              <p className="text-xs text-[var(--text-muted)] mb-3">Bengaluru zones by compliance score</p>
              <div className="space-y-2">
                {ANA_ZONE_DATA.map(z => (
                  <div key={z.zone} className="flex items-center gap-2">
                    <span className="text-xs text-[var(--text-muted)] w-24 shrink-0">{z.zone}</span>
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-full">
                      <div className="h-2.5 rounded-full transition-all" style={{width:`${z.score}%`,background:z.color}} />
                    </div>
                    <span className="text-xs font-semibold w-8 text-right">{z.score}%</span>
                    <span className="text-[10px] text-red-500 w-12 text-right">{z.critical} critical</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {atab === 'Zone Comparison' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-[var(--text)] mb-3">Zone-wise Compliance Ranking</h3>
            <table className="data-table">
              <thead><tr><th>Rank</th><th>Zone</th><th>Buildings</th><th>Compliance</th><th>Critical Findings</th><th>Status</th></tr></thead>
              <tbody>
                {[...ANA_ZONE_DATA].sort((a,b)=>b.score-a.score).map((z,i)=>(
                  <tr key={z.zone}>
                    <td className="font-bold text-lg text-[var(--text-muted)]">#{i+1}</td>
                    <td className="font-medium text-[var(--text)]">{z.zone}</td>
                    <td className="text-center">{z.buildings}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-slate-100 rounded-full"><div className="h-2 rounded-full" style={{width:`${z.score}%`,background:z.color}}/></div>
                        <span className="font-semibold">{z.score}%</span>
                      </div>
                    </td>
                    <td className="text-center"><span className={`font-semibold ${z.critical>=7?'text-red-600':z.critical>=4?'text-amber-600':'text-green-600'}`}>{z.critical}</span></td>
                    <td><span className={`text-xs px-2 py-0.5 rounded-full font-medium ${z.score>=80?'bg-green-100 text-green-700':z.score>=70?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>{z.score>=80?'Good':z.score>=70?'Monitor':'At Risk'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {atab === 'Enforcement' && (
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-3">Enforcement Actions — FY 2025–26</h3>
          <table className="data-table">
            <thead><tr><th>Zone</th><th>Notices Issued</th><th>Closures</th><th>Fines Levied</th><th>Trend</th></tr></thead>
            <tbody>
              {ENFORCEMENT.map(e=>(
                <tr key={e.zone}>
                  <td className="font-medium text-[var(--text)]">{e.zone}</td>
                  <td className="text-center font-semibold text-amber-600">{e.notices}</td>
                  <td className="text-center font-semibold text-red-600">{e.closures}</td>
                  <td className="text-center font-semibold text-purple-600">{e.fines}</td>
                  <td>
                    {e.trend==='up' ? <span className="flex items-center gap-1 text-red-500 text-xs font-medium"><TrendingUp size={12}/>Increasing</span>
                    : e.trend==='down' ? <span className="flex items-center gap-1 text-green-500 text-xs font-medium"><TrendingDown size={12}/>Decreasing</span>
                    : <span className="text-xs text-[var(--text-muted)]">Stable</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {atab === 'NOC Analytics' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-[var(--text)] mb-1">NOC Issuance Trend</h3>
            <p className="text-xs text-[var(--text-muted)] mb-3">Issued vs Renewed — FY 2025–26</p>
            <LineChart data={ANA_NOC_TREND} xKey="month" lines={[{key:'issued',label:'NOC Issued',color:'#22c55e'},{key:'renewed',label:'Renewed',color:'#60a5fa'}]} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[{l:'Avg Processing Time',v:'18 days',s:'Target: 30 days'},{l:'First-Time Approval',v:'74%',s:'Applications approved without deficiency'},{l:'Deficiency Rate',v:'26%',s:'Required resubmission'}].map(k=>(
              <div key={k.l} className="card text-center">
                <div className="text-2xl font-black text-amber-500 mb-1">{k.v}</div>
                <div className="text-xs font-semibold text-[var(--text)]">{k.l}</div>
                <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{k.s}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
