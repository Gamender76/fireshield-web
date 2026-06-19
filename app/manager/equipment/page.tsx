'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { useState, useMemo } from 'react'
import { Search, Download, Plus, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { clsx } from 'clsx'

const EQUIPMENT = [
  { id:'EQ001', tag:'FP-MCP-01',  name:'Addressable FACP',           cat:'Detection',   make:'Bosch',   model:'FPA-5000',     location:'Fire Control Room, GF', status:'OPERATIONAL', lastService:'01 Jun 2026', nextService:'01 Dec 2026', amcExpiry:'31 Jan 2027', age:3,  cost:180000  },
  { id:'EQ002', tag:'FD-SD-001',  name:'Smoke Detector (Addressable)',cat:'Detection',   make:'Bosch',   model:'FCD-420-EN',   location:'Distributed — all floors',status:'OPERATIONAL',lastService:'01 Jun 2026',nextService:'01 Dec 2026', amcExpiry:'31 Jan 2027', age:3,  cost:3200    },
  { id:'EQ003', tag:'FD-HD-001',  name:'Heat Detector',               cat:'Detection',   make:'Hochiki', model:'AH-9B',        location:'Kitchen / Generator Room',status:'FAULT',      lastService:'08 Jun 2026',nextService:'08 Dec 2026', amcExpiry:'31 Jan 2027', age:4,  cost:2800    },
  { id:'EQ004', tag:'SP-WP-001',  name:'Sprinkler Pump (Electric)',   cat:'Suppression', make:'Kirloskar',model:'GM-4440 LH',  location:'Pump Room, B3',          status:'OPERATIONAL', lastService:'15 May 2026',nextService:'15 Nov 2026', amcExpiry:'28 Feb 2027', age:5,  cost:350000  },
  { id:'EQ005', tag:'SP-JP-001',  name:'Jockey Pump',                 cat:'Suppression', make:'Kirloskar',model:'KOSM-50',     location:'Pump Room, B3',          status:'OPERATIONAL', lastService:'15 May 2026',nextService:'15 Nov 2026', amcExpiry:'28 Feb 2027', age:5,  cost:85000   },
  { id:'EQ006', tag:'SP-DP-001',  name:'Diesel Engine Pump',          cat:'Suppression', make:'Cummins', model:'6BT5.9',       location:'Pump Room, B3',          status:'OPERATIONAL', lastService:'15 May 2026',nextService:'15 Nov 2026', amcExpiry:'28 Feb 2027', age:5,  cost:520000  },
  { id:'EQ007', tag:'HY-YH-001',  name:'Yard Hydrant (65mm)',         cat:'Hydrant',     make:'Naffco',  model:'NH65',         location:'External — 8 locations', status:'OPERATIONAL', lastService:'05 Jun 2026',nextService:'05 Dec 2026', amcExpiry:'30 Jun 2026', age:6,  cost:12000   },
  { id:'EQ008', tag:'HY-HR-001',  name:'Hose Reel Cabinet (25mm)',    cat:'Hydrant',     make:'Newage',  model:'HR25',         location:'Each floor — 24 units',  status:'OPERATIONAL', lastService:'05 Jun 2026',nextService:'05 Dec 2026', amcExpiry:'30 Jun 2026', age:4,  cost:8500    },
  { id:'EQ009', tag:'EL-IP-001',  name:'Inverter Power Pack (10KVA)', cat:'E-Lighting',  make:'Philips', model:'CoreLine EL',  location:'Main DB Room, GF',       status:'FAULT',       lastService:'08 Jun 2026',nextService:'08 Dec 2026', amcExpiry:'31 Jan 2027', age:4,  cost:95000   },
  { id:'EQ010', tag:'EL-EM-001',  name:'Emergency Luminaire',         cat:'E-Lighting',  make:'Philips', model:'CoreLine',     location:'Distributed — exit routes',status:'PARTIAL',   lastService:'08 Jun 2026',nextService:'08 Dec 2026', amcExpiry:'31 Jan 2027', age:4,  cost:2200    },
  { id:'EQ011', tag:'PA-VA-001',  name:'PA / Voice Evac System',      cat:'PA',          make:'Bosch',   model:'PRAESIDEO',    location:'AV Control Room, 1F',    status:'OPERATIONAL', lastService:'12 Jun 2026',nextService:'12 Dec 2026', amcExpiry:'31 Jan 2027', age:2,  cost:420000  },
  { id:'EQ012', tag:'FX-CO2-001', name:'CO2 Extinguisher 4.5kg',      cat:'Extinguisher',make:'Agni',    model:'CO2-4.5',      location:'Electrical panels — 18u',status:'OK',          lastService:'01 Mar 2026',nextService:'01 Mar 2027', amcExpiry:'N/A',          age:2,  cost:3800    },
  { id:'EQ013', tag:'FX-SP-001',  name:'Stored Pressure ABC 6kg',     cat:'Extinguisher',make:'Agni',    model:'ABC-6',        location:'All common areas — 64u', status:'OK',          lastService:'01 Mar 2026',nextService:'01 Mar 2027', amcExpiry:'N/A',          age:2,  cost:1800    },
  { id:'EQ014', tag:'GD-LPG-01',  name:'LPG Gas Detector',            cat:'Gas Detection',make:'MSA',    model:'ALTAIR',       location:'Food Court Kitchen',     status:'OPERATIONAL', lastService:'10 Jun 2026',nextService:'10 Dec 2026', amcExpiry:'31 Jan 2027', age:3,  cost:18000   },
  { id:'EQ015', tag:'SP-PS-001',  name:'Staircase Pressurisation Fan',cat:'Ventilation', make:'Greentech',model:'GP-1800',     location:'Staircase shafts — 6u',  status:'OPERATIONAL', lastService:'01 Jun 2026',nextService:'01 Dec 2026', amcExpiry:'31 Jan 2027', age:5,  cost:65000   },
]

const CATEGORIES = ['All', ...new Set(EQUIPMENT.map(e => e.cat))]

const STATUS_STYLE: Record<string, string> = {
  OPERATIONAL: 'text-green-600', FAULT: 'text-red-600', PARTIAL: 'text-amber-600', OK: 'text-green-600'
}
const STATUS_DOT: Record<string, string> = {
  OPERATIONAL: 'bg-green-500', FAULT: 'bg-red-500', PARTIAL: 'bg-amber-400', OK: 'bg-green-500'
}

export default function EquipmentPage() {
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [addModal, setAddModal] = useState(false)

  const filtered = useMemo(() => EQUIPMENT.filter(e =>
    (catFilter === 'All' || e.cat === catFilter) &&
    (statusFilter === 'ALL' || e.status === statusFilter) &&
    (e.name.toLowerCase().includes(search.toLowerCase()) || e.tag.toLowerCase().includes(search.toLowerCase()))
  ), [search, catFilter, statusFilter])

  const faults = EQUIPMENT.filter(e => e.status === 'FAULT' || e.status === 'PARTIAL').length
  const amcExpiring = EQUIPMENT.filter(e => e.amcExpiry !== 'N/A' && new Date(e.amcExpiry) < new Date(Date.now() + 90*24*60*60*1000)).length
  const totalValue = EQUIPMENT.reduce((s, e) => s + e.cost, 0)

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Equipment Inventory</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Phoenix Marketcity Bengaluru · {EQUIPMENT.length} assets · ₹{(totalValue/100000).toFixed(1)}L total value</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm flex items-center gap-1"><Download size={14} /> Export</button>
          <button onClick={() => setAddModal(true)} className="btn btn-primary text-sm flex items-center gap-1"><Plus size={14} /> Add Equipment</button>
        </div>
      </div>

      {/* Alert bar */}
      {(faults > 0 || amcExpiring > 0) && (
        <div className="mb-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          {faults > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3">
              <AlertTriangle size={16} className="text-red-500" />
              <span className="text-sm text-red-800"><strong>{faults} equipment units</strong> have faults or partial failures — schedule immediate maintenance.</span>
            </div>
          )}
          {amcExpiring > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-3">
              <AlertTriangle size={16} className="text-amber-500" />
              <span className="text-sm text-amber-800"><strong>{amcExpiring} AMC contracts</strong> expiring within 90 days — initiate renewal.</span>
            </div>
          )}
        </div>
      )}

      {/* Category tabs */}
      <div className="flex gap-1 border-b border-[var(--border)] mb-4 overflow-x-auto">
        {CATEGORIES.map(c => {
          const count = c === 'All' ? EQUIPMENT.length : EQUIPMENT.filter(e => e.cat === c).length
          const faultCount = c === 'All' ? faults : EQUIPMENT.filter(e => e.cat === c && (e.status === 'FAULT' || e.status === 'PARTIAL')).length
          return (
            <button key={c} onClick={() => setCatFilter(c)}
              className={clsx('px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px whitespace-nowrap flex items-center gap-1.5',
                catFilter === c ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
              )}>
              {c}
              <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">{count}</span>
              {faultCount > 0 && <span className="w-1.5 h-1.5 rounded-full bg-red-500" />}
            </button>
          )
        })}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 items-center flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tag, name…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-48" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Statuses</option>
          <option>OPERATIONAL</option><option>FAULT</option><option>PARTIAL</option><option>OK</option>
        </select>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} items</span>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr><th>Tag</th><th>Equipment</th><th>Category</th><th>Make / Model</th><th>Location</th><th>Status</th><th>Last Service</th><th>Next Service</th><th>AMC Expiry</th><th>Age (yr)</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(eq => {
              const amcWarn = eq.amcExpiry !== 'N/A' && new Date(eq.amcExpiry) < new Date(Date.now() + 90*24*60*60*1000)
              return (
                <tr key={eq.id}>
                  <td className="font-mono text-xs text-blue-600 font-medium">{eq.tag}</td>
                  <td className="font-medium text-sm text-[var(--text)]">{eq.name}</td>
                  <td>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">{eq.cat}</span>
                  </td>
                  <td className="text-xs text-[var(--text-muted)]">{eq.make} · {eq.model}</td>
                  <td className="text-xs text-[var(--text-muted)] max-w-[160px] truncate">{eq.location}</td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className={clsx('w-2 h-2 rounded-full', STATUS_DOT[eq.status])} />
                      <span className={clsx('text-xs font-semibold', STATUS_STYLE[eq.status])}>{eq.status}</span>
                    </div>
                  </td>
                  <td className="text-sm">{eq.lastService}</td>
                  <td className="text-sm">{eq.nextService}</td>
                  <td className={clsx('text-sm font-medium', amcWarn ? 'text-amber-600' : '')}>
                    {amcWarn && '⚠ '}{eq.amcExpiry}
                  </td>
                  <td className="text-sm text-center">{eq.age}</td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost text-xs px-2 py-1">Log</button>
                      {eq.status !== 'OPERATIONAL' && eq.status !== 'OK' && (
                        <button className="btn btn-danger text-xs px-2 py-1">Fix</button>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {addModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-800">Add Equipment</h3>
              <button onClick={() => setAddModal(false)} className="text-slate-400 text-xl">×</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Asset Tag', 'e.g. FD-SD-025'],['Equipment Name', 'e.g. Smoke Detector'],
                ['Category', ''],['Make', 'e.g. Bosch'],
                ['Model', 'e.g. FCD-420'],['Location', 'e.g. Level 2 Corridor'],
              ].map(([label, ph]) => (
                <div key={label}>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">{label}</label>
                  <input placeholder={ph} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
                </div>
              ))}
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Installation Date</label>
                <input type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">AMC Expiry</label>
                <input type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button className="btn btn-primary flex-1">Add Equipment</button>
              <button onClick={() => setAddModal(false)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
