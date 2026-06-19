'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { FileText, Download, TrendingUp, Shield, Users, BarChart2, Clock } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts'
import Badge from '@/components/ui/Badge'

const FRI_TREND = [
  { month: 'Jan', score: 72 }, { month: 'Feb', score: 75 }, { month: 'Mar', score: 74 },
  { month: 'Apr', score: 79 }, { month: 'May', score: 81 }, { month: 'Jun', score: 84 },
]
const FACILITY_SCORES = [
  { name: 'Prestige Tech', score: 84 },
  { name: 'Koramangala Hub', score: 61 },
]

const REPORTS = [
  { id: 'OR001', name: 'Q1 2026 Fire Safety Board Report', type: 'Board Report', date: '05 Apr 2026', status: 'Ready', size: '6.2 MB' },
  { id: 'OR002', name: 'Annual Compliance Summary 2025–26', type: 'Annual', date: '15 Mar 2026', status: 'Ready', size: '8.9 MB' },
  { id: 'OR003', name: 'KSFE Regulator Submission Pack — Jun 2026', type: 'Regulatory', date: '18 Jun 2026', status: 'Ready', size: '12.4 MB' },
  { id: 'OR004', name: 'Multi-Facility Risk Comparison Report', type: 'Analysis', date: '01 Jun 2026', status: 'Ready', size: '3.1 MB' },
  { id: 'OR005', name: 'Q2 2026 Fire Safety Board Report', type: 'Board Report', date: '—', status: 'Scheduled', size: '—' },
]

const TEMPLATES = [
  { name: 'Board Safety Report', icon: Shield, desc: 'Executive summary for board/management — KPIs, risk flags, CAPA status' },
  { name: 'Regulator Submission', icon: FileText, desc: 'Full compliance pack for KSFE / BBMP submission with all document links' },
  { name: 'Multi-Facility Comparison', icon: BarChart2, desc: 'Side-by-side FRI and compliance scores across all Phoenix Group facilities' },
  { name: 'Annual Safety Report', icon: TrendingUp, desc: 'Comprehensive annual review — audits, findings, remediation, NOC status' },
  { name: 'Team Performance Report', icon: Users, desc: 'Auditor productivity, CAPA closure rates, and manager responsiveness' },
]

export default function OrgReportsPage() {
  const [tab, setTab] = useState<'overview' | 'library' | 'templates'>('overview')
  const [generating, setGenerating] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Organisation Reports</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">Board-ready fire safety reports and regulatory submissions — Phoenix Group</p>
          </div>
          <button className="btn btn-primary text-sm">+ Generate Report</button>
        </div>

        <div className="flex gap-1 border-b border-[var(--border)]">
          {(['overview', 'library', 'templates'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-medium capitalize border-b-2 transition-colors ${tab === t ? 'border-amber-400 text-amber-400' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
              {t === 'overview' ? 'Overview' : t === 'library' ? 'Report Library' : 'Templates'}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="card">
                <h3 className="font-semibold text-[var(--text)] mb-4 text-sm">Org-wide FRI Trend — 2026</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={FRI_TREND}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <YAxis domain={[60, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12 }} />
                    <Line type="monotone" dataKey="score" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="card">
                <h3 className="font-semibold text-[var(--text)] mb-4 text-sm">Facility Compliance Scores</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={FACILITY_SCORES}>
                    <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12 }} />
                    <Bar dataKey="score" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Avg Compliance Score', value: '72%', sub: 'Across 2 facilities', color: 'amber' },
                { label: 'Open Findings', value: '14', sub: '1 critical', color: 'red' },
                { label: 'NOC Valid Facilities', value: '1 / 2', sub: 'Action needed', color: 'amber' },
              ].map(k => (
                <div key={k.label} className={`card border-l-4 ${k.color === 'green' ? 'border-green-500' : k.color === 'amber' ? 'border-amber-400' : 'border-red-500'}`}>
                  <div className="text-2xl font-bold text-[var(--text)]">{k.value}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{k.label}</div>
                  <div className={`text-xs mt-1 ${k.color === 'red' ? 'text-red-400' : 'text-amber-400'}`}>{k.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'library' && (
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead><tr><th>Report Name</th><th>Type</th><th>Generated</th><th>Size</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {REPORTS.map(r => (
                  <tr key={r.id}>
                    <td><div className="flex items-center gap-2"><FileText size={14} className="text-[var(--text-muted)]" /><span className="font-medium text-sm text-[var(--text)]">{r.name}</span></div></td>
                    <td><Badge status="gray" label={r.type} size="sm" /></td>
                    <td className="text-sm text-[var(--text-muted)]">{r.date}</td>
                    <td className="text-sm text-[var(--text-muted)]">{r.size}</td>
                    <td><Badge status={r.status === 'Ready' ? 'Completed' : 'Scheduled'} /></td>
                    <td>{r.status === 'Ready' ? <button className="btn btn-outline text-xs py-1 flex items-center gap-1"><Download size={12} />Download</button> : <span className="text-xs text-[var(--text-muted)] flex items-center gap-1"><Clock size={11} />Scheduled</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'templates' && (
          <div className="grid grid-cols-3 gap-4">
            {TEMPLATES.map(t => (
              <div key={t.name} className="card hover:border-amber-400 transition-colors">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-400/10 flex items-center justify-center"><t.icon size={18} className="text-amber-400" /></div>
                  <div className="font-semibold text-[var(--text)] text-sm">{t.name}</div>
                </div>
                <p className="text-xs text-[var(--text-muted)] mb-4">{t.desc}</p>
                <button onClick={() => { setGenerating(t.name); setTimeout(() => setGenerating(null), 2000) }}
                  className="btn btn-primary text-xs w-full" disabled={generating === t.name}>
                  {generating === t.name ? 'Generating…' : 'Generate'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
