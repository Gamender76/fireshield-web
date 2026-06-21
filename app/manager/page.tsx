'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import KpiCard from '@/components/ui/KpiCard'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { BarChart, LineChart } from '@/components/charts/Charts'
import { mockFacilities, mockAudits, mockCAs } from '@/lib/data/mockData'
import { useState } from 'react'

// Facilities assigned to this safety manager (Phoenix Group)
const ASSIGNED_FACILITIES = mockFacilities.filter(f =>
  ['F001','F011','F012','F013','F014'].includes(f.id)
)

const FRI_TRENDS: Record<string, {month:string,score:number}[]> = {
  F001: [{month:'Jan',score:75},{month:'Feb',score:76},{month:'Mar',score:78},{month:'Apr',score:79},{month:'May',score:81},{month:'Jun',score:82}],
  F011: [{month:'Jan',score:68},{month:'Feb',score:69},{month:'Mar',score:70},{month:'Apr',score:71},{month:'May',score:73},{month:'Jun',score:74}],
  F012: [{month:'Jan',score:86},{month:'Feb',score:87},{month:'Mar',score:88},{month:'Apr',score:90},{month:'May',score:91},{month:'Jun',score:91}],
  F013: [{month:'Jan',score:82},{month:'Feb',score:83},{month:'Mar',score:85},{month:'Apr',score:86},{month:'May',score:87},{month:'Jun',score:88}],
  F014: [{month:'Jan',score:72},{month:'Feb',score:73},{month:'Mar',score:75},{month:'Apr',score:76},{month:'May',score:78},{month:'Jun',score:79}],
}

const SYSTEM_STATUS = [
  { name:'Fire Detection System',    status:'OPERATIONAL', last:'10 Jun 2026', zones:24, ok:23, fault:1 },
  { name:'Sprinkler Network',        status:'OPERATIONAL', last:'01 Jun 2026', zones:18, ok:18, fault:0 },
  { name:'Hydrant System',           status:'MAINTENANCE', last:'15 May 2026', zones:12, ok:10, fault:2 },
  { name:'Emergency Lighting',       status:'FAULT',       last:'08 Jun 2026', zones:8,  ok:6,  fault:2 },
  { name:'Staircase Pressurisation', status:'OPERATIONAL', last:'05 Jun 2026', zones:6,  ok:6,  fault:0 },
  { name:'PA / Voice Evacuation',    status:'OPERATIONAL', last:'12 Jun 2026', zones:4,  ok:4,  fault:0 },
]

const TABS = ['Overview','Findings & CAPA','Systems','Documents']

export default function ManagerPage() {
  const [tab, setTab] = useState('Overview')
  const [selectedId, setSelectedId] = useState('F001')

  const FACILITY = ASSIGNED_FACILITIES.find(f => f.id === selectedId) ?? ASSIGNED_FACILITIES[0]
  const fAudits = mockAudits.filter(a => a.facilityId === selectedId)
  const openAudits = fAudits.filter(a => a.status === 'IN_PROGRESS' || a.status === 'SCHEDULED').length
  const fCAs = mockCAs.filter(c => c.facilityId === selectedId)
  const openCAs = fCAs.filter(c => c.status === 'OPEN' || c.status === 'IN_PROGRESS').length
  const critCAs = fCAs.filter(c => c.severity === 'CRITICAL' && c.status === 'OPEN').length
  const FRI_TREND = FRI_TRENDS[selectedId] ?? FRI_TRENDS['F001']

  return (
    <DashboardLayout>
      {/* Facility selector */}
      <div className="flex items-center gap-3 mb-4 p-3 bg-slate-50 border border-[var(--border)] rounded-xl">
        <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide shrink-0">Viewing Facility:</span>
        <select
          value={selectedId}
          onChange={e => { setSelectedId(e.target.value); setTab('Overview') }}
          className="flex-1 border border-[var(--border)] rounded-lg px-3 py-2 text-sm font-medium text-[var(--text)] bg-white focus:outline-none focus:border-amber-400"
        >
          {ASSIGNED_FACILITIES.map(f => (
            <option key={f.id} value={f.id}>{f.name} — {f.city}</option>
          ))}
        </select>
        <span className={`text-xs px-2 py-1 rounded-full font-medium shrink-0 ${FACILITY.risk === 'HIGH' ? 'bg-red-100 text-red-700' : FACILITY.risk === 'MEDIUM' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
          {FACILITY.risk} RISK
        </span>
      </div>

      {/* Facility header */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 mb-6 flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-2 py-0.5 rounded-full capitalize">{FACILITY.type}</span>
            <span className="text-xs text-[var(--text-muted)]">{FACILITY.id}</span>
          </div>
          <h1 className="text-xl font-bold text-[var(--text)]">{FACILITY.name}</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">{FACILITY.org} · {FACILITY.city}, {FACILITY.state}</p>
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-[var(--text-muted)]">
            <span>🏢 {FACILITY.floors} Floors + {FACILITY.basements} Basements</span>
            <span>📐 {FACILITY.area}</span>
            <span>👥 {FACILITY.occupancy.toLocaleString()} Occupancy</span>
            <span>📋 NOC: {FACILITY.noc} · Exp {FACILITY.nocExpiry}</span>
            <span>🔍 Last Audit: {FACILITY.lastAudit}</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <ScoreRing score={FACILITY.fri} size={96} label="FRI Score" />
          <div className="text-right">
            <div className="text-xs text-[var(--text-muted)] mb-1">NOC Status</div>
            <Badge label={FACILITY.noc === 'Valid' ? 'VALID' : FACILITY.noc === 'Expiring' ? 'EXPIRING' : 'EXPIRED'} />
            <div className="text-xs text-[var(--text-muted)] mt-2">Audit Due</div>
            <div className="text-sm font-semibold text-orange-600">{FACILITY.due}</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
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
            <KpiCard label="Active Audits" value={openAudits} accent="blue" sub="In progress or scheduled" />
            <KpiCard label="Open CAPAs" value={openCAs} accent="amber" sub={`${critCAs} critical`} />
            <KpiCard label="Compliance" value={`${FACILITY.compliance}%`} accent="green" trend={{ dir:'up', val:'+1.2% vs last month' }} />
            <KpiCard label="Next Audit Due" value={FACILITY.due} accent="amber" sub="Pre-inspection" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">FRI Score Trend</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">Fire Readiness Index — 6 months</p>
              <LineChart data={FRI_TREND} xKey="month" lines={[{ key:'score', label:'FRI', color:'#fbbf24' }]} />
            </div>
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-3">Recent Audits</h3>
              <div className="space-y-2">
                {fAudits.slice(0,4).map(a => (
                  <div key={a.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <div className="text-sm font-medium text-[var(--text)]">{a.type}</div>
                      <div className="text-xs text-[var(--text-muted)]">{a.no} · {a.date}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      {a.score > 0 && <span className="text-sm font-bold">{a.score}%</span>}
                      <Badge label={a.status} size="sm" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'Findings & CAPA' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[var(--text)]">Corrective Actions — {FACILITY.name}</h2>
            <button className="btn btn-primary text-sm">+ Raise Finding</button>
          </div>
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead>
                <tr><th>CA No</th><th>Finding</th><th>Category</th><th>Severity</th><th>Status</th><th>Standard</th><th>Assigned To</th><th>Due Date</th></tr>
              </thead>
              <tbody>
                {fCAs.map(ca => (
                  <tr key={ca.id}>
                    <td className="font-mono text-xs font-medium text-blue-600">{ca.no}</td>
                    <td className="max-w-[240px]">
                      <div className="text-sm text-[var(--text)] truncate">{ca.finding}</div>
                    </td>
                    <td className="text-xs">{ca.category}</td>
                    <td><Badge label={ca.severity} size="sm" /></td>
                    <td><Badge label={ca.status} size="sm" /></td>
                    <td className="font-mono text-xs text-[var(--text-muted)]">{ca.std}</td>
                    <td className="text-sm">{ca.assignedTo}</td>
                    <td className="text-sm font-medium">{ca.dueDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'Systems' && (
        <div className="space-y-3">
          <h2 className="font-semibold text-[var(--text)] mb-4">Fire Safety Systems — {FACILITY.name}</h2>
          {SYSTEM_STATUS.map(sys => (
            <div key={sys.name} className="card flex items-center gap-4">
              <div className={`w-3 h-3 rounded-full shrink-0 ${sys.status==='OPERATIONAL'?'bg-green-500':sys.status==='MAINTENANCE'?'bg-amber-400':'bg-red-500'}`} />
              <div className="flex-1">
                <div className="font-medium text-[var(--text)]">{sys.name}</div>
                <div className="text-xs text-[var(--text-muted)]">Last inspected: {sys.last}</div>
              </div>
              <div className="text-sm text-[var(--text-muted)]">{sys.zones} zones</div>
              <div className="flex items-center gap-1.5 text-sm">
                <span className="text-green-600 font-medium">{sys.ok} OK</span>
                {sys.fault > 0 && <span className="text-red-600 font-medium">· {sys.fault} Fault</span>}
              </div>
              <Badge label={sys.status} size="sm" />
            </div>
          ))}
        </div>
      )}

      {tab === 'Documents' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[var(--text)]">Documents — {FACILITY.name}</h2>
            <button className="btn btn-primary text-sm">+ Upload Document</button>
          </div>
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead><tr><th>Document</th><th>Category</th><th>Uploaded</th><th>Expiry</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {[
                  { name:'Fire Safety Plan 2026',       cat:'Plan',         uploaded:'10 Jan 2026', expiry:'10 Jan 2027', status:'VALID'    },
                  { name:'Fire NOC — '+FACILITY.name,   cat:'NOC',          uploaded:'15 Mar 2024', expiry:FACILITY.nocExpiry, status:FACILITY.noc==='Valid'?'VALID':FACILITY.noc==='Expiring'?'EXPIRING':'EXPIRED' },
                  { name:'AMC Certificate — Detection', cat:'AMC',          uploaded:'01 Apr 2026', expiry:'31 Mar 2027', status:'VALID'    },
                  { name:'Evacuation Drill Record Q1',  cat:'Drill Record', uploaded:'12 Apr 2026', expiry:'N/A',         status:'VALID'    },
                  { name:'Sprinkler Pressure Test',     cat:'Test Report',  uploaded:'05 Jun 2026', expiry:'N/A',         status:'VALID'    },
                  { name:'AMC — Hydrant System',        cat:'AMC',          uploaded:'30 Jun 2025', expiry:'30 Jun 2026', status:'EXPIRING' },
                ].map((d,i)=>(
                  <tr key={i}>
                    <td><div className="flex items-center gap-2"><span>📄</span><span className="font-medium text-sm text-[var(--text)]">{d.name}</span></div></td>
                    <td className="text-xs text-[var(--text-muted)]">{d.cat}</td>
                    <td className="text-sm text-[var(--text-muted)]">{d.uploaded}</td>
                    <td className="text-sm text-[var(--text-muted)]">{d.expiry}</td>
                    <td><Badge label={d.status} size="sm" /></td>
                    <td><div className="flex gap-1"><button className="btn btn-ghost text-xs px-2 py-1">View</button><button className="btn btn-outline text-xs px-2 py-1">DL</button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
