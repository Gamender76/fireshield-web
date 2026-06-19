'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { Shield, AlertTriangle, CheckCircle, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'

const ORG_COMPLIANCE = [
  { org: 'Phoenix Group', facilities: 2, avgScore: 72, noc: '1/2', capaOpen: 14, trend: '+3%', status: 'Medium' },
  { org: 'Apex Facilities', facilities: 3, avgScore: 68, noc: '2/3', capaOpen: 21, trend: '-2%', status: 'High' },
  { org: 'TechPark Corp', facilities: 4, avgScore: 85, noc: '4/4', capaOpen: 6, trend: '+7%', status: 'Low' },
  { org: 'Metro Retail Ltd', facilities: 2, avgScore: 61, noc: '1/2', capaOpen: 28, trend: '-5%', status: 'High' },
  { org: 'Skyline Dev', facilities: 3, avgScore: 58, noc: '1/3', capaOpen: 34, trend: '-8%', status: 'Critical' },
  { org: 'IT Park Mgmt', facilities: 5, avgScore: 82, noc: '5/5', capaOpen: 9, trend: '+5%', status: 'Low' },
  { org: 'Retail Estates', facilities: 4, avgScore: 74, noc: '3/4', capaOpen: 16, trend: '+1%', status: 'Medium' },
  { org: 'Prestige Estates', facilities: 6, avgScore: 79, noc: '5/6', capaOpen: 11, trend: '+4%', status: 'Medium' },
  { org: 'Sobha Ltd', facilities: 3, avgScore: 88, noc: '3/3', capaOpen: 4, trend: '+6%', status: 'Low' },
  { org: 'Brigade Group', facilities: 4, avgScore: 65, noc: '2/4', capaOpen: 22, trend: '-3%', status: 'High' },
]

const NBC_SECTIONS = [
  { section: 'A — Means of Escape', avgScore: 82, orgsBelow: 2 },
  { section: 'B — Emergency Lighting', avgScore: 74, orgsBelow: 4 },
  { section: 'C — Fire Detection', avgScore: 79, orgsBelow: 3 },
  { section: 'D — Sprinkler System', avgScore: 68, orgsBelow: 5 },
  { section: 'E — Hydrant System', avgScore: 71, orgsBelow: 4 },
  { section: 'F — Extinguishers', avgScore: 85, orgsBelow: 1 },
  { section: 'G — Building Services', avgScore: 63, orgsBelow: 6 },
  { section: 'H — Documentation', avgScore: 77, orgsBelow: 3 },
]

const TREND_DATA = [
  { month: 'Jan', platform: 71 }, { month: 'Feb', platform: 73 },
  { month: 'Mar', platform: 72 }, { month: 'Apr', platform: 75 },
  { month: 'May', platform: 77 }, { month: 'Jun', platform: 76 },
]

export default function AdminCompliancePage() {
  const [expanded, setExpanded] = useState<string | null>(null)
  const [riskFilter, setRiskFilter] = useState('All')

  const filtered = ORG_COMPLIANCE.filter(o => riskFilter === 'All' || o.status === riskFilter)
  const platformAvg = Math.round(ORG_COMPLIANCE.reduce((s, o) => s + o.avgScore, 0) / ORG_COMPLIANCE.length)

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Compliance Overview</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">Platform-wide NBC 2016 compliance health across all registered organisations</p>
          </div>
          <button className="btn btn-outline text-sm">Export Compliance Report</button>
        </div>

        {/* Platform KPIs */}
        <div className="grid grid-cols-4 gap-4">
          <div className="card flex flex-col items-center py-4">
            <ScoreRing score={platformAvg} size={88} />
            <div className="text-xs text-[var(--text-muted)] mt-2">Platform Avg Score</div>
          </div>
          {[
            { label: 'Critical Risk Orgs', value: ORG_COMPLIANCE.filter(o => o.status === 'Critical').length, color: 'red' },
            { label: 'High Risk Orgs', value: ORG_COMPLIANCE.filter(o => o.status === 'High').length, color: 'amber' },
            { label: 'Total Open CAPAs', value: ORG_COMPLIANCE.reduce((s, o) => s + o.capaOpen, 0), color: 'amber' },
          ].map(k => (
            <div key={k.label} className={`card border-l-4 ${k.color === 'red' ? 'border-red-500' : 'border-amber-400'}`}>
              <div className="text-3xl font-bold text-[var(--text)]">{k.value}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{k.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* NBC Section breakdown */}
          <div className="card">
            <h3 className="font-semibold text-[var(--text)] mb-4 text-sm">NBC 2016 Section Scores — Platform Average</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={NBC_SECTIONS} layout="vertical">
                <XAxis type="number" domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                <YAxis type="category" dataKey="section" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} width={160} />
                <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12 }} />
                <Bar dataKey="avgScore" fill="#f59e0b" radius={[0, 4, 4, 0]} name="Avg Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Platform trend */}
          <div className="card">
            <h3 className="font-semibold text-[var(--text)] mb-4 text-sm">Platform Compliance Trend — 2026</h3>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={TREND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                <YAxis domain={[60, 90]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)', fontSize: 12 }} />
                <Line type="monotone" dataKey="platform" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} name="Platform Avg" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk filter */}
        <div className="flex gap-2">
          {['All', 'Critical', 'High', 'Medium', 'Low'].map(r => (
            <button key={r} onClick={() => setRiskFilter(r)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${riskFilter === r ? 'bg-amber-400 text-black' : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
              {r}
            </button>
          ))}
        </div>

        {/* Org compliance table */}
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead><tr><th>Organisation</th><th>Facilities</th><th>Avg Score</th><th>NOC Status</th><th>Open CAPAs</th><th>Trend</th><th>Risk</th><th></th></tr></thead>
            <tbody>
              {filtered.map(o => (
                <>
                  <tr key={o.org} className="cursor-pointer" onClick={() => setExpanded(expanded === o.org ? null : o.org)}>
                    <td className="font-semibold text-[var(--text)]">{o.org}</td>
                    <td className="text-sm text-[var(--text-muted)]">{o.facilities}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-[var(--border)] rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${o.avgScore >= 80 ? 'bg-green-500' : o.avgScore >= 70 ? 'bg-amber-400' : 'bg-red-500'}`} style={{ width: `${o.avgScore}%` }} />
                        </div>
                        <span className="text-sm text-[var(--text)]">{o.avgScore}%</span>
                      </div>
                    </td>
                    <td className="text-sm text-[var(--text-muted)]">{o.noc}</td>
                    <td className={`text-sm font-medium ${o.capaOpen > 20 ? 'text-red-400' : o.capaOpen > 10 ? 'text-amber-400' : 'text-green-400'}`}>{o.capaOpen}</td>
                    <td className={`text-sm font-medium ${o.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{o.trend}</td>
                    <td><Badge status={o.status} /></td>
                    <td>{expanded === o.org ? <ChevronUp size={14} className="text-[var(--text-muted)]" /> : <ChevronDown size={14} className="text-[var(--text-muted)]" />}</td>
                  </tr>
                  {expanded === o.org && (
                    <tr key={`${o.org}-exp`}>
                      <td colSpan={8}>
                        <div className="py-2 px-4 bg-[var(--bg)] text-xs text-[var(--text-muted)] flex gap-6">
                          <span>NBC Section weakest: <strong className="text-[var(--text)]">G — Building Services</strong></span>
                          <span>Last audit: <strong className="text-[var(--text)]">14 Jun 2026</strong></span>
                          <span>Next scheduled: <strong className="text-[var(--text)]">14 Sep 2026</strong></span>
                          <button className="ml-auto btn btn-outline text-xs py-0.5">View Org Dashboard →</button>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}
