'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { useState } from 'react'
import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react'

const NOC_DATA = [
  { id:'BNG001', name:'Phoenix Marketcity',   type:'Shopping Mall',   zone:'Whitefield',    noc:'Valid',    nocExp:'27 Mar 2027', daysLeft:281, risk:'HIGH',   org:'Phoenix Group'        },
  { id:'BNG002', name:'Prestige Tech Park',   type:'IT Park',         zone:'Sarjapur Road', noc:'Expiring', nocExp:'30 Jul 2026', daysLeft:41,  risk:'MEDIUM', org:'Prestige Group'       },
  { id:'BNG003', name:'UB City',              type:'Mixed Use',       zone:'CBD',           noc:'Valid',    nocExp:'01 Mar 2027', daysLeft:255, risk:'LOW',    org:'UB Group'             },
  { id:'BNG004', name:'Forum Mall',           type:'Shopping Mall',   zone:'Koramangala',   noc:'Valid',    nocExp:'15 Jan 2027', daysLeft:210, risk:'HIGH',   org:'Prestige Group'       },
  { id:'BNG005', name:'Manyata Tech Park',    type:'IT Park',         zone:'Hebbal',        noc:'Valid',    nocExp:'20 Nov 2026', daysLeft:154, risk:'MEDIUM', org:'Embassy Office Parks' },
  { id:'BNG006', name:'Manipal Hospital',     type:'Hospital',        zone:'Old Airport Rd',noc:'Valid',    nocExp:'10 Apr 2027', daysLeft:295, risk:'HIGH',   org:'Manipal Health'       },
  { id:'BNG007', name:'BEL Complex',          type:'Manufacturing',   zone:'Jalahalli',     noc:'Valid',    nocExp:'01 Mar 2027', daysLeft:255, risk:'MEDIUM', org:'BEL'                  },
  { id:'BNG008', name:'Gopalan Mall',         type:'Shopping Mall',   zone:'Banashankari',  noc:'Expired',  nocExp:'01 May 2026', daysLeft:-49, risk:'HIGH',   org:'Gopalan Enterprises'  },
  { id:'BNG009', name:'Embassy Manyata',      type:'IT Campus',       zone:'Hebbal',        noc:'Valid',    nocExp:'30 Sep 2026', daysLeft:103, risk:'LOW',    org:'Embassy Office Parks' },
  { id:'BNG010', name:'Orion Mall',           type:'Shopping Mall',   zone:'Rajajinagar',   noc:'Valid',    nocExp:'30 Aug 2026', daysLeft:72,  risk:'HIGH',   org:'Brigade Group'        },
  { id:'BNG014', name:'Garuda Mall',          type:'Shopping Mall',   zone:'Magrath Road',  noc:'Expiring', nocExp:'31 Aug 2026', daysLeft:73,  risk:'HIGH',   org:'Garuda Venugopal'     },
]

export default function GovtNocPage() {
  const [noticeBuilding, setNoticeBuilding] = useState<string|null>(null)

  const expired = NOC_DATA.filter(b => b.noc === 'Expired')
  const expiring30 = NOC_DATA.filter(b => b.noc === 'Expiring' && b.daysLeft <= 30)
  const expiring90 = NOC_DATA.filter(b => b.noc === 'Expiring' && b.daysLeft > 30)
  const valid = NOC_DATA.filter(b => b.noc === 'Valid')

  const Section = ({ title, items, accent, icon }: { title:string, items:typeof NOC_DATA, accent:string, icon:React.ReactNode }) => (
    <div className={`card border-l-4 ${accent}`}>
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <h3 className="font-semibold text-[var(--text)]">{title}</h3>
        <span className="ml-auto text-sm font-bold text-[var(--text)]">{items.length}</span>
      </div>
      {items.length === 0 && <div className="text-sm text-[var(--text-muted)] text-center py-4">None</div>}
      <div className="space-y-3">
        {items.map(b => (
          <div key={b.id} className="border border-[var(--border)] rounded-xl p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-[var(--text)]">{b.name}</div>
                <div className="text-xs text-[var(--text-muted)]">{b.zone} · {b.type}</div>
                <div className="text-xs text-[var(--text-muted)]">{b.org}</div>
              </div>
              <Badge label={b.risk} size="sm" />
            </div>
            <div className="flex items-center justify-between mt-2">
              <div className="text-xs">
                <span className="text-[var(--text-muted)]">NOC: </span>
                <span className={`font-medium ${b.daysLeft < 0 ? 'text-red-600' : b.daysLeft <= 30 ? 'text-red-600' : b.daysLeft <= 90 ? 'text-amber-600' : 'text-green-600'}`}>
                  {b.nocExp}
                  {b.daysLeft < 0 ? ` (${Math.abs(b.daysLeft)}d overdue)` : ` (${b.daysLeft}d left)`}
                </span>
              </div>
              <button onClick={() => setNoticeBuilding(b.name)}
                className={`text-xs px-2 py-1 rounded-lg font-medium transition-colors ${b.noc === 'Expired' ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-amber-100 text-amber-700 hover:bg-amber-200'}`}>
                {b.noc === 'Expired' ? 'Issue Notice' : 'Send Reminder'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">NOC Tracker</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Bengaluru Urban · {NOC_DATA.length} buildings · Live NOC status</p>
        </div>
      </div>

      {expired.length > 0 && (
        <div className="mb-5 bg-red-50 border border-red-300 rounded-xl px-4 py-3 flex items-center gap-3">
          <AlertTriangle size={16} className="text-red-600" />
          <span className="text-sm text-red-800 font-medium">
            {expired.length} building(s) operating with EXPIRED NOC — initiate closure proceedings immediately.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="card text-center border border-red-200 bg-red-50">
          <div className="text-3xl font-bold text-red-600">{expired.length}</div>
          <div className="text-sm text-red-700 font-medium mt-1">NOC Expired</div>
          <div className="text-xs text-red-500 mt-0.5">Enforcement required</div>
        </div>
        <div className="card text-center border border-amber-200 bg-amber-50">
          <div className="text-3xl font-bold text-amber-600">{expiring30.length + expiring90.length}</div>
          <div className="text-sm text-amber-700 font-medium mt-1">NOC Expiring</div>
          <div className="text-xs text-amber-500 mt-0.5">{expiring30.length} within 30d · {expiring90.length} within 90d</div>
        </div>
        <div className="card text-center border border-green-200 bg-green-50">
          <div className="text-3xl font-bold text-green-600">{valid.length}</div>
          <div className="text-sm text-green-700 font-medium mt-1">NOC Valid</div>
          <div className="text-xs text-green-500 mt-0.5">No immediate action</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Section title="Expired — Enforcement Required" items={expired}
          accent="border-l-red-500" icon={<AlertTriangle size={16} className="text-red-500" />} />
        <Section title="Expiring Within 90 Days" items={[...expiring30, ...expiring90]}
          accent="border-l-amber-400" icon={<Clock size={16} className="text-amber-500" />} />
        <Section title="Valid NOC" items={valid.slice(0,6)}
          accent="border-l-green-500" icon={<CheckCircle2 size={16} className="text-green-500" />} />
      </div>

      {noticeBuilding && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-bold text-lg text-slate-800 mb-1">Issue Enforcement Notice</h3>
            <p className="text-sm text-slate-500 mb-4">{noticeBuilding}</p>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm mb-3">
              <option>Show Cause Notice — NOC Expired</option>
              <option>Closure Order — Operating Without NOC</option>
              <option>Renewal Reminder — NOC Expiring</option>
            </select>
            <textarea rows={2} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm mb-4 resize-none" placeholder="Additional remarks…" />
            <div className="flex gap-3">
              <button className="btn btn-danger flex-1">Issue Notice</button>
              <button onClick={() => setNoticeBuilding(null)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
