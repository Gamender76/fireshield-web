'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { mockCAs } from '@/lib/data/mockData'
import { useState } from 'react'

export default function AuditorFindingsPage() {
  const [filter, setFilter] = useState('ALL')
  const myFindings = mockCAs
  const filtered = filter === 'ALL' ? myFindings : myFindings.filter(c => c.severity === filter || c.status === filter)

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">My Findings</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Priya Nair · Findings raised across all audits</p>
        </div>
        <button className="btn btn-primary text-sm">+ New Finding</button>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {['ALL','CRITICAL','MAJOR','MINOR','OPEN','IN_PROGRESS','CLOSED'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
              filter === f ? 'bg-amber-400 border-amber-400 text-slate-900' : 'border-[var(--border)] text-[var(--text-muted)] hover:bg-slate-50'
            }`}>{f}</button>
        ))}
        <span className="text-sm text-[var(--text-muted)] self-center ml-auto">{filtered.length} findings</span>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr><th>CA No</th><th>Finding</th><th>Facility</th><th>Category</th><th>Severity</th><th>Status</th><th>Standard</th><th>Due Date</th></tr>
          </thead>
          <tbody>
            {filtered.map(ca => (
              <tr key={ca.id}>
                <td className="font-mono text-xs text-blue-600 font-medium">{ca.no}</td>
                <td className="max-w-[240px]"><div className="text-sm text-[var(--text)] line-clamp-2">{ca.finding}</div></td>
                <td className="text-xs text-[var(--text-muted)]">{ca.facility?.split(' ').slice(0,2).join(' ')}</td>
                <td className="text-xs">{ca.category}</td>
                <td><Badge label={ca.severity} size="sm" /></td>
                <td><Badge label={ca.status} size="sm" /></td>
                <td className="font-mono text-xs text-[var(--text-muted)]">{ca.std}</td>
                <td className="text-sm">{ca.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}
