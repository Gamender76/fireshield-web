'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { FileText, Download, Clock, CheckCircle, BarChart2, Shield, AlertTriangle, Calendar } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const REPORTS = [
  { id: 'R001', name: 'Monthly Fire Safety Summary — May 2026', type: 'Monthly', generated: '01 Jun 2026', status: 'Ready', size: '2.4 MB', pages: 18 },
  { id: 'R002', name: 'Post-Audit Compliance Report — A-2026-014', type: 'Audit', generated: '15 Jun 2026', status: 'Ready', size: '3.1 MB', pages: 24 },
  { id: 'R003', name: 'CAPA Status Report — Q1 2026', type: 'CAPA', generated: '05 Apr 2026', status: 'Ready', size: '1.8 MB', pages: 12 },
  { id: 'R004', name: 'NOC Readiness Assessment — Prestige Tech Tower', type: 'NOC', generated: '10 Jun 2026', status: 'Ready', size: '4.2 MB', pages: 31 },
  { id: 'R005', name: 'Equipment AMC & Inspection Status', type: 'Equipment', generated: '18 Jun 2026', status: 'Ready', size: '1.1 MB', pages: 8 },
  { id: 'R006', name: 'Monthly Fire Safety Summary — Jun 2026', type: 'Monthly', generated: '—', status: 'Scheduled', size: '—', pages: 0 },
  { id: 'R007', name: 'Annual Fire Safety Audit Report 2025–26', type: 'Annual', generated: '—', status: 'Generating', size: '—', pages: 0 },
]

const TEMPLATES = [
  { name: 'Monthly Safety Summary', icon: Calendar, desc: 'KPIs, findings, and CAPA summary for the month', freq: 'Monthly' },
  { name: 'Post-Audit Compliance', icon: CheckCircle, desc: 'Detailed audit results against NBC 2016 checklist', freq: 'Per Audit' },
  { name: 'NOC Readiness Report', icon: Shield, desc: 'Checklist-based readiness score with gap analysis', freq: 'On Demand' },
  { name: 'CAPA Tracker Export', icon: AlertTriangle, desc: 'Open/closed corrective actions with status and owner', freq: 'Weekly' },
  { name: 'Equipment Health Report', icon: BarChart2, desc: 'AMC status, fault flags, and upcoming inspections', freq: 'Monthly' },
  { name: 'Regulatory Submission Pack', icon: FileText, desc: 'Complete document bundle for BBMP/KSFE submission', freq: 'Annual' },
]

const TYPE_COLOR: Record<string, string> = {
  Monthly: 'blue', Audit: 'purple', CAPA: 'amber', NOC: 'green', Equipment: 'gray', Annual: 'purple',
}

export default function ManagerReportsPage() {
  const [tab, setTab] = useState<'reports' | 'templates'>('reports')
  const [generating, setGenerating] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Reports</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">Generate, download, and schedule fire safety reports for Prestige Tech Tower</p>
          </div>
          <button className="btn btn-primary text-sm">+ Generate Report</button>
        </div>

        <div className="flex gap-1 border-b border-[var(--border)]">
          {(['reports', 'templates'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-medium capitalize border-b-2 transition-colors ${tab === t ? 'border-amber-400 text-amber-400' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
              {t === 'reports' ? 'My Reports' : 'Report Templates'}
            </button>
          ))}
        </div>

        {tab === 'reports' && (
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead><tr><th>Report Name</th><th>Type</th><th>Generated</th><th>Pages</th><th>Size</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {REPORTS.map(r => (
                  <tr key={r.id}>
                    <td><div className="flex items-center gap-2"><FileText size={14} className="text-[var(--text-muted)]" /><span className="font-medium text-[var(--text)] text-sm">{r.name}</span></div></td>
                    <td><Badge status={TYPE_COLOR[r.type]} label={r.type} /></td>
                    <td className="text-sm text-[var(--text-muted)]">{r.generated}</td>
                    <td className="text-sm text-[var(--text-muted)]">{r.pages > 0 ? `${r.pages} pp` : '—'}</td>
                    <td className="text-sm text-[var(--text-muted)]">{r.size}</td>
                    <td><Badge status={r.status === 'Ready' ? 'Completed' : r.status === 'Scheduled' ? 'Scheduled' : 'In Progress'} /></td>
                    <td>
                      {r.status === 'Ready' ? (
                        <button className="btn btn-outline text-xs py-1 flex items-center gap-1"><Download size={12} />Download</button>
                      ) : r.status === 'Generating' ? (
                        <span className="text-xs text-amber-400 flex items-center gap-1"><Clock size={12} />Generating…</span>
                      ) : (
                        <span className="text-xs text-[var(--text-muted)]">Pending</span>
                      )}
                    </td>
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
                  <div className="w-9 h-9 rounded-lg bg-amber-400/10 flex items-center justify-center">
                    <t.icon size={18} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-[var(--text)] text-sm">{t.name}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{t.freq}</div>
                  </div>
                </div>
                <p className="text-xs text-[var(--text-muted)] mb-4">{t.desc}</p>
                <button onClick={() => { setGenerating(t.name); setTimeout(() => setGenerating(null), 2500) }}
                  className="btn btn-primary text-xs w-full" disabled={generating === t.name}>
                  {generating === t.name ? 'Generating…' : 'Generate Now'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
