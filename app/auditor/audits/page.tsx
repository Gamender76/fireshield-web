'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { allOrgAudits, mockFacilities } from '@/lib/data/mockData'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Calendar, Building2, AlertTriangle, Play, FileText, Clock } from 'lucide-react'

// Audits assigned to this auditor
const MY_AUDITS = allOrgAudits.filter(a =>
  ['Priya Nair','Mohammed Irfan'].includes(a.auditor)
).map(a => {
  const fac = mockFacilities.find(f => f.id === a.facilityId)
  return {
    ...a,
    facilityType: fac?.type ?? 'Facility',
    city: fac?.city ?? '',
    state: fac?.state ?? '',
    assignedBy: 'Vikram Mehta',
    assignedDate: a.date,
  }
})

const STATUS_STYLE: Record<string, string> = {
  IN_PROGRESS: 'bg-blue-100 text-blue-700',
  SCHEDULED:   'bg-purple-100 text-purple-700',
  SUBMITTED:   'bg-amber-100 text-amber-700',
  APPROVED:    'bg-green-100 text-green-700',
  OVERDUE:     'bg-red-100 text-red-700',
}

const PRIORITY_STYLE: Record<string, string> = {
  HIGH:   'bg-red-50 border-l-4 border-red-400',
  NORMAL: '',
}

export default function AuditorAuditsPage() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [selected, setSelected] = useState<typeof MY_AUDITS[0] | null>(null)

  const filtered = MY_AUDITS.filter(a =>
    (statusFilter === 'ALL' || a.status === statusFilter) &&
    (a.facility.toLowerCase().includes(search.toLowerCase()) ||
     a.no.toLowerCase().includes(search.toLowerCase()))
  )

  const counts = {
    total: MY_AUDITS.length,
    inProgress: MY_AUDITS.filter(a => a.status === 'IN_PROGRESS').length,
    scheduled: MY_AUDITS.filter(a => a.status === 'SCHEDULED').length,
    overdue: MY_AUDITS.filter(a => a.status === 'OVERDUE').length,
  }

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">My Assigned Audits</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Priya Nair · Lead Auditor · Phoenix Group</p>
        </div>
        <button onClick={() => router.push('/auditor/execute')}
          className="btn btn-primary text-sm flex items-center gap-2">
          <Play size={14} /> Start Audit
        </button>
      </div>

      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label:'Total Assigned', value: counts.total,      icon:'📋', color:'text-blue-600'   },
          { label:'In Progress',    value: counts.inProgress,  icon:'⏳', color:'text-amber-600'  },
          { label:'Scheduled',      value: counts.scheduled,   icon:'📅', color:'text-purple-600' },
          { label:'Overdue',        value: counts.overdue,     icon:'🚨', color:'text-red-600'    },
        ].map(k => (
          <div key={k.label} className="card flex items-center gap-3">
            <span className="text-2xl">{k.icon}</span>
            <div>
              <div className={`text-2xl font-black ${k.color}`}>{k.value}</div>
              <div className="text-xs text-[var(--text-muted)]">{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search facility or audit no…"
            className="pl-8 pr-4 py-2 text-sm border border-[var(--border)] rounded-lg bg-transparent focus:outline-none focus:border-amber-400 w-64" />
        </div>
        <div className="flex gap-1">
          {['ALL','IN_PROGRESS','SCHEDULED','SUBMITTED','APPROVED','OVERDUE'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                statusFilter === s ? 'bg-amber-400 text-slate-900' : 'border border-[var(--border)] text-[var(--text-muted)] hover:border-amber-400'
              }`}>
              {s === 'ALL' ? 'All' : s.replace('_',' ')}
            </button>
          ))}
        </div>
        <span className="text-sm text-[var(--text-muted)] self-center ml-auto">{filtered.length} audits</span>
      </div>

      {/* Audit list */}
      <div className="space-y-3">
        {filtered.map(a => (
          <div key={a.id}
            className={`card cursor-pointer hover:shadow-md transition-all ${PRIORITY_STYLE[a.priority] ?? ''}`}
            onClick={() => setSelected(selected?.id === a.id ? null : a)}>
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0 mt-0.5">
                <Building2 size={18} className="text-amber-600" />
              </div>

              {/* Main info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-[var(--text)]">{a.facility}</span>
                  {a.priority === 'HIGH' && (
                    <span className="flex items-center gap-1 text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-medium">
                      <AlertTriangle size={9} /> HIGH PRIORITY
                    </span>
                  )}
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5">
                  <span className="font-mono">{a.no}</span>
                  <span>·</span>
                  <span>{a.type}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Calendar size={10} />{a.date}</span>
                  <span>·</span>
                  <span>Assigned by: {a.assignedBy}</span>
                </div>
              </div>

              {/* Right side */}
              <div className="flex items-center gap-3 shrink-0">
                {a.status === 'IN_PROGRESS' && (
                  <div className="text-right">
                    <div className="text-xs text-[var(--text-muted)] mb-1">{a.done}/{a.total} items</div>
                    <div className="w-24 h-1.5 bg-slate-200 rounded-full">
                      <div className="h-1.5 rounded-full bg-amber-400" style={{width:`${Math.round((a.done/a.total)*100)}%`}} />
                    </div>
                  </div>
                )}
                <span className={`text-xs px-2 py-1 rounded-lg font-medium ${STATUS_STYLE[a.status] ?? 'bg-slate-100 text-slate-600'}`}>
                  {a.status.replace('_',' ')}
                </span>
              </div>
            </div>

            {/* Expanded detail */}
            {selected?.id === a.id && (
              <div className="mt-4 pt-4 border-t border-[var(--border)]">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  {[
                    { label:'Facility Type',  value: a.facilityType },
                    { label:'Location',       value: `${a.city}, ${a.state}` },
                    { label:'Audit Type',     value: a.type },
                    { label:'Organisation',   value: a.org },
                    { label:'Total Items',    value: `${a.total} checklist items` },
                    { label:'Completed',      value: `${a.done} items` },
                    { label:'Score',          value: a.score > 0 ? `${a.score}%` : 'Not started' },
                    { label:'Assigned By',    value: a.assignedBy },
                  ].map(d => (
                    <div key={d.label}>
                      <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wide">{d.label}</div>
                      <div className="text-sm font-medium text-[var(--text)] mt-0.5">{d.value}</div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  {a.status === 'IN_PROGRESS' && (
                    <button onClick={e => { e.stopPropagation(); router.push('/auditor/execute') }}
                      className="btn btn-primary text-sm flex items-center gap-2">
                      <Play size={13} /> Resume Audit
                    </button>
                  )}
                  {a.status === 'SCHEDULED' && (
                    <button onClick={e => { e.stopPropagation(); router.push('/auditor/execute') }}
                      className="btn btn-primary text-sm flex items-center gap-2">
                      <Play size={13} /> Start Audit
                    </button>
                  )}
                  {a.status === 'OVERDUE' && (
                    <button onClick={e => { e.stopPropagation(); router.push('/auditor/execute') }}
                      className="btn btn-outline text-sm border-red-400 text-red-600 flex items-center gap-2">
                      <AlertTriangle size={13} /> Start Overdue Audit
                    </button>
                  )}
                  <button onClick={e => e.stopPropagation()}
                    className="btn btn-outline text-sm flex items-center gap-2">
                    <FileText size={13} /> View Details
                  </button>
                  {(a.status === 'APPROVED' || a.status === 'SUBMITTED') && (
                    <button onClick={e => e.stopPropagation()}
                      className="btn btn-outline text-sm flex items-center gap-2">
                      <Clock size={13} /> View Report
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="card text-center py-16 text-[var(--text-muted)]">
            <div className="text-3xl mb-2">📋</div>
            <div className="font-medium">No audits match your filter</div>
            <div className="text-sm mt-1">Try changing the status filter or search term</div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
