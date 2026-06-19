'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { Search, Calendar, ChevronDown, Eye, FileText } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'

const ALL_AUDITS = [
  { id: 'A-2026-014', facility: 'Prestige Tech Tower', org: 'Phoenix Group', auditor: 'Priya Nair', date: '14 Jun 2026', score: 84, findings: 3, status: 'Completed', type: 'Scheduled' },
  { id: 'A-2026-013', facility: 'UB City Mall', org: 'Apex Facilities', auditor: 'Rahul Sharma', date: '10 Jun 2026', score: 71, findings: 7, status: 'Submitted', type: 'Urgent' },
  { id: 'A-2026-012', facility: 'Manyata Embassy Park', org: 'TechPark Corp', auditor: 'Priya Nair', date: '05 Jun 2026', score: 91, findings: 1, status: 'Approved', type: 'Annual' },
  { id: 'A-2026-011', facility: 'Indiranagar Metro Plaza', org: 'Metro Retail Ltd', auditor: 'Amit Rao', date: '28 May 2026', score: 63, findings: 11, status: 'Under Review', type: 'Follow-up' },
  { id: 'A-2026-010', facility: 'Koramangala Business Hub', org: 'Phoenix Group', auditor: 'Priya Nair', date: '20 May 2026', score: 78, findings: 5, status: 'Approved', type: 'Scheduled' },
  { id: 'A-2026-009', facility: 'Hebbal Skyview Tower', org: 'Skyline Dev', auditor: 'Rahul Sharma', date: '12 May 2026', score: 55, findings: 14, status: 'Returned', type: 'Unannounced' },
  { id: 'A-2026-008', facility: 'Whitefield IT Park', org: 'IT Park Mgmt', auditor: 'Amit Rao', date: '05 May 2026', score: 82, findings: 4, status: 'Approved', type: 'Scheduled' },
  { id: 'A-2026-007', facility: 'Jayanagar Shopping Centre', org: 'Retail Estates', auditor: 'Priya Nair', date: '28 Apr 2026', score: 67, findings: 8, status: 'Approved', type: 'Annual' },
  { id: 'A-2026-006', facility: 'Prestige Tech Tower', org: 'Phoenix Group', auditor: 'Rahul Sharma', date: '15 Apr 2026', score: 79, findings: 6, status: 'Approved', type: 'Quarterly' },
  { id: 'A-2026-005', facility: 'Electronic City Campus', org: 'IT Park Mgmt', auditor: 'Amit Rao', date: '02 Apr 2026', score: 88, findings: 2, status: 'Approved', type: 'Scheduled' },
  { id: 'A-2026-015', facility: 'Prestige Falcon City', org: 'Prestige Estates', auditor: 'Priya Nair', date: '22 Jun 2026', score: 0, findings: 0, status: 'In Progress', type: 'Scheduled' },
  { id: 'A-2026-016', facility: 'Sobha Dream Acres', org: 'Sobha Ltd', auditor: 'Amit Rao', date: '25 Jun 2026', score: 0, findings: 0, status: 'Scheduled', type: 'Annual' },
]

const STATUS_TABS = ['All', 'Scheduled', 'In Progress', 'Submitted', 'Under Review', 'Approved', 'Returned']

export default function AdminAuditsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')

  const filtered = ALL_AUDITS.filter(a =>
    (statusFilter === 'All' || a.status === statusFilter) &&
    (typeFilter === 'All' || a.type === typeFilter) &&
    (a.facility.toLowerCase().includes(search.toLowerCase()) || a.org.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">All Audits</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">Platform-wide audit management — all organisations and facilities</p>
          </div>
          <button className="btn btn-primary text-sm flex items-center gap-2"><Calendar size={14} />Assign Audit</button>
        </div>

        {/* KPI strip */}
        <div className="grid grid-cols-5 gap-4">
          {[
            { label: 'Total Audits', value: ALL_AUDITS.length, color: 'blue' },
            { label: 'In Progress', value: ALL_AUDITS.filter(a => a.status === 'In Progress').length, color: 'amber' },
            { label: 'Pending Review', value: ALL_AUDITS.filter(a => a.status === 'Submitted' || a.status === 'Under Review').length, color: 'amber' },
            { label: 'Approved', value: ALL_AUDITS.filter(a => a.status === 'Approved').length, color: 'green' },
            { label: 'Avg Score', value: `${Math.round(ALL_AUDITS.filter(a => a.score > 0).reduce((s, a) => s + a.score, 0) / ALL_AUDITS.filter(a => a.score > 0).length)}%`, color: 'purple' },
          ].map(k => (
            <div key={k.label} className={`card border-l-4 ${k.color === 'green' ? 'border-green-500' : k.color === 'amber' ? 'border-amber-400' : k.color === 'red' ? 'border-red-500' : k.color === 'blue' ? 'border-blue-500' : 'border-purple-500'}`}>
              <div className="text-2xl font-bold text-[var(--text)]">{k.value}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{k.label}</div>
            </div>
          ))}
        </div>

        {/* Status tab filter */}
        <div className="flex gap-1 flex-wrap border-b border-[var(--border)] pb-1">
          {STATUS_TABS.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-xs font-medium rounded-t transition-colors ${statusFilter === s ? 'bg-amber-400 text-black' : 'text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
              {s} {s !== 'All' && <span className="ml-1 opacity-70">({ALL_AUDITS.filter(a => a.status === s).length})</span>}
            </button>
          ))}
        </div>

        {/* Search + type filter */}
        <div className="flex gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-2.5 text-[var(--text-muted)]" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search audit ID, facility, org…"
              className="border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] rounded-lg pl-8 pr-3 py-2 text-sm w-72 focus:outline-none focus:border-amber-400" />
          </div>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
            className="border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none">
            {['All', 'Scheduled', 'Annual', 'Quarterly', 'Urgent', 'Unannounced', 'Follow-up'].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead><tr><th>Audit ID</th><th>Facility</th><th>Organisation</th><th>Auditor</th><th>Date</th><th>Type</th><th>Score</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td className="font-mono text-xs text-amber-400">{a.id}</td>
                  <td className="font-medium text-[var(--text)] text-sm">{a.facility}</td>
                  <td className="text-sm text-[var(--text-muted)]">{a.org}</td>
                  <td className="text-sm text-[var(--text-muted)]">{a.auditor}</td>
                  <td className="text-sm text-[var(--text-muted)]">{a.date}</td>
                  <td><Badge status={a.type === 'Urgent' || a.type === 'Unannounced' ? 'red' : 'blue'} label={a.type} size="sm" /></td>
                  <td>{a.score > 0 ? <div className="flex items-center gap-2"><ScoreRing score={a.score} size={32} /><span className="text-xs text-[var(--text)]">{a.score}%</span></div> : <span className="text-xs text-[var(--text-muted)]">—</span>}</td>
                  <td><Badge status={a.status} /></td>
                  <td><div className="flex gap-1">
                    <button className="btn btn-ghost text-xs flex items-center gap-1"><Eye size={11} />View</button>
                    <button className="btn btn-ghost text-xs flex items-center gap-1"><FileText size={11} />Report</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
