'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { useState } from 'react'
import { Search, Download, MapPin, Filter } from 'lucide-react'

const BUILDINGS = [
  { id:'BNG001', name:'Phoenix Marketcity',   org:'Phoenix Group',         type:'Shopping Mall',   zone:'Whitefield',      fri:82.1, noc:'Valid',    nocExp:'27 Mar 2027', floors:4, occ:35000, risk:'HIGH',   lastInsp:'12 Jun 2026', inspector:'SI Ramesh' },
  { id:'BNG002', name:'Prestige Tech Park',   org:'Prestige Group',        type:'IT Park',         zone:'Sarjapur Road',   fri:85.8, noc:'Expiring', nocExp:'30 Jul 2026', floors:12,occ:8000,  risk:'MEDIUM', lastInsp:'02 May 2026', inspector:'SI Ramesh' },
  { id:'BNG003', name:'UB City',              org:'UB Group',              type:'Mixed Use',       zone:'CBD',             fri:91.2, noc:'Valid',    nocExp:'01 Mar 2027', floors:13,occ:12000, risk:'LOW',    lastInsp:'20 May 2026', inspector:'SI Sharma' },
  { id:'BNG004', name:'Forum Mall',           org:'Prestige Group',        type:'Shopping Mall',   zone:'Koramangala',     fri:77.3, noc:'Valid',    nocExp:'15 Jan 2027', floors:5, occ:25000, risk:'HIGH',   lastInsp:'05 Jun 2026', inspector:'SI Ramesh' },
  { id:'BNG005', name:'Manyata Tech Park',    org:'Embassy Office Parks',  type:'IT Park',         zone:'Hebbal',          fri:88.6, noc:'Valid',    nocExp:'20 Nov 2026', floors:8, occ:40000, risk:'MEDIUM', lastInsp:'18 May 2026', inspector:'SI Gupta'  },
  { id:'BNG006', name:'Manipal Hospital',     org:'Manipal Health',        type:'Hospital',        zone:'Old Airport Rd',  fri:93.4, noc:'Valid',    nocExp:'10 Apr 2027', floors:10,occ:2000,  risk:'HIGH',   lastInsp:'01 Jun 2026', inspector:'SI Sharma' },
  { id:'BNG007', name:'BEL Complex',          org:'BEL',                   type:'Manufacturing',   zone:'Jalahalli',       fri:79.5, noc:'Valid',    nocExp:'01 Mar 2027', floors:5, occ:6000,  risk:'MEDIUM', lastInsp:'05 Jun 2026', inspector:'SI Ramesh' },
  { id:'BNG008', name:'Gopalan Mall',         org:'Gopalan Enterprises',   type:'Shopping Mall',   zone:'Banashankari',    fri:68.2, noc:'Expired',  nocExp:'01 May 2026', floors:4, occ:18000, risk:'HIGH',   lastInsp:'10 Apr 2026', inspector:'SI Kumar'  },
  { id:'BNG009', name:'Embassy Manyata',      org:'Embassy Office Parks',  type:'IT Campus',       zone:'Hebbal',          fri:90.1, noc:'Valid',    nocExp:'30 Sep 2026', floors:12,occ:30000, risk:'LOW',    lastInsp:'25 May 2026', inspector:'SI Gupta'  },
  { id:'BNG010', name:'Orion Mall',           org:'Brigade Group',         type:'Shopping Mall',   zone:'Rajajinagar',     fri:74.8, noc:'Valid',    nocExp:'30 Aug 2026', floors:5, occ:22000, risk:'HIGH',   lastInsp:'08 Jun 2026', inspector:'SI Kumar'  },
  { id:'BNG011', name:'Brookfield Mall',      org:'Brookfield Properties', type:'Shopping Mall',   zone:'Whitefield',      fri:80.4, noc:'Valid',    nocExp:'15 Dec 2026', floors:5, occ:20000, risk:'HIGH',   lastInsp:'01 Jun 2026', inspector:'SI Ramesh' },
  { id:'BNG012', name:'RMZ Ecoworld',         org:'RMZ Corp',              type:'IT Campus',       zone:'Bellandur',       fri:92.1, noc:'Valid',    nocExp:'30 Jan 2027', floors:10,occ:25000, risk:'LOW',    lastInsp:'10 Jun 2026', inspector:'SI Sharma' },
  { id:'BNG013', name:'Columbia Asia Hospital',org:'Manipal Health',       type:'Hospital',        zone:'Yeshwanthpur',    fri:89.3, noc:'Valid',    nocExp:'30 Oct 2026', floors:8, occ:1500,  risk:'HIGH',   lastInsp:'05 Jun 2026', inspector:'SI Gupta'  },
  { id:'BNG014', name:'Garuda Mall',          org:'Garuda Venugopal',      type:'Shopping Mall',   zone:'Magrath Road',    fri:71.6, noc:'Expiring', nocExp:'31 Aug 2026', floors:5, occ:16000, risk:'HIGH',   lastInsp:'01 Apr 2026', inspector:'SI Kumar'  },
  { id:'BNG015', name:'WeWork BIC',           org:'Embassy Office Parks',  type:'Coworking',       zone:'Koramangala',     fri:86.4, noc:'Valid',    nocExp:'15 Mar 2027', floors:6, occ:3000,  risk:'LOW',    lastInsp:'15 May 2026', inspector:'SI Sharma' },
]

const ZONES = ['All', ...new Set(BUILDINGS.map(b => b.zone))]

export default function GovtBuildingsPage() {
  const [search, setSearch] = useState('')
  const [zoneFilter, setZoneFilter] = useState('All')
  const [riskFilter, setRiskFilter] = useState('ALL')
  const [nocFilter, setNocFilter] = useState('ALL')
  const [noticeBuilding, setNoticeBuilding] = useState<string|null>(null)
  const [view, setView] = useState<'table'|'cards'>('table')

  const filtered = BUILDINGS.filter(b =>
    (zoneFilter === 'All' || b.zone === zoneFilter) &&
    (riskFilter === 'ALL' || b.risk === riskFilter) &&
    (nocFilter === 'ALL' || b.noc === nocFilter) &&
    (b.name.toLowerCase().includes(search.toLowerCase()) || b.zone.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Building Registry</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Bengaluru Urban District · KSFE Jurisdiction · {BUILDINGS.length} registered buildings</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView(v => v==='table'?'cards':'table')} className="btn btn-outline text-sm">{view==='table'?'⊞ Cards':'☰ Table'}</button>
          <button className="btn btn-outline text-sm flex items-center gap-1"><Download size={14} /> Export Registry</button>
        </div>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap items-center">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search buildings…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-52" />
        </div>
        <select value={zoneFilter} onChange={e => setZoneFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          {ZONES.map(z => <option key={z}>{z}</option>)}
        </select>
        <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Risk</option><option>HIGH</option><option>MEDIUM</option><option>LOW</option>
        </select>
        <select value={nocFilter} onChange={e => setNocFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All NOC</option><option>Valid</option><option>Expiring</option><option>Expired</option>
        </select>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} buildings</span>
      </div>

      {view === 'table' ? (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>ID</th><th>Building</th><th>Organisation</th><th>Type</th><th>Zone</th><th>FRI</th><th>Floors</th><th>Occupancy</th><th>NOC Status</th><th>NOC Expiry</th><th>Risk</th><th>Last Inspection</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b.id}>
                  <td className="font-mono text-xs text-[var(--text-muted)]">{b.id}</td>
                  <td className="font-medium text-sm text-[var(--text)]">{b.name}</td>
                  <td className="text-xs text-[var(--text-muted)]">{b.org}</td>
                  <td className="text-xs">{b.type}</td>
                  <td>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <MapPin size={10} />{b.zone}
                    </div>
                  </td>
                  <td>
                    <span className={`font-bold text-sm ${b.fri>=85?'text-green-600':b.fri>=70?'text-amber-600':'text-red-600'}`}>{b.fri}</span>
                  </td>
                  <td className="text-sm text-center">{b.floors}</td>
                  <td className="text-sm">{b.occ.toLocaleString()}</td>
                  <td><Badge label={b.noc==='Valid'?'VALID':b.noc==='Expiring'?'EXPIRING':'EXPIRED'} size="sm" /></td>
                  <td className={`text-sm font-medium ${b.noc==='Expired'?'text-red-600':b.noc==='Expiring'?'text-amber-600':''}`}>{b.nocExp}</td>
                  <td><Badge label={b.risk} size="sm" /></td>
                  <td className="text-sm">{b.lastInsp}</td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost text-xs px-2 py-1">View</button>
                      <button onClick={() => setNoticeBuilding(b.name)} className="btn btn-danger text-xs px-2 py-1">Notice</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(b => (
            <div key={b.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0 mr-3">
                  <div className="font-semibold text-[var(--text)]">{b.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{b.org}</div>
                  <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mt-1"><MapPin size={10}/>{b.zone} · {b.type}</div>
                </div>
                <ScoreRing score={b.fri} size={56} strokeWidth={6} />
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <div><span className="text-[var(--text-muted)]">Floors: </span><span className="font-medium">{b.floors}</span></div>
                <div><span className="text-[var(--text-muted)]">Occupancy: </span><span className="font-medium">{b.occ.toLocaleString()}</span></div>
                <div><span className="text-[var(--text-muted)]">NOC Exp: </span><span className={`font-medium ${b.noc==='Expired'?'text-red-600':b.noc==='Expiring'?'text-amber-600':''}`}>{b.nocExp}</span></div>
                <div><span className="text-[var(--text-muted)]">Inspector: </span><span className="font-medium">{b.inspector}</span></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  <Badge label={b.noc==='Valid'?'VALID':b.noc==='Expiring'?'EXPIRING':'EXPIRED'} size="sm" />
                  <Badge label={b.risk} size="sm" />
                </div>
                <button onClick={() => setNoticeBuilding(b.name)} className="btn btn-danger text-xs px-3 py-1">Notice</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {noticeBuilding && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-bold text-lg text-slate-800 mb-1">Issue Enforcement Notice</h3>
            <p className="text-sm text-slate-500 mb-4">{noticeBuilding}</p>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm mb-3">
              <option>Show Cause Notice — Fire Safety Violation</option>
              <option>Closure Order — Extreme Fire Hazard</option>
              <option>NOC Cancellation Notice</option>
              <option>Corrective Action Demand</option>
            </select>
            <textarea rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm mb-4 resize-none focus:outline-none"
              placeholder="Specific NBC clause violations…" />
            <div className="flex gap-3">
              <button className="btn btn-danger flex-1">Issue Notice</button>
              <button onClick={() => setNoticeBuilding(null)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
