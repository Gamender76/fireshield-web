'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import Link from 'next/link'
import { Shield, AlertTriangle, CheckCircle, Clock, ChevronDown, ChevronUp, FileText, ArrowRight, Plus } from 'lucide-react'
import ScoreRing from '@/components/ui/ScoreRing'
import { QRCodeSVG } from 'qrcode.react'

// ─── Types & Data ─────────────────────────────────────────────────────────────
type NOCStatus = 'Draft' | 'Submitted' | 'Under Review' | 'Deficiency Raised' | 'Inspection Scheduled' | 'Approved' | 'Rejected' | 'NOC Issued'

const STATUS_META: Record<NOCStatus, { color: string; bg: string; icon: string; desc: string }> = {
  'Draft':               { color: 'text-slate-600',  bg: 'bg-slate-100',  icon: '📝', desc: 'Saved but not yet submitted to fire authority' },
  'Submitted':           { color: 'text-blue-600',   bg: 'bg-blue-100',   icon: '📤', desc: 'Application received — awaiting document verification' },
  'Under Review':        { color: 'text-purple-600', bg: 'bg-purple-100', icon: '🔍', desc: 'Documents verified — technical scrutiny in progress' },
  'Deficiency Raised':   { color: 'text-amber-600',  bg: 'bg-amber-100',  icon: '⚠️', desc: 'Fire authority has raised deficiency points — response required' },
  'Inspection Scheduled':{ color: 'text-indigo-600', bg: 'bg-indigo-100', icon: '📅', desc: 'Site inspection scheduled by fire officer' },
  'Approved':            { color: 'text-teal-600',   bg: 'bg-teal-100',   icon: '✅', desc: 'Application approved — NOC being processed for issue' },
  'Rejected':            { color: 'text-red-600',    bg: 'bg-red-100',    icon: '❌', desc: 'Application rejected — see rejection order for details' },
  'NOC Issued':          { color: 'text-green-700',  bg: 'bg-green-100',  icon: '🏆', desc: 'Fire NOC issued and valid' },
}

type NOCApplication = {
  id: string; appNumber: string; facility: string; facilityType: string
  state: string; authority: string; status: NOCStatus
  appliedDate: string; lastUpdated: string; validUpto?: string; daysLeft?: number
  nocNumber?: string; inspectionDate?: string
  deficiencies?: string[]; timeline: { date: string; event: string; by: string; note?: string }[]
}

const APPLICATIONS: NOCApplication[] = [
  {
    id: 'A1', appNumber: 'FSA/KA/NOC/2024/07843',
    facility: 'Prestige Tech Tower', facilityType: 'Office Complex (NBC Group E)',
    state: 'Karnataka', authority: 'KSFES, Bengaluru Division',
    status: 'NOC Issued', appliedDate: '12 Mar 2024', lastUpdated: '14 May 2024',
    validUpto: '13 May 2027', daysLeft: 357, nocNumber: 'KSFES/BLR/2024/07843-NOC',
    timeline: [
      { date: '12 Mar 2024', event: 'Application Submitted', by: 'Rajesh Sharma', note: 'Renewal application submitted online' },
      { date: '15 Mar 2024', event: 'Documents Verified', by: 'KSFES System', note: 'All 11 documents verified successfully' },
      { date: '22 Mar 2024', event: 'Fee Payment', by: 'Rajesh Sharma', note: '₹15,000 paid via NEFT — UTR 2024032200123' },
      { date: '08 Apr 2024', event: 'Site Inspection Completed', by: 'Insp. Suresh Nair', note: 'No major deficiencies noted. Minor: Hydrant signage on 3rd floor to be updated.' },
      { date: '12 Apr 2024', event: 'Inspection Report Submitted', by: 'Insp. Suresh Nair', note: 'Favourable report submitted to Divisional Officer' },
      { date: '14 May 2024', event: 'NOC Issued', by: 'Div. Officer M. Krishnan', note: 'NOC No. KSFES/BLR/2024/07843-NOC issued. Valid for 3 years.' },
    ]
  },
  {
    id: 'A2', appNumber: 'FSA/KA/NOC/2026/31092',
    facility: 'Koramangala Business Hub', facilityType: 'Commercial Office (NBC Group E)',
    state: 'Karnataka', authority: 'KSFES, Bengaluru Division',
    status: 'Deficiency Raised', appliedDate: '02 Apr 2026', lastUpdated: '18 Jun 2026',
    deficiencies: [
      'Basement B2 — Sprinkler heads partially blocked by cable tray installations. Corrective action required within 30 days.',
      'Emergency lighting battery backup test records not submitted. Submit IS 1944 compliance certificate from licensed vendor.',
      'Fire pump room access path obstructed. Must be kept clear at all times per NBC 2016 Cl. 4.15.6.',
      'Staircase 2 pressurisation fan found inoperative during inspection. Repair / replace and submit test certificate.',
    ],
    timeline: [
      { date: '02 Apr 2026', event: 'Application Submitted', by: 'Arjun Mehta', note: 'Renewal application submitted' },
      { date: '05 Apr 2026', event: 'Documents Verified', by: 'KSFES System', note: '9 of 11 documents accepted. PESO cert and audit report pending.' },
      { date: '10 Apr 2026', event: 'Fee Payment', by: 'Arjun Mehta', note: '₹12,500 paid' },
      { date: '28 May 2026', event: 'Site Inspection Conducted', by: 'Insp. Ramesh Kulkarni', note: 'Several deficiencies noted.' },
      { date: '18 Jun 2026', event: 'Deficiency Notice Issued', by: 'KSFES Office', note: '4-point deficiency letter issued. Response required within 30 days.' },
    ]
  },
  {
    id: 'A3', appNumber: 'FSA/MH/NOC/2026/88421',
    facility: 'Mall of Asia Bengaluru', facilityType: 'Shopping Mall (NBC Group F/G)',
    state: 'Karnataka', authority: 'KSFES, Bengaluru North Division',
    status: 'Inspection Scheduled', appliedDate: '01 May 2026', lastUpdated: '15 Jun 2026',
    inspectionDate: '28 Jun 2026',
    timeline: [
      { date: '01 May 2026', event: 'Application Submitted', by: 'Priya Nair', note: 'Fresh NOC application for new building' },
      { date: '04 May 2026', event: 'Documents Verified', by: 'KSFES System' },
      { date: '08 May 2026', event: 'Technical Scrutiny', by: 'KSFES Engineer', note: 'Building plans and fire scheme cleared' },
      { date: '12 May 2026', event: 'Fee Payment', by: 'Priya Nair', note: '₹28,000 paid — large building fee schedule' },
      { date: '15 Jun 2026', event: 'Inspection Scheduled', by: 'KSFES Office', note: 'Inspection scheduled for 28 Jun 2026, 10:30 AM. Inspector: Dy. SO Ravi Kumar.' },
    ]
  },
  {
    id: 'A4', appNumber: 'DRAFT-2026-001',
    facility: 'Bengaluru Tech Campus — Phase 2', facilityType: 'IT SEZ (NBC Group E)',
    state: 'Karnataka', authority: 'KSFES, Bengaluru Division',
    status: 'Draft', appliedDate: '—', lastUpdated: '20 Jun 2026',
    timeline: [
      { date: '20 Jun 2026', event: 'Draft Saved', by: 'Arjun Mehta', note: 'Application in progress — Steps 1–6 completed' },
    ]
  },
]

const FACILITIES_NOC = [
  { id: 'F1', name: 'Prestige Tech Tower',    loc: 'Whitefield',    score: 88, nocStatus: 'Valid',    nocExpiry: '14 May 2027',  daysLeft: 357 },
  { id: 'F2', name: 'Koramangala Biz Hub',    loc: 'Koramangala',   score: 61, nocStatus: 'Expired',  nocExpiry: '31 Mar 2026',  daysLeft: -82 },
  { id: 'F3', name: 'Mall of Asia Bengaluru', loc: 'Yeshwanthpur',  score: 79, nocStatus: 'In Process',nocExpiry: '—',           daysLeft: 0 },
  { id: 'F4', name: 'Tech Campus Phase 2',    loc: 'Whitefield',    score: 0,  nocStatus: 'Draft',    nocExpiry: '—',           daysLeft: 0 },
]

// ─── Sub-components ───────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: NOCStatus }) {
  const m = STATUS_META[status]
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${m.bg} ${m.color}`}>
      <span>{m.icon}</span>{status}
    </span>
  )
}

function DeficiencyCard({ app, onClose }: { app: NOCApplication; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-amber-500 rounded-t-2xl px-6 py-4 flex items-start justify-between">
          <div>
            <div className="text-white font-bold text-base">⚠️ Deficiency Notice</div>
            <div className="text-amber-100 text-xs mt-0.5">{app.appNumber} · {app.authority}</div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white text-xl">✕</button>
        </div>
        <div className="p-6 space-y-5">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
            <strong>Response Required within 30 days</strong> of deficiency letter date. Non-compliance will result in application rejection.
            Submit rectification evidence along with compliance report to <strong>{app.authority}</strong>.
          </div>
          <div className="space-y-3">
            {app.deficiencies?.map((d, i) => (
              <div key={i} className="flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-4">
                <div className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-xs font-bold shrink-0">{i + 1}</div>
                <div className="text-sm text-red-900">{d}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button className="btn btn-primary flex-1">Submit Compliance Response</button>
            <button onClick={onClose} className="btn btn-secondary">Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function ApplicationCard({ app }: { app: NOCApplication }) {
  const [expanded, setExpanded] = useState(false)
  const [showDef, setShowDef] = useState(false)
  const m = STATUS_META[app.status]

  return (
    <>
      <div className={`card border-l-4 ${
        app.status === 'NOC Issued' ? 'border-l-green-500' :
        app.status === 'Deficiency Raised' ? 'border-l-amber-500' :
        app.status === 'Rejected' ? 'border-l-red-500' :
        app.status === 'Draft' ? 'border-l-slate-300' :
        'border-l-blue-500'
      }`}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <StatusBadge status={app.status} />
              <span className="text-xs font-mono text-slate-400">{app.appNumber}</span>
            </div>
            <h3 className="font-bold text-[var(--text)] text-base">{app.facility}</h3>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">{app.facilityType} · {app.authority}</div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {app.status === 'NOC Issued' && app.validUpto && (
              <div className="text-right">
                <div className="text-xs text-slate-500">NOC Valid Until</div>
                <div className="font-semibold text-green-700 text-sm">{app.validUpto}</div>
                <div className="text-[10px] text-green-600">{app.daysLeft} days remaining</div>
              </div>
            )}
            {app.status === 'Inspection Scheduled' && app.inspectionDate && (
              <div className="text-right">
                <div className="text-xs text-slate-500">Inspection</div>
                <div className="font-semibold text-indigo-700 text-sm">{app.inspectionDate}</div>
              </div>
            )}
            {app.deficiencies && (
              <button onClick={() => setShowDef(true)}
                className="text-xs bg-amber-100 text-amber-700 border border-amber-200 px-3 py-1.5 rounded-lg hover:bg-amber-200 transition-colors font-medium">
                View {app.deficiencies.length} Deficiencies →
              </button>
            )}
            {app.status === 'Draft' && (
              <Link href="/org/noc/apply" className="text-xs bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-200 transition-colors font-medium">
                Continue Application →
              </Link>
            )}
            <button onClick={() => setExpanded(e => !e)} className="text-slate-400 hover:text-slate-700">
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-[var(--border)]">
          {[
            ['Applied', app.appliedDate],
            ['Last Updated', app.lastUpdated],
            ['State', app.state],
            ['NOC Number', app.nocNumber ?? '—'],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="text-[10px] text-slate-400 uppercase tracking-wider">{k}</div>
              <div className="text-xs font-medium text-slate-700 mt-0.5">{v}</div>
            </div>
          ))}
        </div>

        {expanded && app.status === 'NOC Issued' && app.nocNumber && (
          <div className="mt-4 pt-4 border-t border-[var(--border)]">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">NOC Certificate</div>
            <div className="flex gap-6 items-start bg-green-50 rounded-xl p-4 mb-4">
              <div className="bg-white p-3 rounded-xl border border-green-200 shadow-sm">
                <QRCodeSVG
                  value={`https://fireshield.ai/verify?noc=${app.nocNumber}`}
                  size={100}
                  bgColor="#ffffff"
                  fgColor="#1a3a6b"
                  level="M"
                  includeMargin={false}
                />
              </div>
              <div className="flex-1">
                <div className="text-xs text-slate-500 mb-1">NOC Number</div>
                <div className="font-bold text-green-800 text-sm mb-2">{app.nocNumber}</div>
                <div className="text-xs text-slate-500 mb-1">Valid Until</div>
                <div className="font-semibold text-green-700 text-sm mb-3">{app.validUpto}</div>
                <div className="text-[10px] text-slate-500 leading-relaxed">
                  Scan QR code to verify NOC authenticity at fireshield.ai/verify<br />
                  Issued by {app.authority}
                </div>
              </div>
            </div>
          </div>
        )}

        {expanded && (
          <div className={`${app.status === 'NOC Issued' && app.nocNumber ? '' : 'mt-4 pt-4 border-t border-[var(--border)]'}`}>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Application Timeline</div>
            <div className="space-y-0">
              {app.timeline.map((ev, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${i === 0 ? 'bg-amber-400' : i === app.timeline.length - 1 ? 'bg-green-500' : 'bg-slate-300'}`} />
                    {i < app.timeline.length - 1 && <div className="w-0.5 h-8 bg-slate-200 mt-0.5" />}
                  </div>
                  <div className="pb-4 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-semibold text-slate-800">{ev.event}</span>
                      <span className="text-[10px] text-slate-400">{ev.date}</span>
                      <span className="text-[10px] text-slate-400">· by {ev.by}</span>
                    </div>
                    {ev.note && <div className="text-xs text-slate-500 mt-0.5">{ev.note}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showDef && <DeficiencyCard app={app} onClose={() => setShowDef(false)} />}
    </>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function NOCPage() {
  const [activeTab, setActiveTab] = useState<'tracker'|'facilities'|'checklist'>('tracker')
  const [filterStatus, setFilterStatus] = useState<string>('All')

  const filteredApps = APPLICATIONS.filter(a => filterStatus === 'All' || a.status === filterStatus)

  const kpis = [
    { label: 'Valid NOCs',        val: APPLICATIONS.filter(a => a.status === 'NOC Issued').length,     color: 'text-green-600',  bg: 'bg-green-100', icon: '✅' },
    { label: 'In Process',        val: APPLICATIONS.filter(a => ['Submitted','Under Review','Inspection Scheduled','Approved'].includes(a.status)).length, color: 'text-blue-600', bg: 'bg-blue-100', icon: '🔄' },
    { label: 'Action Required',   val: APPLICATIONS.filter(a => a.status === 'Deficiency Raised').length, color: 'text-amber-600', bg: 'bg-amber-100', icon: '⚠️' },
    { label: 'Draft',             val: APPLICATIONS.filter(a => a.status === 'Draft').length,           color: 'text-slate-600',  bg: 'bg-slate-100', icon: '📝' },
  ]

  const expiringSoon = FACILITIES_NOC.filter(f => f.daysLeft > 0 && f.daysLeft < 90)

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-1">Organisation Admin · Compliance</div>
          <h1 className="text-xl font-bold text-[var(--text)]">NOC Readiness &amp; Tracker</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Fire No-Objection Certificates across all facilities · KSFES / MCGM · NBC 2016</p>
        </div>
        <Link href="/org/noc/apply" className="btn btn-primary flex items-center gap-2">
          <Plus size={15} />
          Apply for NOC
        </Link>
      </div>

      {/* Expiry alerts */}
      {expiringSoon.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5 flex items-start gap-3">
          <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-amber-800 text-sm">NOC Expiring Soon: </span>
            <span className="text-amber-700 text-sm">
              {expiringSoon.map(f => `${f.name} (${f.daysLeft} days)`).join(', ')} — Initiate renewal at least 60 days before expiry.
            </span>
          </div>
          <Link href="/org/noc/apply" className="shrink-0 text-xs bg-amber-400 text-slate-900 font-bold px-3 py-1.5 rounded-lg hover:bg-amber-500 transition-colors ml-auto">
            Renew Now
          </Link>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {kpis.map(k => (
          <div key={k.label} className="card flex items-center gap-4">
            <div className={`w-11 h-11 ${k.bg} rounded-xl flex items-center justify-center text-xl shrink-0`}>{k.icon}</div>
            <div>
              <div className={`text-2xl font-black ${k.color}`}>{k.val}</div>
              <div className="text-xs text-[var(--text-muted)]">{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-0.5 border-b border-[var(--border)] mb-5">
        {(['tracker','facilities','checklist'] as const).map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2 text-xs font-medium border-b-2 -mb-px transition-colors capitalize ${activeTab === t ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
            {t === 'tracker' ? '📋 Application Tracker' : t === 'facilities' ? '🏢 Facility NOC Status' : '✅ NOC Readiness Checklist'}
          </button>
        ))}
      </div>

      {activeTab === 'tracker' && (
        <div className="space-y-4">
          {/* Filter */}
          <div className="flex gap-2 flex-wrap">
            {['All', ...Object.keys(STATUS_META)].map(s => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${filterStatus === s ? 'bg-[#1a3a6b] border-[#1a3a6b] text-white' : 'border-slate-200 text-slate-600 hover:border-slate-400'}`}>
                {s === 'All' ? `All (${APPLICATIONS.length})` : s}
              </button>
            ))}
          </div>

          {filteredApps.map(app => <ApplicationCard key={app.id} app={app} />)}

          {filteredApps.length === 0 && (
            <div className="card text-center py-12 text-[var(--text-muted)]">
              No applications found with status &ldquo;{filterStatus}&rdquo;
            </div>
          )}

          {/* New application CTA */}
          <div className="card border-2 border-dashed border-slate-200 text-center py-8">
            <div className="text-2xl mb-2">📋</div>
            <div className="font-semibold text-slate-700 mb-1">Apply for a New Fire NOC</div>
            <div className="text-xs text-slate-500 mb-4">10-step online application · Mirrors KSFES / MCGM / MP e-Nagar Palika portals</div>
            <Link href="/org/noc/apply" className="btn btn-primary inline-flex items-center gap-2">
              <Plus size={14} />
              Start New Application
            </Link>
          </div>
        </div>
      )}

      {activeTab === 'facilities' && (
        <div className="space-y-3">
          {FACILITIES_NOC.map(fac => (
            <div key={fac.id} className={`card flex items-center gap-5 border-l-4 ${
              fac.nocStatus === 'Valid' ? 'border-l-green-500' :
              fac.nocStatus === 'Expired' ? 'border-l-red-500' :
              fac.nocStatus === 'In Process' ? 'border-l-blue-500' :
              'border-l-slate-300'
            }`}>
              {fac.score > 0 && <ScoreRing score={fac.score} size={52} />}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-bold text-[var(--text)] text-sm">{fac.name}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    fac.nocStatus === 'Valid' ? 'bg-green-100 text-green-700' :
                    fac.nocStatus === 'Expired' ? 'bg-red-100 text-red-700' :
                    fac.nocStatus === 'In Process' ? 'bg-blue-100 text-blue-700' :
                    'bg-slate-100 text-slate-500'
                  }`}>{fac.nocStatus}</span>
                </div>
                <div className="text-xs text-[var(--text-muted)]">{fac.loc}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-500">NOC Expiry</div>
                <div className={`font-semibold text-sm ${fac.daysLeft < 0 ? 'text-red-600' : fac.daysLeft < 90 ? 'text-amber-600' : 'text-green-600'}`}>
                  {fac.nocExpiry}
                </div>
                {fac.daysLeft !== 0 && (
                  <div className={`text-[10px] ${fac.daysLeft < 0 ? 'text-red-500' : fac.daysLeft < 90 ? 'text-amber-500' : 'text-green-500'}`}>
                    {fac.daysLeft < 0 ? `Expired ${Math.abs(fac.daysLeft)} days ago` : `${fac.daysLeft} days left`}
                  </div>
                )}
              </div>
              <div>
                {(fac.nocStatus === 'Expired' || fac.daysLeft < 90) ? (
                  <Link href="/org/noc/apply" className="text-xs bg-amber-400 text-slate-900 font-bold px-3 py-2 rounded-lg hover:bg-amber-500 transition-colors">
                    {fac.nocStatus === 'Expired' ? 'Apply Now' : 'Renew'}
                  </Link>
                ) : fac.nocStatus === 'Draft' ? (
                  <Link href="/org/noc/apply" className="text-xs bg-blue-100 text-blue-700 font-medium px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors">
                    Continue
                  </Link>
                ) : (
                  <button className="text-xs text-slate-400 hover:text-slate-600 px-3 py-2 rounded-lg">
                    View
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'checklist' && (
        <div className="space-y-4">
          <div className="bg-[#1a3a6b] rounded-2xl p-5 text-white">
            <div className="font-bold text-base mb-1">NOC Readiness Pre-Application Checklist</div>
            <p className="text-blue-200 text-xs leading-relaxed">
              Complete this checklist before filing your NOC application to avoid deficiency notices and delays.
              Based on KSFES / MCGM document requirements and NBC 2016 provisions.
            </p>
          </div>

          {[
            {
              section: '📐 Building Compliance',
              items: [
                { label: 'Building plan approved by BBMP / BDA / Municipal Authority', done: true },
                { label: 'Fire protection scheme stamped by licensed fire safety consultant', done: true },
                { label: 'Occupancy Certificate (OC) / Completion Certificate obtained', done: true },
                { label: 'Structural stability certificate from licensed engineer (not >5 years old)', done: true },
              ]
            },
            {
              section: '🔥 Fire Systems Compliance',
              items: [
                { label: 'Automatic fire alarm system installed and tested — IS 2189:2008', done: true },
                { label: 'Sprinkler system commissioned — IS 15105:2002 (for buildings >1000 sqm)', done: true },
                { label: 'Internal hydrant system tested — IS 3844:1989', done: true },
                { label: 'Portable extinguishers placed — IS 2190:2010 (1 per 100 sqm for Group F/G)', done: false },
                { label: 'Emergency lighting operational — IS 1944', done: false },
                { label: 'Fire pump room accessible with diesel backup pump operational', done: true },
                { label: 'Underground / terrace water tanks verified (dedicated fire reserve)', done: true },
                { label: 'Staircase pressurisation system tested (buildings >30m — NBC Cl. 4.8.5)', done: true },
              ]
            },
            {
              section: '📋 Documentation Ready',
              items: [
                { label: 'Property tax receipt (current year) ready', done: true },
                { label: 'Electrical load sanction letter from BESCOM / utility ready', done: true },
                { label: 'Fire system installation certificates from licensed vendors ready', done: true },
                { label: 'Previous NOC and compliance report ready (for renewal)', done: true },
                { label: 'AMC certificates for all installed fire systems', done: false },
                { label: 'PESO licence ready (if petroleum / LPG / pressure vessels on premises)', done: false },
              ]
            },
            {
              section: '👥 Personnel & Procedures',
              items: [
                { label: 'Fire Safety Officer appointed and registered with KSFES', done: true },
                { label: 'Emergency evacuation plan displayed on all floors', done: true },
                { label: 'Evacuation drill conducted in last 6 months — records maintained', done: false },
                { label: 'Fire safety training records for all building staff', done: false },
              ]
            },
          ].map(section => {
            const done = section.items.filter(i => i.done).length
            return (
              <div key={section.section} className="card">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-[var(--text)] text-sm">{section.section}</h4>
                  <div className={`text-xs font-medium px-2 py-0.5 rounded-full ${done === section.items.length ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {done}/{section.items.length}
                  </div>
                </div>
                <div className="space-y-2">
                  {section.items.map((item, i) => (
                    <div key={i} className={`flex items-start gap-3 rounded-lg px-3 py-2.5 ${item.done ? 'bg-green-50' : 'bg-slate-50'}`}>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 ${item.done ? 'bg-green-500 text-white' : 'border-2 border-slate-300'}`}>
                        {item.done && '✓'}
                      </div>
                      <span className={`text-xs ${item.done ? 'text-slate-700' : 'text-slate-500'}`}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="card text-center py-6">
            <div className="text-sm font-semibold text-slate-700 mb-3">Ready to file your NOC application?</div>
            <Link href="/org/noc/apply" className="btn btn-primary inline-flex items-center gap-2">
              Start 10-Step NOC Application
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
