'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { mockAudits } from '@/lib/data/mockData'

export default function OrgAuditsPage() {
  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Audits — Phoenix Group</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">{mockAudits.length} audits across all facilities</p>
        </div>
        <button className="btn btn-primary text-sm">+ Schedule Audit</button>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr><th>Audit No</th><th>Facility</th><th>Type</th><th>Status</th><th>Date</th><th>Progress</th><th>Score</th><th>Auditor</th><th>Priority</th></tr>
          </thead>
          <tbody>
            {mockAudits.map(a => (
              <tr key={a.id}>
                <td className="font-mono text-xs text-blue-600 font-medium">{a.no}</td>
                <td className="font-medium text-sm text-[var(--text)]">{a.facility}</td>
                <td className="text-sm">{a.type}</td>
                <td><Badge label={a.status} size="sm" /></td>
                <td className="text-sm">{a.date}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full">
                      <div className="h-1.5 rounded-full bg-amber-400" style={{ width:`${a.total>0?(a.done/a.total)*100:0}%` }} />
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">{a.done}/{a.total}</span>
                  </div>
                </td>
                <td className="font-semibold text-sm">{a.score>0?`${a.score}%`:'—'}</td>
                <td className="text-sm">{a.auditor}</td>
                <td><Badge label={a.priority} size="sm" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}
