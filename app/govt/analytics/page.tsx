'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { TrendingUp, TrendingDown, AlertTriangle, Building2, Shield } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts'
import Badge from '@/components/ui/Badge'

const ZONE_COMPLIANCE = [
  { zone: 'Whitefield', score: 78, buildings: 42, critical: 3 },
  { zone: 'Koramangala', score: 65, buildings: 31, critical: 7 },
  { zone: 'MG Road', score: 82, buildings: 28, critical: 2 },
  { zone: 'Indiranagar', score: 71, buildings: 35, critical: 4 },
  { zone: 'Hebbal', score: 59, buildings: 24, critical: 9 },
  { zone: 'Yelahanka', score: 74, buildings: 19, critical: 2 },
  { zone: 'JP Nagar', score: 68, buildings: 27, critical: 5 },
]

const MONTHLY_AUDITS = [
  { month: 'Jan', completed: 18, failed: 4 }, { month: 'Feb', completed: 22, failed: 3 },
  { month: 'Mar', completed: 19, failed: 6 }, { month: 'Apr', completed: 25, failed: 3 },
  { month: 'May', completed: 21, failed: 5 }, { month: 'Jun', completed: 17, failed: 2 },
]

const NOC_TREND = [
  { month: 'Jan', issued: 12, renewed: 8 }, { month: 'Feb', issued: 15, renewed: 11 },
  { month: 'Mar', issued: 10, renewed: 9 }, { month: 'Apr', issued: 18, renewed: 14 },
  { month: 'May', issued: 14, renewed: 12 }, { month: 'Jun', issued: 11, renewed: 10 },
]

const RISK_DIST = [
  { name: 'Low Risk', value: 89, color: '#22c55e' },
  { name: 'Medium Risk', value: 62, color: '#f59e0b' },
  { name: 'High Risk', value: 28, color: '#f97316' },
  { name: 'Critical', value: 7, color: '#ef4444' },
]

const ENFORCEMENT = [
  { zone: 'Koramangala', notices: 12, closures: 2, fines: 3, trend: 'up' },
  { zone: 'Hebbal', notices: 18, closures: 4, fines: 5, trend: 'up' },
  { zone: 'Whitefield', notices: 6, closures: 0, fines: 1, trend: 'down' },
  { zone: 'Indiranagar', notices: 9, closures: 1, fines: 2, trend: 'flat' },
  { zone: 'MG Road', notices: 4, closures: 0, fines: 0, trend: 'down' },
]

const TABS = ['Overview', 'Zone Comparison', 'Enforcement', 'NOC Analytics']

export default function GovtAnalyticsPage() {
  const [tab, setTab] = useState('Overview')

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Jurisdiction Analytics</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">Bengaluru fire safety compliance — KSFE enforcement intelligence dashboard</p>
          </div>
          <div className="flex gap-2">
            <select className="border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none">
              <option>2026</option><option>2025</option><option>2024</option>
            </select>
            <button className="btn btn-outline text-sm">Export Report</button>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-5 gap-4">
          {[
            { label: 'Total Buildings', value: '186', sub: 'Under jurisdiction', color: 'blue', icon: Building2 },
            { label: 'Avg Compliance', value: '71%', sub: '↑ 4% vs last year', color: 'amber', icon: Shield },
            { label: 'NOC Valid', value: '134', sub: '72% of buildings', color: 'green', icon: Shield },
            { label: 'Critical Risk', value: '7', sub: 'Immediate action', color: 'red', icon: AlertTriangle },
            { label: 'Notices Issued', value: '49', sub: 'YTD 2026', color: 'purple', icon: AlertTriangle },
          ].map(k => (
            <div key={k.label} className={`card border-l-4 ${k.color === 'green' ? 'border-green-500' : k.color === 'amber' ? 'border-amber-400' : k.color === 'red' ? 'border-red-500' : k.color === 'blue' ? 'border-blue-500' : 'border-purple-500'}`}>
              <div className="text-2xl font-bold text-[var(--text)]">{k.value}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{k.label}</div>
              <div className={`text-xs mt-1 ${k.color === 'green' ? 'text-green-400' : k.color === 'amber' ? 'text-amber-400' : k.color === 'red' ? 'text-red-400' : k.color === 'blue' ? 'text-blue-400' : 'text-purple-400'}`}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-[var(--border)]">
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab === t ? 'border-amber-400 text-amber-400' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === 'Overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="card">
                <h3 className="font-semibold text-[var(--text)] mb-4 text-sm">Monthly Audit Volume — 2026</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={MONTHLY_AUDITS}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12 }} />
                    <Bar dataKey="completed" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Passed" />
                    <Bar dataKey="failed" fill="#ef4444" radius={[4, 4, 0, 0]} name="Failed" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="card flex flex-col items-center justify-center">
                <h3 className="font-semibold text-[var(--text)] mb-4 text-sm self-start">Risk Distribution — 186 Buildings</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={RISK_DIST} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${value}`}>
                      {RISK_DIST.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Legend formatter={(v) => <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{v}</span>} />
                    <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {tab === 'Zone Comparison' && (
          <div className="space-y-4">
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-4 text-sm">Zone Compliance Scores</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={ZONE_COMPLIANCE} layout="vertical">
                  <XAxis type="number" domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <YAxis type="category" dataKey="zone" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} width={90} />
                  <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12 }} />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]} fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card p-0 overflow-hidden">
              <table className="data-table">
                <thead><tr><th>Zone</th><th>Buildings</th><th>Compliance Score</th><th>Critical Buildings</th><th>Risk Level</th></tr></thead>
                <tbody>
                  {ZONE_COMPLIANCE.sort((a, b) => a.score - b.score).map(z => (
                    <tr key={z.zone}>
                      <td className="font-medium text-[var(--text)]">{z.zone}</td>
                      <td className="text-sm text-[var(--text-muted)]">{z.buildings}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-[var(--border)] rounded-full h-1.5">
                            <div className={`h-1.5 rounded-full ${z.score >= 80 ? 'bg-green-500' : z.score >= 70 ? 'bg-amber-400' : 'bg-red-500'}`} style={{ width: `${z.score}%` }} />
                          </div>
                          <span className="text-sm text-[var(--text)]">{z.score}%</span>
                        </div>
                      </td>
                      <td className={`text-sm font-medium ${z.critical > 5 ? 'text-red-400' : z.critical > 2 ? 'text-amber-400' : 'text-green-400'}`}>{z.critical}</td>
                      <td><Badge status={z.score >= 80 ? 'Low' : z.score >= 70 ? 'Medium' : z.score >= 60 ? 'High' : 'Critical'} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'Enforcement' && (
          <div className="card p-0 overflow-hidden">
            <table className="data-table">
              <thead><tr><th>Zone</th><th>Show Cause Notices</th><th>Closure Orders</th><th>Penalties Imposed</th><th>Trend</th></tr></thead>
              <tbody>
                {ENFORCEMENT.map(e => (
                  <tr key={e.zone}>
                    <td className="font-medium text-[var(--text)]">{e.zone}</td>
                    <td className="text-sm text-[var(--text-muted)]">{e.notices}</td>
                    <td className={`text-sm font-medium ${e.closures > 0 ? 'text-red-400' : 'text-green-400'}`}>{e.closures}</td>
                    <td className="text-sm text-[var(--text-muted)]">{e.fines > 0 ? `₹${e.fines * 50000 / 1000}K` : '—'}</td>
                    <td>{e.trend === 'up' ? <span className="flex items-center gap-1 text-red-400 text-xs"><TrendingUp size={13} />Worsening</span> : e.trend === 'down' ? <span className="flex items-center gap-1 text-green-400 text-xs"><TrendingDown size={13} />Improving</span> : <span className="text-xs text-[var(--text-muted)]">Stable</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'NOC Analytics' && (
          <div className="card">
            <h3 className="font-semibold text-[var(--text)] mb-4 text-sm">NOC Issuance & Renewals — 2026</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={NOC_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12 }} />
                <Line type="monotone" dataKey="issued" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} name="Issued" />
                <Line type="monotone" dataKey="renewed" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e' }} name="Renewed" />
                <Legend formatter={(v) => <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{v}</span>} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
