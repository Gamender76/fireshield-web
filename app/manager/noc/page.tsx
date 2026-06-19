'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { useState } from 'react'
import { CheckCircle2, XCircle, AlertTriangle, FileText, Download } from 'lucide-react'
import { clsx } from 'clsx'

const NOC_REQUIREMENTS = [
  { id:'N01', category:'Documentation',   item:'Fire Safety Plan (approved by CFO)', status:'OK',      expiry:'15 Mar 2027', ref:'NBC 1.4'    },
  { id:'N02', category:'Documentation',   item:'Occupancy Certificate (current use)',status:'OK',      expiry:'N/A',          ref:'NBC 1.5'    },
  { id:'N03', category:'Documentation',   item:'Building Completion Certificate',    status:'OK',      expiry:'N/A',          ref:'BBMP'       },
  { id:'N04', category:'Documentation',   item:'Structural Safety Certificate',      status:'OK',      expiry:'Oct 2026',     ref:'IS 456'     },
  { id:'N05', category:'Documentation',   item:'Electrical Fitness Certificate',     status:'EXPIRED', expiry:'05 Apr 2026',  ref:'CEA Regs'   },
  { id:'N06', category:'Documentation',   item:'Lift Inspection Certificate',        status:'OK',      expiry:'Dec 2026',     ref:'Lift Act'   },
  { id:'N07', category:'Systems',         item:'Fire Detection AMC (IS 2189)',       status:'OK',      expiry:'31 Jan 2027',  ref:'IS 2189'    },
  { id:'N08', category:'Systems',         item:'Sprinkler System AMC (IS 15105)',    status:'OK',      expiry:'28 Feb 2027',  ref:'IS 15105'   },
  { id:'N09', category:'Systems',         item:'Hydrant AMC (IS 3844)',              status:'EXPIRING',expiry:'30 Jun 2026',  ref:'IS 3844'    },
  { id:'N10', category:'Systems',         item:'Fire Panel Last Inspection',         status:'OK',      expiry:'10 Jan 2027',  ref:'NBC 5.3'    },
  { id:'N11', category:'Systems',         item:'Emergency Lighting Test Certificate',status:'ISSUE',   expiry:'N/A',          ref:'NBC 4.9'    },
  { id:'N12', category:'Egress',          item:'Exit widths ≥ 1050mm — all exits',  status:'ISSUE',   expiry:'N/A',          ref:'NBC 4.4.1'  },
  { id:'N13', category:'Egress',          item:'Exit staircase clear of obstruction',status:'OK',     expiry:'N/A',          ref:'NBC 4.7.3'  },
  { id:'N14', category:'Egress',          item:'Travel distance ≤ 30m verified',    status:'OK',      expiry:'N/A',          ref:'NBC 4.8.1'  },
  { id:'N15', category:'Staff',           item:'Fire Safety Officer designation',    status:'OK',      expiry:'Mar 2027',     ref:'NBC 6.3'    },
  { id:'N16', category:'Staff',           item:'Fire drill in last 6 months',        status:'OK',      expiry:'N/A',          ref:'NBC 6.2'    },
  { id:'N17', category:'Staff',           item:'Staff fire training records',        status:'OK',      expiry:'N/A',          ref:'NBC 6.4'    },
  { id:'N18', category:'Compliance',      item:'No outstanding court orders',        status:'OK',      expiry:'N/A',          ref:'KSFE Act'   },
  { id:'N19', category:'Compliance',      item:'Hazardous materials declaration',    status:'OK',      expiry:'N/A',          ref:'PESO'       },
  { id:'N20', category:'Compliance',      item:'Public liability insurance current', status:'EXPIRING',expiry:'30 Jul 2026',  ref:'Insurance'  },
]

const CATEGORIES = [...new Set(NOC_REQUIREMENTS.map(r => r.category))]

const STATUS_META: Record<string, { color:string, icon:React.ReactNode, label:string }> = {
  OK:      { color:'text-green-600', icon:<CheckCircle2 size={16} className="text-green-500" />, label:'Compliant' },
  EXPIRING:{ color:'text-amber-600', icon:<AlertTriangle size={16} className="text-amber-500" />, label:'Expiring' },
  EXPIRED: { color:'text-red-600',   icon:<XCircle size={16} className="text-red-500" />, label:'Expired' },
  ISSUE:   { color:'text-red-600',   icon:<XCircle size={16} className="text-red-500" />, label:'Non-Compliant' },
}

export default function NocPage() {
  const ok = NOC_REQUIREMENTS.filter(r => r.status === 'OK').length
  const total = NOC_REQUIREMENTS.length
  const score = Math.round((ok / total) * 100)
  const issues = NOC_REQUIREMENTS.filter(r => r.status !== 'OK')

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">NOC Readiness Calculator</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Phoenix Marketcity Bengaluru · Karnataka Fire Services</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm flex items-center gap-1.5"><Download size={14} /> Export Checklist</button>
          <button className="btn btn-primary text-sm flex items-center gap-1.5"><FileText size={14} /> Generate NOC Application</button>
        </div>
      </div>

      {/* Score summary */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        <div className="card flex items-center gap-5 lg:col-span-1">
          <ScoreRing score={score} size={96} label="Readiness" />
          <div>
            <div className="text-sm font-semibold text-[var(--text)]">NOC Readiness</div>
            <div className={clsx('text-2xl font-bold', score>=90?'text-green-600':score>=75?'text-amber-600':'text-red-600')}>{score}%</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{ok}/{total} requirements met</div>
            <Badge label={score>=90?'APPROVED':'EXPIRING'} size="sm" className="mt-2" />
          </div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600">{ok}</div>
          <div className="text-xs text-[var(--text-muted)] mt-1">Compliant</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-amber-600">{NOC_REQUIREMENTS.filter(r=>r.status==='EXPIRING').length}</div>
          <div className="text-xs text-[var(--text-muted)] mt-1">Expiring Soon</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-red-600">{issues.filter(r=>r.status!=='EXPIRING').length}</div>
          <div className="text-xs text-[var(--text-muted)] mt-1">Issues / Expired</div>
        </div>
      </div>

      {/* Issues banner */}
      {issues.length > 0 && (
        <div className="mb-5 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
            <AlertTriangle size={16} /> {issues.length} items need attention before NOC submission
          </div>
          <div className="space-y-1">
            {issues.map(i => (
              <div key={i.id} className="flex items-center gap-2 text-sm text-amber-700">
                {STATUS_META[i.status].icon}
                <span>{i.item}</span>
                <span className="text-xs text-amber-500">({i.ref})</span>
                {i.expiry !== 'N/A' && <span className="text-xs text-amber-500">· Exp {i.expiry}</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Requirements by category */}
      <div className="space-y-4">
        {CATEGORIES.map(cat => {
          const items = NOC_REQUIREMENTS.filter(r => r.category === cat)
          const catOk = items.filter(r => r.status === 'OK').length
          return (
            <div key={cat} className="card p-0 overflow-hidden">
              <div className="px-5 py-3 bg-slate-50 border-b border-[var(--border)] flex items-center justify-between">
                <span className="font-semibold text-[var(--text)] text-sm">{cat}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[var(--text-muted)]">{catOk}/{items.length}</span>
                  <div className="w-24 h-1.5 bg-slate-200 rounded-full">
                    <div className="h-1.5 rounded-full bg-green-500" style={{ width:`${(catOk/items.length)*100}%` }} />
                  </div>
                </div>
              </div>
              <table className="data-table">
                <tbody>
                  {items.map(req => (
                    <tr key={req.id}>
                      <td className="w-8 pl-5">
                        {STATUS_META[req.status].icon}
                      </td>
                      <td className="font-medium text-[var(--text)]">{req.item}</td>
                      <td className="font-mono text-xs text-[var(--text-muted)]">{req.ref}</td>
                      <td>
                        <span className={clsx('text-xs font-semibold', STATUS_META[req.status].color)}>
                          {STATUS_META[req.status].label}
                        </span>
                      </td>
                      <td className="text-sm text-[var(--text-muted)]">{req.expiry !== 'N/A' ? `Exp: ${req.expiry}` : '—'}</td>
                      <td>
                        {req.status !== 'OK' && (
                          <button className="btn btn-outline text-xs px-2 py-1">
                            {req.status === 'EXPIRING' ? 'Renew' : 'Resolve'}
                          </button>
                        )}
                        {req.status === 'OK' && (
                          <button className="btn btn-ghost text-xs px-2 py-1">View Doc</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        })}
      </div>
    </DashboardLayout>
  )
}
