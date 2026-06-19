'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import KpiCard from '@/components/ui/KpiCard'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { BarChart, LineChart, DonutChart } from '@/components/charts/Charts'
import { adminStats, organizations, allOrgAudits } from '@/lib/data/mockData'
import { useState } from 'react'
import AnimatedNumber from '@/components/ui/AnimatedNumber'

const TABS = ['Overview','Organisations','Users','Audits','Compliance','Settings']

export default function AdminPage() {
  const [tab, setTab] = useState('Overview')

  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Platform Administration</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">FireShield AI™ — Enterprise Control Panel · {new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm">Export Report</button>
          <button className="btn btn-primary text-sm">+ Register Org</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[var(--border)] mb-6">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${
              tab === t ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >{t}</button>
        ))}
      </div>

      {tab === 'Overview' && <OverviewTab />}
      {tab === 'Organisations' && <OrgsTab />}
      {tab === 'Audits' && <AuditsTab />}
      {tab !== 'Overview' && tab !== 'Organisations' && tab !== 'Audits' && (
        <div className="card text-center py-16 text-[var(--text-muted)]">
          <div className="text-4xl mb-2">🔧</div>
          <div className="font-medium">{tab} — coming soon</div>
        </div>
      )}
    </DashboardLayout>
  )
}

function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
        <div className="col-span-2 lg:col-span-1 xl:col-span-2">
          <KpiCard label="Platform Compliance" value={`${adminStats.complianceScore}%`} sub="All 10 orgs · 25 facilities" accent="green" trend={{ dir:'up', val:'+2.1% vs last month' }} />
        </div>
        <KpiCard label="Total Orgs" value={<AnimatedNumber value={adminStats.totalOrgs} />} sub="Active subscriptions" />
        <KpiCard label="Facilities" value={<AnimatedNumber value={adminStats.totalFacilities} />} sub="Across 6 states" />
        <KpiCard label="Users" value={<AnimatedNumber value={adminStats.totalUsers} />} sub="Managers + Auditors" />
        <KpiCard label="Total Audits" value={<AnimatedNumber value={adminStats.totalAudits} />} sub="This year" />
        <KpiCard label="Open Findings" value={<AnimatedNumber value={adminStats.openFindings} />} accent="red" sub="Needs action" />
        <KpiCard label="Pending Review" value={<AnimatedNumber value={adminStats.pendingAudits} />} accent="amber" sub="Awaiting approval" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-[var(--text)]">Monthly Audit Volume</h3>
              <p className="text-xs text-[var(--text-muted)]">FY 2025–26 · All organisations</p>
            </div>
            <select className="text-xs border border-[var(--border)] rounded px-2 py-1 bg-transparent text-[var(--text-muted)]">
              <option>FY 2025–26</option>
              <option>FY 2024–25</option>
            </select>
          </div>
          <BarChart data={adminStats.auditsByMonth} xKey="month" bars={[{ key:'count', label:'Audits', color:'#fbbf24' }]} />
        </div>
        <div className="card flex flex-col items-center justify-center gap-4">
          <h3 className="font-semibold text-[var(--text)] self-start">Platform Health</h3>
          <div className="flex gap-6">
            <ScoreRing score={adminStats.complianceScore} size={88} label="Compliance" />
            <ScoreRing score={adminStats.riskScore} size={88} label="Risk Score" />
            <ScoreRing score={adminStats.readinessScore} size={88} label="NOC Ready" />
          </div>
        </div>
      </div>

      {/* Compliance trend + risk dist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-1">Compliance Trend</h3>
          <p className="text-xs text-[var(--text-muted)] mb-4">6-month rolling average</p>
          <LineChart data={adminStats.complianceTrend} xKey="month" lines={[{ key:'score', label:'Compliance %', color:'#22c55e' }]} />
        </div>
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-1">Risk Distribution</h3>
          <p className="text-xs text-[var(--text-muted)] mb-4">Facilities by risk level</p>
          <DonutChart data={adminStats.riskDist} nameKey="level" valueKey="count" />
        </div>
      </div>
    </div>
  )
}

function OrgsTab() {
  const [search, setSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState('ALL')
  const filtered = organizations.filter(o =>
    (riskFilter === 'ALL' || o.risk === riskFilter) &&
    o.name.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div className="space-y-4">
      <div className="flex gap-3 items-center">
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search organisations…"
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm flex-1 max-w-xs bg-transparent focus:outline-none focus:border-amber-400"
        />
        <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Risk Levels</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <span className="text-sm text-[var(--text-muted)]">{filtered.length} orgs</span>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Organisation</th><th>Industry</th><th>GST</th><th>Facilities</th>
              <th>Compliance</th><th>Risk</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id}>
                <td>
                  <div className="font-medium text-[var(--text)]">{o.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{o.id}</div>
                </td>
                <td>{o.industry}</td>
                <td className="font-mono text-xs">{o.gst}</td>
                <td className="text-center font-medium">{o.facilities}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full max-w-[80px]">
                      <div className="h-1.5 rounded-full" style={{ width:`${o.compliance}%`, background: o.compliance>=85?'#22c55e':o.compliance>=70?'#f59e0b':'#ef4444' }} />
                    </div>
                    <span className="text-sm font-medium">{o.compliance}%</span>
                  </div>
                </td>
                <td><Badge label={o.risk} /></td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost text-xs px-2 py-1">View</button>
                    <button className="btn btn-outline text-xs px-2 py-1">Audit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function AuditsTab() {
  const [statusFilter, setStatusFilter] = useState('ALL')
  const filtered = allOrgAudits.filter(a => statusFilter === 'ALL' || a.status === statusFilter)
  return (
    <div className="space-y-4">
      <div className="flex gap-3 items-center">
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Statuses</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="APPROVED">Approved</option>
          <option value="OVERDUE">Overdue</option>
        </select>
        <span className="text-sm text-[var(--text-muted)]">{filtered.length} audits</span>
      </div>
      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr><th>Audit No</th><th>Facility</th><th>Organisation</th><th>Type</th><th>Status</th><th>Progress</th><th>Score</th><th>Auditor</th></tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id}>
                <td className="font-mono text-xs font-medium text-blue-600">{a.no}</td>
                <td>
                  <div className="font-medium text-sm text-[var(--text)]">{a.facility}</div>
                  <div className="text-xs text-[var(--text-muted)]">{a.date}</div>
                </td>
                <td className="text-sm">{a.org}</td>
                <td className="text-xs text-[var(--text-muted)]">{a.type}</td>
                <td><Badge label={a.status} /></td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full">
                      <div className="h-1.5 rounded-full bg-amber-400" style={{ width:`${a.total>0?(a.done/a.total)*100:0}%` }} />
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">{a.done}/{a.total}</span>
                  </div>
                </td>
                <td className="font-semibold text-sm">{a.score > 0 ? `${a.score}%` : '—'}</td>
                <td className="text-sm">{a.auditor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
