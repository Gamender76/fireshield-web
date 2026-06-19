'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { useState } from 'react'
import { AlertTriangle, Download, ChevronDown } from 'lucide-react'
import { clsx } from 'clsx'

const FINDINGS = [
  { id:'CF001', building:'Gopalan Mall',           zone:'B1 Car Park',         clause:'NBC 4.7.3',   severity:'CRITICAL', finding:'Exit corridor B1 East blocked by material storage — 4m width reduced to 1.2m. Exit sign non-functional.', status:'OPEN',   raised:'10 Apr 2026', deadline:'25 Apr 2026', action:'Show Cause Issued',  nbcRef:'Chapter 4, Clause 4.7.3 — Escape routes shall be kept free of obstructions at all times.' },
  { id:'CF002', building:'Phoenix Marketcity',     zone:'2F Food Court',       clause:'NBC 5.3.1',   severity:'CRITICAL', finding:'Fire alarm panel zone 2F on permanent bypass — 12 days. No alternate detection in place.',                status:'OPEN',   raised:'07 Jun 2026', deadline:'10 Jun 2026', action:'Notice Pending',     nbcRef:'NBC Clause 5.3.1 — Fire alarm system shall be maintained operational at all times.' },
  { id:'CF003', building:'Forum Mall',             zone:'4F Multiplex',        clause:'NBC 4.4.3',   severity:'CRITICAL', finding:'Emergency exit door to staircase chained from inside during operating hours — 580 occupants at risk.',  status:'OPEN',   raised:'05 Jun 2026', deadline:'06 Jun 2026', action:'Closure Threatened',nbcRef:'NBC Clause 4.4.3 — Exit doors shall not be locked during occupancy.' },
  { id:'CF004', building:'Garuda Mall',            zone:'B2 Car Park',         clause:'NBC 5.5.2',   severity:'MAJOR',    finding:'47 sprinkler heads blocked by renovation material. System coverage less than 40% in affected area.',      status:'IN_PROGRESS',raised:'01 Jun 2026', deadline:'15 Jun 2026', action:'Notice Issued',      nbcRef:'NBC Clause 5.5.2 — Sprinkler heads shall not be obstructed.' },
  { id:'CF005', building:'Orion Mall',             zone:'All floors',          clause:'NBC 4.9.2',   severity:'MAJOR',    finding:'Emergency lighting failed auto-switch test — 14 units on 3F and 4F showing battery failure.',             status:'OPEN',   raised:'08 Jun 2026', deadline:'20 Jun 2026', action:'Reminder Sent',      nbcRef:'NBC Clause 4.9.2 — Emergency lighting shall operate automatically on mains failure.' },
  { id:'CF006', building:'Gopalan Mall',           zone:'All NOC',             clause:'NBC 1.4',     severity:'CRITICAL', finding:'Fire NOC expired 01 May 2026. Building continues to operate in violation — 18,000 daily occupants.',    status:'OPEN',   raised:'02 May 2026', deadline:'02 May 2026', action:'Closure Notice Filed',nbcRef:'NBC Clause 1.4 — A valid Fire NOC is mandatory for the operation of the building.' },
]

export default function GovtFindingsPage() {
  const [expanded, setExpanded] = useState<string|null>(null)
  const [sevFilter, setSevFilter] = useState('ALL')

  const filtered = FINDINGS.filter(f => sevFilter === 'ALL' || f.severity === sevFilter)
  const critical = FINDINGS.filter(f => f.severity === 'CRITICAL' && f.status === 'OPEN').length

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Critical Findings Registry</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Bengaluru Urban District · Enforcement-grade violations requiring action</p>
        </div>
        <button className="btn btn-outline text-sm flex items-center gap-1.5"><Download size={14} /> Export to Authority</button>
      </div>

      {critical > 0 && (
        <div className="mb-5 bg-red-50 border border-red-300 rounded-xl px-4 py-3 flex items-center gap-3">
          <AlertTriangle size={20} className="text-red-600 shrink-0" />
          <div>
            <div className="font-semibold text-red-800">{critical} CRITICAL findings open — immediate enforcement action required</div>
            <div className="text-sm text-red-700">These violations pose immediate risk to life safety. Escalate to Deputy Director if unresolved beyond deadline.</div>
          </div>
        </div>
      )}

      <div className="flex gap-2 mb-4">
        {['ALL','CRITICAL','MAJOR','MINOR'].map(f => (
          <button key={f} onClick={() => setSevFilter(f)}
            className={clsx('px-4 py-1.5 rounded-lg text-sm font-medium border transition-colors',
              sevFilter === f ? 'bg-amber-400 border-amber-400 text-slate-900' : 'border-[var(--border)] text-[var(--text-muted)] hover:bg-slate-50'
            )}>{f}</button>
        ))}
        <span className="text-sm text-[var(--text-muted)] self-center ml-auto">{filtered.length} findings</span>
      </div>

      <div className="space-y-3">
        {filtered.map(f => (
          <div key={f.id} className={clsx('card overflow-hidden border-l-4', f.severity==='CRITICAL'?'border-l-red-500':f.severity==='MAJOR'?'border-l-amber-400':'border-l-blue-400')}>
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="font-mono text-xs text-[var(--text-muted)]">{f.id}</span>
                  <Badge label={f.severity} size="sm" />
                  <Badge label={f.status} size="sm" />
                  <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded">{f.clause}</span>
                  {f.status === 'OPEN' && new Date(f.deadline) < new Date() && (
                    <span className="text-xs bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full">OVERDUE</span>
                  )}
                </div>
                <div className="font-semibold text-[var(--text)]">{f.building} — {f.zone}</div>
                <div className="text-sm text-[var(--text-muted)] mt-1 leading-relaxed">{f.finding}</div>
                <div className="flex gap-4 mt-2 text-xs text-[var(--text-muted)]">
                  <span>Raised: {f.raised}</span>
                  <span className={clsx('font-medium', new Date(f.deadline) < new Date() ? 'text-red-600' : '')}>Deadline: {f.deadline}</span>
                  <span>Action: {f.action}</span>
                </div>
              </div>
            </div>

            {/* Expand panel */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border)]">
              <div className="flex gap-2">
                <button className="btn btn-danger text-xs px-3 py-1.5">Escalate</button>
                <button className="btn btn-outline text-xs px-3 py-1.5">Issue Notice</button>
                <button className="btn btn-ghost text-xs px-3 py-1.5">Mark Resolved</button>
              </div>
              <button onClick={() => setExpanded(expanded === f.id ? null : f.id)}
                className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800">
                NBC Reference <ChevronDown size={12} className={clsx('transition-transform', expanded === f.id && 'rotate-180')} />
              </button>
            </div>

            {expanded === f.id && (
              <div className="mt-3 bg-blue-50 border border-blue-100 rounded-lg p-3">
                <div className="text-xs font-semibold text-blue-800 mb-1">Regulatory Basis — {f.clause}</div>
                <div className="text-sm text-blue-900 leading-relaxed">{f.nbcRef}</div>
                <div className="text-xs text-blue-600 mt-2">Source: National Building Code of India 2016, Bureau of Indian Standards</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
