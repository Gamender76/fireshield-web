'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { useState } from 'react'
import { Download, Eye, CheckCircle2, RotateCcw, X } from 'lucide-react'
import { useToast } from '@/components/ui/Toast'

const SUBMISSIONS = [
  { no:'AUD-202606-1089', org:'Phoenix Group',         facility:'Phoenix Marketcity Bengaluru',   type:'Fire Safety Audit',    date:'14 Jun 2026', submitted:'14 Jun 2026', score:78.4, pages:32, status:'PENDING',  auditor:'Priya Nair'    },
  { no:'AUD-202606-2015', org:'Apollo Hospitals Group',facility:'Apollo Hospital Chennai',         type:'NABH Compliance Audit',date:'12 Jun 2026', submitted:'13 Jun 2026', score:88.7, pages:48, status:'APPROVED', auditor:'Ravi Kumar'    },
  { no:'AUD-202606-1096', org:'Phoenix Group',         facility:'Mall of Asia Bengaluru',          type:'Fire Safety Audit',    date:'14 Jun 2026', submitted:'14 Jun 2026', score:81.5, pages:28, status:'PENDING',  auditor:'Priya Nair'    },
  { no:'AUD-202605-3022', org:'Infosys Limited',       facility:'Infosys Campus Mysuru',           type:'Annual Fire Audit',    date:'09 Jun 2026', submitted:'10 Jun 2026', score:84.3, pages:36, status:'RETURNED', auditor:'Suresh Pillai' },
  { no:'AUD-202606-4011', org:'DLF Limited',           facility:'DLF Cyber City Gurugram',         type:'Quarterly Inspection', date:'11 Jun 2026', submitted:'12 Jun 2026', score:61.2, pages:24, status:'PENDING',  auditor:'Divya Menon'   },
  { no:'AUD-202606-5009', org:'Prestige Group',        facility:'Prestige Tech Park Bengaluru',    type:'NOC Renewal Audit',    date:'13 Jun 2026', submitted:'13 Jun 2026', score:85.8, pages:40, status:'APPROVED', auditor:'Kavitha Rajan' },
  { no:'AUD-202605-6004', org:'Brigade Group',         facility:'Brigade Gateway Bengaluru',       type:'Annual Fire Audit',    date:'28 May 2026', submitted:'01 Jun 2026', score:83.6, pages:34, status:'APPROVED', auditor:'Sunil Rao'     },
  { no:'AUD-202606-7002', org:'BEL',                   facility:'BEL Electronics Complex',         type:'Annual Fire Audit',    date:'10 Jun 2026', submitted:'11 Jun 2026', score:79.5, pages:30, status:'PENDING',  auditor:'Ramesh Gupta'  },
]

export default function SubmissionsPage() {
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [approveModal, setApproveModal] = useState<typeof SUBMISSIONS[0]|null>(null)
  const [returnModal, setReturnModal] = useState<typeof SUBMISSIONS[0]|null>(null)
  const [statuses, setStatuses] = useState<Record<string, string>>({})
  const { toast } = useToast()

  const getStatus = (s: typeof SUBMISSIONS[0]) => statuses[s.no] ?? s.status
  const filtered = SUBMISSIONS.filter(s => statusFilter === 'ALL' || getStatus(s) === statusFilter)

  const pending = SUBMISSIONS.filter(s => getStatus(s) === 'PENDING').length
  const approved = SUBMISSIONS.filter(s => getStatus(s) === 'APPROVED').length
  const returned = SUBMISSIONS.filter(s => getStatus(s) === 'RETURNED').length

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Audit Submissions</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Bengaluru Urban District · Audit reports submitted for NOC approval</p>
        </div>
        <button className="btn btn-outline text-sm flex items-center gap-1.5"><Download size={14} /> Export</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label:'Pending Review', count:pending, color:'text-amber-600', bg:'bg-amber-100' },
          { label:'Approved / NOC Issued', count:approved, color:'text-green-600', bg:'bg-green-100' },
          { label:'Returned for Correction', count:returned, color:'text-red-600', bg:'bg-red-100' },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className={`text-3xl font-bold ${s.color}`}>{s.count}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {['ALL','PENDING','APPROVED','RETURNED'].map(f => (
          <button key={f} onClick={() => setStatusFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
              statusFilter === f ? 'bg-amber-400 border-amber-400 text-slate-900' : 'border-[var(--border)] text-[var(--text-muted)] hover:bg-slate-50'
            }`}>{f}</button>
        ))}
        <span className="text-sm text-[var(--text-muted)] self-center ml-auto">{filtered.length} submissions</span>
      </div>

      <div className="space-y-3">
        {filtered.map(s => {
          const status = getStatus(s)
          return (
            <div key={s.no} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-sm font-semibold text-blue-600">{s.no}</span>
                    <Badge label={status} size="sm" />
                    {s.score < 70 && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-semibold">Low Score</span>}
                  </div>
                  <div className="font-semibold text-[var(--text)]">{s.facility}</div>
                  <div className="text-sm text-[var(--text-muted)]">{s.org} · {s.type}</div>
                  <div className="flex gap-4 mt-2 text-xs text-[var(--text-muted)]">
                    <span>Audit Date: {s.date}</span>
                    <span>Submitted: {s.submitted}</span>
                    <span>Auditor: {s.auditor}</span>
                    <span>{s.pages} pages</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className={`text-3xl font-bold ${s.score>=85?'text-green-600':s.score>=70?'text-amber-600':'text-red-600'}`}>{s.score}%</div>
                  <div className="text-xs text-[var(--text-muted)]">Compliance Score</div>
                </div>
              </div>

              <div className="flex gap-2 mt-4 pt-3 border-t border-[var(--border)]">
                <button className="btn btn-ghost text-xs flex items-center gap-1.5"><Eye size={12} /> View Report</button>
                <button className="btn btn-outline text-xs flex items-center gap-1.5"><Download size={12} /> Download PDF</button>
                {status === 'PENDING' && (
                  <>
                    <button onClick={() => setApproveModal(s)}
                      className="btn btn-primary text-xs flex items-center gap-1.5 ml-auto"><CheckCircle2 size={12} /> Approve & Issue NOC</button>
                    <button onClick={() => setReturnModal(s)}
                      className="btn btn-outline text-xs flex items-center gap-1.5"><RotateCcw size={12} /> Return for Correction</button>
                  </>
                )}
                {status === 'APPROVED' && <span className="ml-auto text-xs text-green-600 font-semibold flex items-center gap-1"><CheckCircle2 size={12} /> NOC Issued</span>}
                {status === 'RETURNED' && <span className="ml-auto text-xs text-red-600 font-semibold flex items-center gap-1"><RotateCcw size={12} /> Awaiting Resubmission</span>}
              </div>
            </div>
          )
        })}
      </div>

      {/* Approve Modal */}
      {approveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-bold text-lg text-slate-800 mb-1">Approve & Issue NOC</h3>
            <p className="text-sm text-slate-500 mb-4">{approveModal.no} · {approveModal.facility}</p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
              <div className="text-sm font-semibold text-green-800 mb-1">Audit Score: {approveModal.score}%</div>
              <div className="text-xs text-green-700">Issuing NOC will send a digital certificate to {approveModal.org} and update the KSFE building registry.</div>
            </div>
            <div className="mb-3">
              <label className="text-xs font-semibold text-slate-600 block mb-1">NOC Validity Period</label>
              <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                <option>1 Year (Standard)</option><option>2 Years</option><option>3 Years (High Compliance ≥ 90%)</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="text-xs font-semibold text-slate-600 block mb-1">Conditions / Remarks (optional)</label>
              <textarea rows={2} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none" placeholder="Any conditions attached to this NOC…" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => { setStatuses(p => ({ ...p, [approveModal.no]: 'APPROVED' })); setApproveModal(null); toast('success', 'NOC Issued', `Fire NOC issued for ${approveModal.facility}. Certificate sent to ${approveModal.org}.`) }}
                className="btn btn-primary flex-1">Issue NOC</button>
              <button onClick={() => setApproveModal(null)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Return Modal */}
      {returnModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-bold text-lg text-slate-800 mb-1">Return for Correction</h3>
            <p className="text-sm text-slate-500 mb-4">{returnModal.no} · {returnModal.facility}</p>
            <div className="mb-3">
              <label className="text-xs font-semibold text-slate-600 block mb-1">Reason for Return</label>
              <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm mb-2">
                <option>Incomplete checklist sections</option>
                <option>Critical findings not addressed</option>
                <option>Missing supporting documents</option>
                <option>Score below minimum threshold (70%)</option>
                <option>Audit methodology non-conformity</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="text-xs font-semibold text-slate-600 block mb-1">Detailed Remarks</label>
              <textarea rows={3} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none"
                placeholder="Specify what must be corrected before resubmission…" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => { setStatuses(p => ({ ...p, [returnModal.no]: 'RETURNED' })); setReturnModal(null); toast('warning', 'Report Returned', `${returnModal.facility} has been notified to resubmit with corrections.`) }}
                className="btn btn-danger flex-1">Return Report</button>
              <button onClick={() => setReturnModal(null)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
