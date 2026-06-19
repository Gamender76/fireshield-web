'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { mockFacilities } from '@/lib/data/mockData'
import { useState } from 'react'
import { Search, Download, Plus, MapPin } from 'lucide-react'

export default function FacilitiesPage() {
  const [search, setSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState('ALL')
  const [stateFilter, setStateFilter] = useState('ALL')
  const [view, setView] = useState<'table'|'cards'>('table')

  const states = [...new Set(mockFacilities.map(f => f.state))].sort()
  const filtered = mockFacilities.filter(f =>
    (riskFilter === 'ALL' || f.risk === riskFilter) &&
    (stateFilter === 'ALL' || f.state === stateFilter) &&
    (f.name.toLowerCase().includes(search.toLowerCase()) || f.org.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">All Facilities</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Platform-wide · {mockFacilities.length} facilities across 10 organisations</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView(v => v === 'table' ? 'cards' : 'table')} className="btn btn-outline text-sm">
            {view === 'table' ? '⊞ Cards' : '☰ Table'}
          </button>
          <button className="btn btn-outline text-sm flex items-center gap-1"><Download size={14} /> Export</button>
          <button className="btn btn-primary text-sm flex items-center gap-1"><Plus size={14} /> Add Facility</button>
        </div>
      </div>

      <div className="flex gap-2 flex-wrap mb-4 items-center">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search facilities, orgs…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-56" />
        </div>
        <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Risk Levels</option>
          <option>LOW</option><option>MEDIUM</option><option>HIGH</option>
        </select>
        <select value={stateFilter} onChange={e => setStateFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All States</option>
          {states.map(s => <option key={s}>{s}</option>)}
        </select>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} of {mockFacilities.length}</span>
      </div>

      {view === 'table' ? (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>Facility</th><th>Organisation</th><th>Type</th><th>Location</th><th>FRI</th><th>Compliance</th><th>NOC</th><th>Risk</th><th>Last Audit</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(f => (
                <tr key={f.id}>
                  <td>
                    <div className="font-medium text-sm text-[var(--text)]">{f.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{f.id} · {f.floors}F+{f.basements}B</div>
                  </td>
                  <td className="text-sm">{f.org}</td>
                  <td className="text-xs">{f.type}</td>
                  <td>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <MapPin size={10} />{f.city}, {f.state}
                    </div>
                  </td>
                  <td>
                    <span className={`font-bold text-sm ${f.fri>=85?'text-green-600':f.fri>=70?'text-amber-600':'text-red-600'}`}>{f.fri}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 bg-slate-100 rounded-full">
                        <div className="h-1.5 rounded-full" style={{ width:`${f.compliance}%`, background:f.compliance>=85?'#22c55e':f.compliance>=70?'#f59e0b':'#ef4444' }} />
                      </div>
                      <span className="text-sm">{f.compliance}%</span>
                    </div>
                  </td>
                  <td><Badge label={f.noc === 'Valid' ? 'VALID' : f.noc === 'Expiring' ? 'EXPIRING' : 'EXPIRED'} size="sm" /></td>
                  <td><Badge label={f.risk} size="sm" /></td>
                  <td className="text-sm">{f.lastAudit}</td>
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
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(f => (
            <div key={f.id} className="card hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0 mr-3">
                  <div className="font-semibold text-[var(--text)] truncate">{f.name}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{f.org}</div>
                  <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mt-1">
                    <MapPin size={10} />{f.city}, {f.state}
                  </div>
                </div>
                <ScoreRing score={f.fri} size={56} strokeWidth={6} />
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                <div><span className="text-[var(--text-muted)]">Type: </span><span className="font-medium">{f.type}</span></div>
                <div><span className="text-[var(--text-muted)]">Area: </span><span className="font-medium">{f.area}</span></div>
                <div><span className="text-[var(--text-muted)]">Floors: </span><span className="font-medium">{f.floors}F+{f.basements}B</span></div>
                <div><span className="text-[var(--text-muted)]">Occupancy: </span><span className="font-medium">{f.occupancy.toLocaleString()}</span></div>
              </div>
              <div className="flex gap-2">
                <Badge label={f.noc === 'Valid' ? 'VALID' : f.noc === 'Expiring' ? 'EXPIRING' : 'EXPIRED'} size="sm" />
                <Badge label={f.risk} size="sm" />
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  )
}
