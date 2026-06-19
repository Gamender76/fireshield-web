'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import React from 'react'
import { Shield, AlertTriangle, CheckCircle, Clock, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'
import ScoreRing from '@/components/ui/ScoreRing'
import Badge from '@/components/ui/Badge'

const FACILITIES = [
  {
    id: 'F1', name: 'Prestige Tech Tower', location: 'Whitefield', score: 88, nocStatus: 'Valid', nocExpiry: '14 Mar 2027', daysLeft: 268,
    items: [
      { cat: 'Fire NOC', name: 'KSFE Fire NOC', status: 'Valid', due: '14 Mar 2027' },
      { cat: 'Compliance', name: 'Annual Compliance Certificate', status: 'Valid', due: '31 Dec 2026' },
      { cat: 'Equipment', name: 'Sprinkler Test Report', status: 'Valid', due: '05 Jun 2027' },
      { cat: 'Equipment', name: 'Hydrant Pressure Test', status: 'Valid', due: '05 Jun 2027' },
      { cat: 'Documentation', name: 'Escape Route Signage Audit', status: 'Expiring', due: '30 Jul 2026' },
    ]
  },
  {
    id: 'F2', name: 'Koramangala Business Hub', location: 'Koramangala', score: 61, nocStatus: 'Expired', nocExpiry: '31 May 2026', daysLeft: -19,
    items: [
      { cat: 'Fire NOC', name: 'KSFE Fire NOC', status: 'Expired', due: '31 May 2026' },
      { cat: 'Compliance', name: 'Annual Compliance Certificate', status: 'Expired', due: '31 Dec 2025' },
      { cat: 'Equipment', name: 'AMC Certificate — Hochiki', status: 'Expiring', due: '15 Jul 2026' },
      { cat: 'Equipment', name: 'Hydrant Pressure Test', status: 'Missing', due: '—' },
      { cat: 'Documentation', name: 'Emergency Evacuation Drill Record', status: 'Missing', due: '—' },
    ]
  },
]

const statusIcon: Record<string, React.ReactElement> = {
  Valid: <CheckCircle size={13} className="text-green-400" />,
  Expiring: <Clock size={13} className="text-amber-400" />,
  Expired: <AlertTriangle size={13} className="text-red-400" />,
  Missing: <AlertTriangle size={13} className="text-red-500" />,
}

export default function OrgNocPage() {
  const [expanded, setExpanded] = useState<string | null>('F2')

  const totalScore = Math.round(FACILITIES.reduce((a, f) => a + f.score, 0) / FACILITIES.length)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">NOC Readiness — All Facilities</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">Organisation-wide NOC status and gap analysis for Phoenix Group</p>
          </div>
        </div>

        {/* Org-level summary */}
        <div className="grid grid-cols-4 gap-4">
          <div className="card col-span-1 flex flex-col items-center py-4">
            <ScoreRing score={totalScore} size={88} />
            <div className="text-xs text-[var(--text-muted)] mt-2 text-center">Org-wide NOC Readiness</div>
          </div>
          <div className="col-span-3 grid grid-cols-3 gap-4">
            {[
              { label: 'Facilities', value: FACILITIES.length, sub: 'Total', color: 'blue' },
              { label: 'NOC Valid', value: FACILITIES.filter(f => f.nocStatus === 'Valid').length, sub: 'Compliant', color: 'green' },
              { label: 'NOC Expired / Missing', value: FACILITIES.filter(f => f.nocStatus !== 'Valid').length, sub: 'Action required', color: 'red' },
            ].map(k => (
              <div key={k.label} className={`card border-l-4 ${k.color === 'green' ? 'border-green-500' : k.color === 'red' ? 'border-red-500' : 'border-blue-500'}`}>
                <div className="text-3xl font-bold text-[var(--text)]">{k.value}</div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">{k.label}</div>
                <div className={`text-xs font-medium mt-1 ${k.color === 'green' ? 'text-green-400' : k.color === 'red' ? 'text-red-400' : 'text-blue-400'}`}>{k.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Expired alert */}
        {FACILITIES.some(f => f.nocStatus === 'Expired') && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle size={16} className="text-red-400 mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-red-400">Immediate Action Required</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                {FACILITIES.filter(f => f.nocStatus === 'Expired').map(f =>
                  <span key={f.id} className="mr-2">• {f.name} NOC expired {Math.abs(f.daysLeft)} days ago</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Facility cards */}
        <div className="space-y-4">
          {FACILITIES.map(f => (
            <div key={f.id} className={`card border ${f.nocStatus === 'Expired' ? 'border-red-500/40' : 'border-[var(--border)]'}`}>
              <div className="flex items-center justify-between cursor-pointer" onClick={() => setExpanded(expanded === f.id ? null : f.id)}>
                <div className="flex items-center gap-4">
                  <ScoreRing score={f.score} size={52} />
                  <div>
                    <div className="font-semibold text-[var(--text)]">{f.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{f.location}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Shield size={12} className={f.nocStatus === 'Valid' ? 'text-green-400' : 'text-red-400'} />
                      <span className={`text-xs font-medium ${f.nocStatus === 'Valid' ? 'text-green-400' : 'text-red-400'}`}>
                        NOC {f.nocStatus} — {f.daysLeft > 0 ? `${f.daysLeft} days left` : `${Math.abs(f.daysLeft)} days overdue`}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge status={f.nocStatus} />
                  <button className="text-[var(--text-muted)]">{expanded === f.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
                </div>
              </div>

              {expanded === f.id && (
                <div className="mt-4 pt-4 border-t border-[var(--border)]">
                  <table className="data-table">
                    <thead><tr><th>Category</th><th>Requirement</th><th>Status</th><th>Due / Expiry</th><th>Action</th></tr></thead>
                    <tbody>
                      {f.items.map((item, i) => (
                        <tr key={i}>
                          <td><Badge status="gray" label={item.cat} size="sm" /></td>
                          <td className="text-sm text-[var(--text)]">{item.name}</td>
                          <td><div className="flex items-center gap-1">{statusIcon[item.status]}<Badge status={item.status} size="sm" /></div></td>
                          <td className="text-sm text-[var(--text-muted)]">{item.due}</td>
                          <td>
                            <button className="btn btn-outline text-xs py-1 flex items-center gap-1">
                              <ExternalLink size={11} />
                              {item.status === 'Missing' ? 'Upload' : item.status === 'Expired' ? 'Renew' : 'View'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
