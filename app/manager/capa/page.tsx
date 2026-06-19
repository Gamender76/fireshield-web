'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import KpiCard from '@/components/ui/KpiCard'
import { mockCAs } from '@/lib/data/mockData'
import type { CorrectiveAction } from '@/types'
import { useState, useMemo } from 'react'
import { AlertTriangle, CheckCircle2, Clock, TrendingUp, Download, Plus, X, ChevronDown } from 'lucide-react'
import { useToast } from '@/components/ui/Toast'
import { clsx } from 'clsx'

type SortKey = 'no' | 'severity' | 'status' | 'dueDate' | 'category'
type SortDir = 'asc' | 'desc'

const ALL_CAS: CorrectiveAction[] = [
  ...mockCAs,
  { id:'CA008', no:'CA-2026-048', finding:'Fire door to kitchen not self-closing',        severity:'MAJOR',    status:'IN_PROGRESS', facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'NBC 3.2.1', assignedTo:'Arjun Sharma',  raised:'13 Jun 2026', dueDate:'28 Jun 2026', cost:8000,  category:'Compartmentation' },
  { id:'CA009', no:'CA-2026-049', finding:'Extinguisher tags expired — Food Court level', severity:'MINOR',    status:'CLOSED',      facility:'Phoenix Marketcity Bengaluru', facilityId:'F001', std:'IS 2190',  assignedTo:'Arjun Sharma',  raised:'01 Jun 2026', dueDate:'10 Jun 2026', cost:3500,  category:'Extinguishers' },
  { id:'CA010', no:'CA-2026-050', finding:'ERP not updated after anchor tenant change',   severity:'MAJOR',    status:'OPEN',        facility:'Phoenix Marketcity Pune',      facilityId:'F011', std:'NBC 6.4',  assignedTo:'Meera Pillai',  raised:'14 Jun 2026', dueDate:'30 Jun 2026', cost:0,     category:'Documentation' },
  { id:'CA011', no:'CA-2026-051', finding:'HVAC fire damper stuck open — 2F HVAC zone',  severity:'CRITICAL', status:'OPEN',        facility:'Mall of Asia Bengaluru',       facilityId:'F014', std:'NBC 3.3',  assignedTo:'Kavitha Nair',  raised:'09 Jun 2026', dueDate:'12 Jun 2026', cost:55000, category:'HVAC' },
  { id:'CA012', no:'CA-2026-052', finding:'No fire drill conducted in last 8 months',    severity:'MAJOR',    status:'IN_PROGRESS', facility:'Citadel Indore',               facilityId:'F013', std:'NBC 6.2',  assignedTo:'Rohit Verma',   raised:'05 Jun 2026', dueDate:'25 Jun 2026', cost:0,     category:'Documentation' },
  { id:'CA013', no:'CA-2026-053', finding:'Pump room door wedged open — non-compliant', severity:'MAJOR',    status:'VERIFIED',    facility:'Palladium Mumbai',             facilityId:'F012', std:'NBC 5.5.5',assignedTo:'Sanjay Reddy',  raised:'28 May 2026', dueDate:'05 Jun 2026', cost:2000,  category:'Suppression' },
  { id:'CA014', no:'CA-2026-054', finding:'3 MCP boxes painted over — non-operable',    severity:'CRITICAL', status:'OPEN',        facility:'Phoenix Marketcity Pune',      facilityId:'F011', std:'NBC 5.3.2',assignedTo:'Meera Pillai',  raised:'14 Jun 2026', dueDate:'16 Jun 2026', cost:12000, category:'Detection' },
  { id:'CA015', no:'CA-2026-055', finding:'Occupancy certificate does not match use',    severity:'MAJOR',    status:'OPEN',        facility:'Citadel Indore',               facilityId:'F013', std:'NBC 1.5',  assignedTo:'Rohit Verma',   raised:'06 Jun 2026', dueDate:'30 Jun 2026', cost:0,     category:'Compliance' },
]

const SEVERITY_ORDER: Record<string, number> = { CRITICAL:0, MAJOR:1, MINOR:2 }
const STATUS_ORDER: Record<string, number> = { OPEN:0, IN_PROGRESS:1, VERIFIED:2, CLOSED:3 }

export default function CapaPage() {
  const [search, setSearch] = useState('')
  const [sevFilter, setSevFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [facilityFilter, setFacilityFilter] = useState('ALL')
  const [sortKey, setSortKey] = useState<SortKey>('severity')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [addModal, setAddModal] = useState(false)
  const { toast } = useToast()

  const facilities = [...new Set(ALL_CAS.map(c => c.facility!))]

  const filtered = useMemo(() => {
    let rows = ALL_CAS.filter(c => {
      if (sevFilter !== 'ALL' && c.severity !== sevFilter) return false
      if (statusFilter !== 'ALL' && c.status !== statusFilter) return false
      if (facilityFilter !== 'ALL' && c.facility !== facilityFilter) return false
      if (search && !JSON.stringify(c).toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
    rows.sort((a, b) => {
      let av: string | number = '', bv: string | number = ''
      if (sortKey === 'severity')  { av = SEVERITY_ORDER[a.severity!] ?? 9; bv = SEVERITY_ORDER[b.severity!] ?? 9 }
      if (sortKey === 'status')    { av = STATUS_ORDER[a.status!] ?? 9;     bv = STATUS_ORDER[b.status!] ?? 9 }
      if (sortKey === 'dueDate')   { av = a.dueDate ?? ''; bv = b.dueDate ?? '' }
      if (sortKey === 'no')        { av = a.no ?? ''; bv = b.no ?? '' }
      if (sortKey === 'category')  { av = a.category ?? ''; bv = b.category ?? '' }
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return rows
  }, [search, sevFilter, statusFilter, facilityFilter, sortKey, sortDir])

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const SortTh = ({ k, label }: { k: SortKey, label: string }) => (
    <th onClick={() => toggleSort(k)} className="cursor-pointer select-none hover:text-[var(--text)]">
      <div className="flex items-center gap-1">
        {label}
        {sortKey === k ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ' ↕'}
      </div>
    </th>
  )

  const open = ALL_CAS.filter(c => c.status === 'OPEN').length
  const inProg = ALL_CAS.filter(c => c.status === 'IN_PROGRESS').length
  const critical = ALL_CAS.filter(c => c.severity === 'CRITICAL' && c.status !== 'CLOSED' && c.status !== 'VERIFIED').length
  const overdue = ALL_CAS.filter(c => c.status === 'OPEN' && new Date(c.dueDate ?? '') < new Date()).length
  const totalCost = ALL_CAS.reduce((s, c) => s + (c.cost ?? 0), 0)

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Corrective & Preventive Actions</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">All Phoenix Group facilities · NBC/IS compliance tracking</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm flex items-center gap-1.5"><Download size={14} /> Export CSV</button>
          <button onClick={() => setAddModal(true)} className="btn btn-primary text-sm flex items-center gap-1.5"><Plus size={14} /> Raise Finding</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <KpiCard label="Open" value={open} accent="purple" />
        <KpiCard label="In Progress" value={inProg} accent="amber" />
        <KpiCard label="Critical Open" value={critical} accent="red" />
        <KpiCard label="Overdue" value={overdue} accent="red" />
        <KpiCard label="Est. Cost" value={`₹${(totalCost/100000).toFixed(1)}L`} sub="Remediation budget" />
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap mb-4 items-center">
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search findings, standards…"
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-56"
        />
        <select value={sevFilter} onChange={e => setSevFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Severities</option>
          <option>CRITICAL</option><option>MAJOR</option><option>MINOR</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Statuses</option>
          <option>OPEN</option><option>IN_PROGRESS</option><option>VERIFIED</option><option>CLOSED</option>
        </select>
        <select value={facilityFilter} onChange={e => setFacilityFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Facilities</option>
          {facilities.map(f => <option key={f}>{f}</option>)}
        </select>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} of {ALL_CAS.length} records</span>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <SortTh k="no" label="CA No" />
              <th>Finding</th>
              <th>Facility</th>
              <th>Category</th>
              <SortTh k="severity" label="Severity" />
              <SortTh k="status" label="Status" />
              <th>Standard</th>
              <th>Assigned</th>
              <SortTh k="dueDate" label="Due Date" />
              <th>Cost</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(ca => {
              const isExpanded = expanded === ca.id
              const isOverdue = ca.status === 'OPEN' && new Date(ca.dueDate ?? '') < new Date()
              return (
                <>
                  <tr key={ca.id} className={clsx(isOverdue && 'bg-red-50/50')}>
                    <td className="font-mono text-xs text-blue-600 font-medium whitespace-nowrap">{ca.no}</td>
                    <td className="max-w-[220px]">
                      <div className="text-sm text-[var(--text)] line-clamp-2 leading-relaxed">{ca.finding}</div>
                    </td>
                    <td className="text-xs text-[var(--text-muted)] whitespace-nowrap">{ca.facility?.replace('Phoenix Marketcity ','Phoenix ')}</td>
                    <td className="text-xs">{ca.category}</td>
                    <td><Badge label={ca.severity} size="sm" /></td>
                    <td><Badge label={ca.status} size="sm" /></td>
                    <td className="font-mono text-xs text-[var(--text-muted)]">{ca.std}</td>
                    <td className="text-sm whitespace-nowrap">{ca.assignedTo?.split(' ')[0]}</td>
                    <td className={clsx('text-sm font-medium whitespace-nowrap', isOverdue && 'text-red-600')}>
                      {isOverdue && '⚠ '}{ca.dueDate}
                    </td>
                    <td className="text-sm text-right whitespace-nowrap">{ca.cost ? `₹${ca.cost.toLocaleString()}` : '—'}</td>
                    <td>
                      <button onClick={() => setExpanded(isExpanded ? null : ca.id)}
                        className="p-1 hover:bg-slate-100 rounded text-slate-400">
                        <ChevronDown size={14} className={clsx('transition-transform', isExpanded && 'rotate-180')} />
                      </button>
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr key={ca.id + '_exp'} className="bg-slate-50">
                      <td colSpan={11} className="px-6 py-4">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
                          <div>
                            <div className="text-xs text-[var(--text-muted)] mb-1">Full Finding</div>
                            <div className="text-[var(--text)]">{ca.finding}</div>
                          </div>
                          <div>
                            <div className="text-xs text-[var(--text-muted)] mb-1">Regulatory Ref</div>
                            <div className="font-mono font-medium">{ca.std}</div>
                          </div>
                          <div>
                            <div className="text-xs text-[var(--text-muted)] mb-1">Raised</div>
                            <div>{ca.raised}</div>
                          </div>
                          <div>
                            <div className="text-xs text-[var(--text-muted)] mb-2">Actions</div>
                            <div className="flex gap-2">
                              <button className="btn btn-primary text-xs py-1 px-3">Update Status</button>
                              <button className="btn btn-outline text-xs py-1 px-3">Add Evidence</button>
                              <button className="btn btn-ghost text-xs py-1 px-3">Reassign</button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              )
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-[var(--text-muted)]">
            <CheckCircle2 className="mx-auto mb-2 text-green-400" size={32} />
            <div>No findings match the selected filters</div>
          </div>
        )}
      </div>

      {/* Raise Finding Modal */}
      {addModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-800">Raise New Finding</h3>
              <button onClick={() => setAddModal(false)}><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Finding Description</label>
                <textarea rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-amber-400" placeholder="Describe the non-compliance…" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Severity</label>
                  <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    <option>CRITICAL</option><option>MAJOR</option><option>MINOR</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Category</label>
                  <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    <option>Egress</option><option>Detection</option><option>Suppression</option>
                    <option>E-Lighting</option><option>Hydrant</option><option>Documentation</option>
                    <option>Compartmentation</option><option>HVAC</option><option>Compliance</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">NBC/IS Standard</label>
                  <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="e.g. NBC 4.4.3" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Due Date</label>
                  <input type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Assign To</label>
                  <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                    <option>Arjun Sharma</option><option>Kavitha Nair</option><option>Meera Pillai</option>
                    <option>Sanjay Reddy</option><option>Rohit Verma</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Est. Remediation Cost (₹)</label>
                  <input type="number" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="0" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button className="btn btn-primary flex-1" onClick={() => { setAddModal(false); toast('success', 'CAPA Raised', 'Finding logged and assigned to the responsible team member.') }}>Raise CAPA</button>
              <button onClick={() => setAddModal(false)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
