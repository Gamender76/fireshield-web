'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { FileText, Download, Eye, Star } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'

const AUDIT_REPORTS = [
  { id: 'AR001', facility: 'Prestige Tech Tower', org: 'Phoenix Group', date: '14 Jun 2026', score: 84, findings: 3, status: 'Submitted', type: 'Scheduled' },
  { id: 'AR002', facility: 'UB City Mall', org: 'Apex Facilities', date: '10 Jun 2026', score: 71, findings: 7, status: 'Submitted', type: 'Urgent' },
  { id: 'AR003', facility: 'Manyata Embassy Park', org: 'TechPark Corp', date: '05 Jun 2026', score: 91, findings: 1, status: 'Approved', type: 'Annual' },
  { id: 'AR004', facility: 'Indiranagar Metro Plaza', org: 'Metro Retail Ltd', date: '28 May 2026', score: 63, findings: 11, status: 'Under Review', type: 'Follow-up' },
  { id: 'AR005', facility: 'Koramangala Business Hub', org: 'Phoenix Group', date: '20 May 2026', score: 78, findings: 5, status: 'Approved', type: 'Scheduled' },
  { id: 'AR006', facility: 'Hebbal Skyview Tower', org: 'Skyline Dev', date: '12 May 2026', score: 55, findings: 14, status: 'Returned', type: 'Unannounced' },
]

export default function AuditorReportsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = AUDIT_REPORTS.filter(r =>
    (statusFilter === 'All' || r.status === statusFilter) &&
    (r.facility.toLowerCase().includes(search.toLowerCase()) || r.org.toLowerCase().includes(search.toLowerCase()))
  )

  const avg = Math.round(AUDIT_REPORTS.reduce((a, r) => a + r.score, 0) / AUDIT_REPORTS.length)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">My Audit Reports</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">All completed audits — download PDF or view findings</p>
          </div>
        </div>

        {/* KPI strip */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Audits', value: AUDIT_REPORTS.length, color: 'blue' },
            { label: 'Avg Score', value: `${avg}%`, color: avg >= 80 ? 'green' : avg >= 70 ? 'amber' : 'red' },
            { label: 'Approved', value: AUDIT_REPORTS.filter(r => r.status === 'Approved').length, color: 'green' },
            { label: 'Pending Review', value: AUDIT_REPORTS.filter(r => r.status === 'Under Review' || r.status === 'Submitted').length, color: 'amber' },
          ].map(k => (
            <div key={k.label} className={`card border-l-4 ${k.color === 'green' ? 'border-green-500' : k.color === 'amber' ? 'border-amber-400' : k.color === 'red' ? 'border-red-500' : 'border-blue-500'}`}>
              <div className="text-2xl font-bold text-[var(--text)]">{k.value}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{k.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search facility or org…"
            className="border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] rounded-lg px-3 py-2 text-sm w-64 focus:outline-none focus:border-amber-400" />
          {['All', 'Approved', 'Submitted', 'Under Review', 'Returned'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${statusFilter === s ? 'bg-amber-400 text-black' : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
              {s}
            </button>
          ))}
        </div>

        {/* Reports grid */}
        <div className="grid grid-cols-2 gap-4">
          {filtered.map(r => (
            <div key={r.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge status={r.type === 'Urgent' || r.type === 'Unannounced' ? 'red' : 'blue'} label={r.type} size="sm" />
                    <span className="text-xs text-[var(--text-muted)]">{r.id}</span>
                  </div>
                  <div className="font-semibold text-[var(--text)]">{r.facility}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{r.org} • {r.date}</div>
                  <div className="flex items-center gap-3 mt-3">
                    <Badge status={r.status} />
                    <span className="text-xs text-[var(--text-muted)]">{r.findings} finding{r.findings !== 1 ? 's' : ''}</span>
                  </div>
                </div>
                <ScoreRing score={r.score} size={64} />
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-[var(--border)]">
                <button className="btn btn-outline text-xs flex items-center gap-1"><Eye size={12} />View</button>
                <button className="btn btn-outline text-xs flex items-center gap-1"><Download size={12} />PDF</button>
                <button className="btn btn-ghost text-xs flex items-center gap-1 ml-auto text-[var(--text-muted)]"><Star size={12} />Save</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
