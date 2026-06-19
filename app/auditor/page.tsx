'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import KpiCard from '@/components/ui/KpiCard'
import Badge from '@/components/ui/Badge'
import { allOrgAudits } from '@/lib/data/mockData'
import { useState } from 'react'

const MY_AUDITS = allOrgAudits.filter(a => a.auditor === 'Priya Nair')

const SCHEDULE = [
  { date:'19 Jun', day:'Thu', label:'Pre-audit site visit — Phoenix Pune',    time:'09:00',  type:'SITE_VISIT'    },
  { date:'20 Jun', day:'Fri', label:'Audit execution — Phoenix Marketcity',   time:'10:00',  type:'EXECUTION'     },
  { date:'23 Jun', day:'Mon', label:'Finding review — Mall of Asia',           time:'14:00',  type:'REVIEW'        },
  { date:'24 Jun', day:'Tue', label:'Report submission — AUD-202606-1096',    time:'17:00',  type:'SUBMISSION'    },
  { date:'25 Jun', day:'Wed', label:'NOC Renewal Audit — Palladium Mumbai',   time:'10:30',  type:'EXECUTION'     },
]

const TYPE_COLOR: Record<string, string> = {
  SITE_VISIT:'bg-blue-100 text-blue-700', EXECUTION:'bg-amber-100 text-amber-700',
  REVIEW:'bg-purple-100 text-purple-700', SUBMISSION:'bg-green-100 text-green-700'
}

export default function AuditorPage() {
  const [tab, setTab] = useState('Dashboard')
  const inProgress = MY_AUDITS.filter(a => a.status === 'IN_PROGRESS').length
  const scheduled = MY_AUDITS.filter(a => a.status === 'SCHEDULED').length
  const submitted = MY_AUDITS.filter(a => a.status === 'SUBMITTED' || a.status === 'APPROVED').length

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Auditor Workspace</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Priya Nair · PN · Phoenix Group Auditor</p>
        </div>
        <button className="btn btn-primary text-sm">Start Audit</button>
      </div>

      <div className="flex gap-1 border-b border-[var(--border)] mb-6">
        {['Dashboard','My Audits','Calendar'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${
              tab === t ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}>{t}</button>
        ))}
      </div>

      {tab === 'Dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard label="In Progress" value={inProgress} accent="amber" sub="Active executions" />
            <KpiCard label="Scheduled" value={scheduled} accent="blue" sub="Upcoming this month" />
            <KpiCard label="Completed" value={submitted} accent="green" sub="Submitted / Approved" />
            <KpiCard label="Avg Score" value="84.9%" accent="green" sub="Last 10 audits" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-3">Active Audits</h3>
              <div className="space-y-3">
                {MY_AUDITS.filter(a => a.status === 'IN_PROGRESS' || a.status === 'SCHEDULED').map(a => (
                  <div key={a.id} className="border border-[var(--border)] rounded-xl p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="font-medium text-[var(--text)] text-sm">{a.facility}</div>
                        <div className="text-xs text-[var(--text-muted)]">{a.no} · {a.type}</div>
                      </div>
                      <Badge label={a.status} size="sm" />
                    </div>
                    {a.status === 'IN_PROGRESS' && (
                      <div>
                        <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1">
                          <span>Progress</span><span>{a.done}/{a.total} checks</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full">
                          <div className="h-2 rounded-full bg-amber-400" style={{ width:`${(a.done/a.total)*100}%` }} />
                        </div>
                      </div>
                    )}
                    <div className="mt-3 flex gap-2">
                      <button className="btn btn-primary text-xs flex-1 py-1.5">
                        {a.status === 'IN_PROGRESS' ? '▶ Continue' : '▶ Start'}
                      </button>
                      <button className="btn btn-outline text-xs px-3 py-1.5">Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-3">This Week's Schedule</h3>
              <div className="space-y-2">
                {SCHEDULE.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50">
                    <div className="text-center shrink-0 w-12">
                      <div className="text-xs text-[var(--text-muted)]">{s.day}</div>
                      <div className="text-sm font-bold text-[var(--text)]">{s.date.split(' ')[0]}</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-[var(--text)]">{s.label}</div>
                      <div className="text-xs text-[var(--text-muted)]">{s.time}</div>
                    </div>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${TYPE_COLOR[s.type]}`}>{s.type.replace('_',' ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'My Audits' && (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>Audit No</th><th>Facility</th><th>Type</th><th>Status</th><th>Date</th><th>Progress</th><th>Score</th></tr>
            </thead>
            <tbody>
              {MY_AUDITS.map(a => (
                <tr key={a.id}>
                  <td className="font-mono text-xs text-blue-600 font-medium">{a.no}</td>
                  <td>
                    <div className="font-medium text-sm text-[var(--text)]">{a.facility}</div>
                    <div className="text-xs text-[var(--text-muted)]">{a.org}</div>
                  </td>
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
                  <td className="font-semibold text-sm">{a.score > 0 ? `${a.score}%` : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'Calendar' && (
        <div className="card text-center py-16 text-[var(--text-muted)]">
          <div className="text-4xl mb-2">📅</div>
          <div className="font-medium">Audit Calendar — coming in Phase 3</div>
        </div>
      )}
    </DashboardLayout>
  )
}
