'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import KpiCard from '@/components/ui/KpiCard'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { BarChart } from '@/components/charts/Charts'
import { mockFacilities, mockAudits, mockCAs } from '@/lib/data/mockData'
import { useState } from 'react'

const PHOENIX = mockFacilities.filter(f => f.org === 'Phoenix Group')
const ORG_AUDITS = mockAudits
const ORG_CAS = mockCAs.filter(c => PHOENIX.some(f => f.id === c.facilityId))
const FRI_DATA = PHOENIX.slice(0,5).map(f => ({ name: f.name.replace('Phoenix ','').replace(' Bengaluru',''), fri: f.fri }))

const TABS = ['Overview','Facilities','Team','Audits']

const TEAM = [
  { name:'Arjun Sharma',   role:'Safety Manager', facility:'Phoenix Marketcity Bengaluru', status:'ACTIVE',    email:'arjun.sharma@phoenix.com'    },
  { name:'Kavitha Nair',   role:'Safety Manager', facility:'Mall of Asia Bengaluru',       status:'ACTIVE',    email:'kavitha.nair@phoenix.com'     },
  { name:'Meera Pillai',   role:'Safety Manager', facility:'Phoenix Marketcity Pune',      status:'ACTIVE',    email:'meera.pillai@phoenix.com'     },
  { name:'Sanjay Reddy',   role:'Safety Manager', facility:'Palladium Mumbai',             status:'ACTIVE',    email:'sanjay.reddy@phoenix.com'     },
  { name:'Rohit Verma',    role:'Safety Manager', facility:'Citadel Indore',               status:'ACTIVE',    email:'rohit.verma@phoenix.com'      },
  { name:'Priya Nair',     role:'Auditor',        facility:'All Phoenix Facilities',       status:'ACTIVE',    email:'priya.nair@auditcorp.in'      },
  { name:'Mohammed Irfan', role:'Auditor',        facility:'Phoenix Marketcity Bengaluru', status:'ACTIVE',    email:'irfan.m@auditcorp.in'         },
  { name:'Deepa Rajan',    role:'Auditor',        facility:'Phoenix Marketcity Pune',      status:'ACTIVE',    email:'deepa.rajan@auditcorp.in'     },
  { name:'Amol Patil',     role:'Auditor',        facility:'Palladium Mumbai',             status:'ON_LEAVE',  email:'amol.patil@auditcorp.in'      },
  { name:'Sumit Gupta',    role:'Auditor',        facility:'Citadel Indore',               status:'ACTIVE',    email:'sumit.gupta@auditcorp.in'     },
]

export default function OrgPage() {
  const [tab, setTab] = useState('Overview')
  const openCAs = ORG_CAS.filter(c => c.status === 'OPEN' || c.status === 'IN_PROGRESS').length
  const critCAs = ORG_CAS.filter(c => c.severity === 'CRITICAL' && c.status === 'OPEN').length
  const avgCompliance = Math.round(PHOENIX.reduce((s, f) => s + f.compliance, 0) / PHOENIX.length)
  const expiringNOC = PHOENIX.filter(f => f.noc === 'Expiring' || f.noc === 'Expired').length

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-1">Organisation Admin · Phoenix Group</div>
          <h1 className="text-xl font-bold text-[var(--text)]">Organisation Dashboard</h1>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm">Export Report</button>
          <button className="btn btn-primary text-sm">+ Schedule Audit</button>
        </div>
      </div>

      {expiringNOC > 0 && (
        <div className="mb-5 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3">
          <span className="text-red-500 text-lg">🔴</span>
          <div className="text-sm text-red-800"><strong>{expiringNOC} facilities</strong> have NOC expiring or expired. Initiate renewal immediately.</div>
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
            <KpiCard label="Avg Compliance" value={`${avgCompliance}%`} accent="green" trend={{ dir:'up', val:'+2% vs last quarter' }} />
            <KpiCard label="Open CAPAs" value={openCAs} accent="amber" sub={`${critCAs} critical`} />
            <KpiCard label="NOC Expiring" value={expiringNOC} accent="red" sub="Immediate action needed" />
            <KpiCard label="Total Facilities" value={PHOENIX.length} sub="Active · Phoenix Group" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">FRI Scores by Facility</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">Fire Readiness Index · June 2026</p>
              <BarChart data={FRI_DATA} xKey="name" bars={[{ key:'fri', label:'FRI Score', color:'#fbbf24' }]} />
            </div>
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-3">Facility Quick View</h3>
              <div className="space-y-2">
                {PHOENIX.map(f => (
                  <div key={f.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50">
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
        </div>
      )}

      {tab === 'Facilities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {PHOENIX.map(f => (
            <div key={f.id} className="card hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div>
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
              </div>
              <div className="flex gap-2">
                <Badge label={f.noc === 'Valid' ? 'VALID' : f.noc === 'Expiring' ? 'EXPIRING' : 'EXPIRED'} size="sm" />
                <Badge label={f.risk} size="sm" />
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Team' && (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>Name</th><th>Role</th><th>Facility</th><th>Status</th><th>Email</th></tr>
            </thead>
            <tbody>
              {TEAM.map((m, i) => (
                <tr key={i}>
                  <td className="font-medium text-[var(--text)]">{m.name}</td>
                  <td><span className={`text-xs font-medium px-2 py-0.5 rounded-full ${m.role === 'Auditor' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'}`}>{m.role}</span></td>
                  <td className="text-sm text-[var(--text-muted)]">{m.facility}</td>
                  <td><Badge label={m.status} size="sm" /></td>
                  <td className="text-xs text-[var(--text-muted)]">{m.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'Audits' && (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>Audit No</th><th>Facility</th><th>Type</th><th>Status</th><th>Date</th><th>Score</th><th>Auditor</th></tr>
            </thead>
            <tbody>
              {ORG_AUDITS.map(a => (
                <tr key={a.id}>
                  <td className="font-mono text-xs text-blue-600 font-medium">{a.no}</td>
                  <td className="font-medium text-sm text-[var(--text)]">{a.facility}</td>
                  <td className="text-sm">{a.type}</td>
                  <td><Badge label={a.status} size="sm" /></td>
                  <td className="text-sm">{a.date}</td>
                  <td className="font-semibold text-sm">{a.score > 0 ? `${a.score}%` : '—'}</td>
                  <td className="text-sm">{a.auditor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  )
}
