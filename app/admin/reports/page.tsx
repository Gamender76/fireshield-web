'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { BarChart, LineChart, DonutChart } from '@/components/charts/Charts'
import { adminStats } from '@/lib/data/mockData'
import { useState } from 'react'
import { Download, FileText, BarChart2, TrendingUp } from 'lucide-react'

const REPORT_TEMPLATES = [
  { id:'R01', name:'Platform Compliance Summary',      desc:'All orgs, FRI scores, NOC status, risk distribution',    format:'PDF+XLS', freq:'Monthly',    pages:12 },
  { id:'R02', name:'Audit Execution Report',           desc:'Checklist results, findings, CAPA status per audit',     format:'PDF',     freq:'Per Audit',  pages:24 },
  { id:'R03', name:'NOC Readiness Assessment',         desc:'Per-facility readiness score, gap analysis, action plan',format:'PDF',     freq:'Quarterly',  pages:8  },
  { id:'R04', name:'CAPA Ageing Report',               desc:'Open findings by severity, days overdue, responsible',   format:'XLS',     freq:'Weekly',     pages:0  },
  { id:'R05', name:'Government Submission Pack',       desc:'NBC compliance summary formatted for authority review',  format:'PDF',     freq:'On Demand',  pages:16 },
  { id:'R06', name:'Equipment Service Report',         desc:'AMC status, next service dates, fault log',             format:'XLS',     freq:'Monthly',    pages:0  },
  { id:'R07', name:'Facility Risk Register',           desc:'Risk rating per facility with mitigation status',        format:'PDF+XLS', freq:'Quarterly',  pages:6  },
  { id:'R08', name:'Annual Fire Safety Report',        desc:'Comprehensive yearly summary for board / regulator',    format:'PDF',     freq:'Annual',     pages:48 },
]

const COMPLIANCE_BY_ORG = [
  { org:'Infosys',   score:91 },{ org:'Apollo',    score:89 },{ org:'TCS',      score:88 },
  { org:'Prestige',  score:85 },{ org:'Brigade',   score:83 },{ org:'DLF',      score:78 },
  { org:'L&T',       score:78 },{ org:'BEL',       score:79 },{ org:'Phoenix',  score:81 },
  { org:'Adani',     score:72 },
]

export default function ReportsPage() {
  const [tab, setTab] = useState('Dashboard')

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Reports Hub</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Platform-wide analytics and exportable reports</p>
        </div>
        <button className="btn btn-primary text-sm flex items-center gap-1.5"><Download size={14} /> Export All Data</button>
      </div>

      <div className="flex gap-1 border-b border-[var(--border)] mb-6">
        {['Dashboard','Report Templates','Scheduled'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${
              tab === t ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}>{t}</button>
        ))}
      </div>

      {tab === 'Dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">Compliance Score by Organisation</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">June 2026 · All 10 organisations</p>
              <BarChart data={COMPLIANCE_BY_ORG} xKey="org" bars={[{ key:'score', label:'Compliance %', color:'#22c55e' }]} height={220} />
            </div>
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">Platform Compliance Trend</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">6-month rolling average</p>
              <LineChart data={adminStats.complianceTrend} xKey="month" lines={[{ key:'score', label:'Avg Compliance %', color:'#fbbf24' }]} height={220} />
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">Monthly Audit Volume</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">FY 2025–26</p>
              <BarChart data={adminStats.auditsByMonth} xKey="month" bars={[{ key:'count', label:'Audits', color:'#3b82f6' }]} height={220} />
            </div>
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-1">Risk Distribution</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">Facilities by risk level</p>
              <DonutChart data={adminStats.riskDist} nameKey="level" valueKey="count" height={220} />
            </div>
          </div>
        </div>
      )}

      {tab === 'Report Templates' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REPORT_TEMPLATES.map(r => (
            <div key={r.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center shrink-0">
                  {r.format.includes('XLS') ? <BarChart2 size={20} className="text-amber-600" /> : <FileText size={20} className="text-amber-600" />}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-[var(--text)] text-sm">{r.name}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{r.desc}</div>
                  <div className="flex items-center gap-3 mt-2 text-xs text-[var(--text-muted)]">
                    <span className="bg-slate-100 px-2 py-0.5 rounded font-mono">{r.format}</span>
                    <span>{r.freq}</span>
                    {r.pages > 0 && <span>~{r.pages} pages</span>}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-[var(--border)]">
                <button className="btn btn-primary text-xs flex-1 flex items-center justify-center gap-1.5"><Download size={12} /> Generate</button>
                <button className="btn btn-outline text-xs px-3">Schedule</button>
                <button className="btn btn-ghost text-xs px-3">Preview</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Scheduled' && (
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-4">Scheduled Reports</h3>
          <div className="space-y-3">
            {[
              { name:'Platform Compliance Summary', freq:'1st of every month', next:'01 Jul 2026', recipients:'Vikram Mehta, Admin User', status:'ACTIVE' },
              { name:'CAPA Ageing Report',           freq:'Every Monday',       next:'22 Jun 2026', recipients:'All Safety Managers',      status:'ACTIVE' },
              { name:'Facility Risk Register',       freq:'Quarterly',         next:'01 Jul 2026', recipients:'Admin User, Govt Officer',  status:'ACTIVE' },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-4 border border-[var(--border)] rounded-xl">
                <div>
                  <div className="font-medium text-[var(--text)] text-sm">{s.name}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{s.freq} · Next: {s.next}</div>
                  <div className="text-xs text-[var(--text-muted)]">To: {s.recipients}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-green-600">{s.status}</span>
                  <button className="btn btn-ghost text-xs px-2 py-1">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
