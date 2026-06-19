'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { mockAudits } from '@/lib/data/mockData'
import { useState } from 'react'
import { Plus } from 'lucide-react'

export default function ManagerAuditsPage() {
  const [statusFilter, setStatusFilter] = useState('ALL')
  const filtered = statusFilter === 'ALL' ? mockAudits : mockAudits.filter(a => a.status === statusFilter)

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Audits — Phoenix Marketcity Bengaluru</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">{mockAudits.length} audits · F001</p>
        </div>
        <button className="btn btn-primary text-sm flex items-center gap-1.5"><Plus size={14}/> Request Audit</button>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {['ALL','IN_PROGRESS','SCHEDULED','SUBMITTED','APPROVED','OVERDUE'].map(f=>(
          <button key={f} onClick={()=>setStatusFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${statusFilter===f?'bg-amber-400 border-amber-400 text-slate-900':'border-[var(--border)] text-[var(--text-muted)] hover:bg-slate-50'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead><tr><th>Audit No</th><th>Type</th><th>Status</th><th>Date</th><th>Progress</th><th>Score</th><th>Auditor</th><th>Priority</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(a=>(
              <tr key={a.id}>
                <td className="font-mono text-xs text-blue-600 font-medium">{a.no}</td>
                <td className="text-sm">{a.type}</td>
                <td><Badge label={a.status} size="sm"/></td>
                <td className="text-sm">{a.date}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full"><div className="h-1.5 rounded-full bg-amber-400" style={{width:`${a.total>0?(a.done/a.total)*100:0}%`}}/></div>
                    <span className="text-xs text-[var(--text-muted)]">{a.done}/{a.total}</span>
                  </div>
                </td>
                <td className="font-semibold text-sm">{a.score>0?`${a.score}%`:'—'}</td>
                <td className="text-sm">{a.auditor}</td>
                <td><Badge label={a.priority} size="sm"/></td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost text-xs px-2 py-1">View</button>
                    {a.status==='SUBMITTED'&&<button className="btn btn-primary text-xs px-2 py-1">Review</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}
