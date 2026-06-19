'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { organizations } from '@/lib/data/mockData'
import { useState } from 'react'
import { Search, Plus, Download } from 'lucide-react'

export default function OrgsPage() {
  const [search, setSearch] = useState('')
  const [risk, setRisk] = useState('ALL')
  const [view, setView] = useState<'table'|'cards'>('cards')
  const [addModal, setAddModal] = useState(false)

  const filtered = organizations.filter(o=>
    (risk==='ALL'||o.risk===risk) &&
    o.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Organisations</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">{organizations.length} registered organisations · Platform-wide</p>
        </div>
        <div className="flex gap-2">
          <button onClick={()=>setView(v=>v==='table'?'cards':'table')} className="btn btn-outline text-sm">{view==='table'?'⊞ Cards':'☰ Table'}</button>
          <button className="btn btn-outline text-sm flex items-center gap-1"><Download size={14}/> Export</button>
          <button onClick={()=>setAddModal(true)} className="btn btn-primary text-sm flex items-center gap-1"><Plus size={14}/> Register Org</button>
        </div>
      </div>

      <div className="flex gap-2 mb-4 items-center flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search orgs…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-48"/>
        </div>
        <select value={risk} onChange={e=>setRisk(e.target.value)} className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Risk</option><option>LOW</option><option>MEDIUM</option><option>HIGH</option>
        </select>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} orgs</span>
      </div>

      {view==='cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(o=>(
            <div key={o.id} className="card hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0 mr-3">
                  <div className="font-semibold text-[var(--text)]">{o.name}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{o.industry}</div>
                  <div className="font-mono text-xs text-[var(--text-muted)] mt-1">{o.gst}</div>
                </div>
                <ScoreRing score={o.compliance} size={56} strokeWidth={6} label="Comp"/>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border)]">
                <div className="text-sm"><span className="text-[var(--text-muted)]">Facilities: </span><span className="font-semibold">{o.facilities}</span></div>
                <div className="flex gap-1.5">
                  <Badge label={o.risk} size="sm"/>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="btn btn-ghost text-xs flex-1 py-1.5">View</button>
                <button className="btn btn-outline text-xs flex-1 py-1.5">Audit</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead><tr><th>Organisation</th><th>Industry</th><th>GST</th><th>Facilities</th><th>Compliance</th><th>Risk</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(o=>(
                <tr key={o.id}>
                  <td><div className="font-medium text-[var(--text)]">{o.name}</div><div className="text-xs text-[var(--text-muted)]">{o.id}</div></td>
                  <td className="text-sm">{o.industry}</td>
                  <td className="font-mono text-xs">{o.gst}</td>
                  <td className="text-center font-medium">{o.facilities}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full"><div className="h-1.5 rounded-full" style={{width:`${o.compliance}%`,background:o.compliance>=85?'#22c55e':o.compliance>=70?'#f59e0b':'#ef4444'}}/></div>
                      <span className="text-sm font-medium">{o.compliance}%</span>
                    </div>
                  </td>
                  <td><Badge label={o.risk} size="sm"/></td>
                  <td><div className="flex gap-1"><button className="btn btn-ghost text-xs px-2 py-1">View</button><button className="btn btn-outline text-xs px-2 py-1">Audit</button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {addModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Register Organisation</h3>
              <button onClick={()=>setAddModal(false)} className="text-slate-400 text-xl">×</button>
            </div>
            <div className="space-y-3">
              {[['Organisation Name','e.g. Prestige Group'],['GST Number','29XXXXX'],['Primary Industry',''],['HQ City',''],['State','']].map(([l,p])=>(
                <div key={l}><label className="text-xs font-semibold text-slate-600 block mb-1">{l}</label><input placeholder={p} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"/></div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button className="btn btn-primary flex-1">Register</button>
              <button onClick={()=>setAddModal(false)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
