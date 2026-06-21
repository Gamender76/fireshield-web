'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState, useRef } from 'react'
import { FileText, Upload, Search, AlertTriangle, CheckCircle, Clock, Download, Eye, Sparkles, X } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const DOCS = [
  { id: 'D001', name: 'Fire NOC — Prestige Tech Tower', facility: 'Prestige Tech Tower', category: 'NOC', issued: '15 Mar 2024', expiry: '14 Mar 2027', status: 'Valid', size: '1.2 MB' },
  { id: 'D002', name: 'Fire NOC — Koramangala Business Hub', facility: 'Koramangala Business Hub', category: 'NOC', issued: '01 Jun 2023', expiry: '31 May 2026', status: 'Expired', size: '0.9 MB' },
  { id: 'D003', name: 'AMC Certificate — Simplex Fire Systems', facility: 'Prestige Tech Tower', category: 'AMC', issued: '01 Apr 2026', expiry: '31 Mar 2027', status: 'Valid', size: '0.4 MB' },
  { id: 'D004', name: 'Occupancy Certificate', facility: 'Prestige Tech Tower', category: 'Building Approval', issued: '10 Jan 2019', expiry: 'Permanent', status: 'Valid', size: '3.1 MB' },
  { id: 'D005', name: 'Fire Escape Plan — As-Built', facility: 'Koramangala Business Hub', category: 'Plan', issued: '20 Feb 2022', expiry: 'Permanent', status: 'Valid', size: '8.4 MB' },
  { id: 'D006', name: 'AMC Certificate — Hochiki Detection', facility: 'Koramangala Business Hub', category: 'AMC', issued: '01 Jan 2026', expiry: '15 Jul 2026', status: 'Expiring', size: '0.3 MB' },
  { id: 'D007', name: 'Third-Party Audit Report 2025', facility: 'Prestige Tech Tower', category: 'Audit Report', issued: '30 Nov 2025', expiry: 'N/A', status: 'Valid', size: '5.7 MB' },
  { id: 'D008', name: 'BBMP Building Completion Certificate', facility: 'Koramangala Business Hub', category: 'Building Approval', issued: '12 Mar 2018', expiry: 'Permanent', status: 'Valid', size: '2.2 MB' },
  { id: 'D009', name: 'Hydrant System Pressure Test Report', facility: 'Prestige Tech Tower', category: 'Test Report', issued: '05 Jun 2026', expiry: 'N/A', status: 'Valid', size: '0.6 MB' },
  { id: 'D010', name: 'Insurance Policy — Fire & Perils', facility: 'Koramangala Business Hub', category: 'Insurance', issued: '01 Apr 2026', expiry: '31 Mar 2027', status: 'Valid', size: '1.8 MB' },
]

const CATEGORIES = ['All', 'NOC', 'AMC', 'Plan', 'Audit Report', 'Building Approval', 'Test Report', 'Insurance']
const FACILITIES = ['All Facilities', 'Prestige Tech Tower', 'Koramangala Business Hub']

const statusIcon = (s: string) => s === 'Valid' ? <CheckCircle size={13} className="text-green-400" /> : s === 'Expired' ? <AlertTriangle size={13} className="text-red-400" /> : <Clock size={13} className="text-amber-400" />

type AISummary = {
  title: string
  buildingInfo: string[]
  gaps: string[]
  recommendations: string[]
  complianceScore: number
}

const AI_SUMMARIES: Record<string, AISummary> = {
  NOC: {
    title: 'Fire NOC Analysis',
    buildingInfo: ['G+9 commercial building, Type 2 construction', 'Mixed occupancy: Office + Retail, 850 persons', 'Fire pump room in basement, hydrant network operational'],
    gaps: ['NOC issued under 2018 fire code — NBC 2016 amendments not reflected', 'Evacuation drill frequency not mentioned in document', 'No mention of refuge floor compliance for 9-floor structure'],
    recommendations: ['Renew NOC under current NBC 2016 standards before expiry', 'Obtain separate compliance certificate for refuge area (Cl. 4.11)', 'Schedule biannual drills and upload drill records to vault'],
    complianceScore: 74,
  },
  AMC: {
    title: 'AMC Certificate Analysis',
    buildingInfo: ['Annual Maintenance Contract — Hochiki addressable detection system', '156 addressable devices across 14 zones', 'Last service: June 2026, next due: December 2026'],
    gaps: ['Battery backup test frequency not specified (IS 2189 requires 6-monthly)', 'Zone-wise fault history not included in certificate', 'Contractor sub-licensing status not verified'],
    recommendations: ['Request quarterly service reports from AMC vendor', 'Verify UL-listed replacement parts clause in contract', 'Add battery load test records to next renewal cycle'],
    complianceScore: 81,
  },
  'Audit Report': {
    title: 'Third-Party Audit Report Analysis',
    buildingInfo: ['Annual fire safety audit — 124 assets inspected', 'Overall score: 78% — 3 Critical, 7 High, 14 Medium findings', 'Audit conducted per NBC 2016 Part 4 and IS 1641-1994'],
    gaps: ['3 critical findings from 2024 audit still showing OPEN status', 'Kitchen suppression system not included in scope', 'Staircase pressurisation system FPT results absent'],
    recommendations: ['Close critical findings before next regulatory inspection', 'Expand audit scope to include kitchen suppression (Cl. 4.16)', 'Commission independent FPT for pressurisation system'],
    complianceScore: 78,
  },
  Plan: {
    title: 'Fire Escape Plan Analysis',
    buildingInfo: ['As-built escape plan — 12 floors + 2 basements', 'Primary exits: 4 staircases + 1 dedicated fire escape', 'Assembly point: Designated area north of building'],
    gaps: ['Plan dated 2022 — does not reflect 2025 mezzanine addition on Floor 3', 'Braille and tactile signage locations not marked', 'Assembly point capacity not annotated (NBC 2016 Cl. 4.20)'],
    recommendations: ['Commission updated as-built drawing reflecting Floor 3 changes', 'Add capacity annotations to assembly point', 'Share updated plan with local fire station as required by NBC'],
    complianceScore: 69,
  },
}

function DocIntelligenceModal({ fileName, category, onClose, onConfirm }: {
  fileName: string; category: string; onClose: () => void; onConfirm: () => void
}) {
  const [phase, setPhase] = useState<'analyse'|'result'>('analyse')
  const [step, setStep] = useState(0)
  const steps = ['Extracting document metadata…', 'Parsing fire code references…', 'Cross-referencing NBC 2016 clauses…', 'Generating compliance gap analysis…', 'AI summary ready']
  const summary = AI_SUMMARIES[category] ?? AI_SUMMARIES['Audit Report']

  const timerRef = useRef<ReturnType<typeof setInterval>|null>(null)

  const startAnalysis = () => {
    setPhase('analyse')
    setStep(0)
    let i = 0
    timerRef.current = setInterval(() => {
      i++
      setStep(i)
      if (i >= steps.length - 1) {
        clearInterval(timerRef.current!)
        setTimeout(() => setPhase('result'), 400)
      }
    }, 600)
  }

  if (phase === 'analyse') return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 w-[440px] shadow-2xl text-center">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Sparkles size={26} className="text-white" />
        </div>
        <h3 className="font-bold text-slate-800 text-lg mb-1">Document Intelligence</h3>
        <p className="text-sm text-slate-500 mb-6">Analysing <strong>{fileName}</strong></p>
        <div className="space-y-2 text-left mb-6">
          {steps.map((s, i) => (
            <div key={s} className={`flex items-center gap-3 text-sm transition-all ${i <= step ? 'opacity-100' : 'opacity-20'}`}>
              {i < step ? <CheckCircle size={14} className="text-green-500 shrink-0" />
                : i === step ? <div className="w-3.5 h-3.5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin shrink-0" />
                : <div className="w-3.5 h-3.5 border border-slate-300 rounded-full shrink-0" />}
              <span className={i <= step ? 'text-slate-700' : 'text-slate-400'}>{s}</span>
            </div>
          ))}
        </div>
        {step === 0 && (
          <button onClick={startAnalysis} className="btn btn-primary w-full">Analyse with AI</button>
        )}
      </div>
    </div>
  )

  const scoreColor = summary.complianceScore >= 80 ? 'text-green-600' : summary.complianceScore >= 65 ? 'text-amber-600' : 'text-red-600'

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-amber-500" />
            <span className="font-bold text-slate-800">{summary.title}</span>
          </div>
          <button onClick={onClose}><X size={18} className="text-slate-400" /></button>
        </div>
        <div className="overflow-y-auto flex-1 p-5 space-y-4">
          {/* Score */}
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            <div className={`text-5xl font-black ${scoreColor}`}>{summary.complianceScore}<span className="text-2xl">%</span></div>
            <div>
              <div className="font-semibold text-slate-700">Document Compliance Score</div>
              <div className="text-xs text-slate-500 mt-0.5">AI-assessed against NBC 2016 & applicable IS codes</div>
            </div>
          </div>

          {/* Building info */}
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Document Summary</div>
            <ul className="space-y-1">
              {summary.buildingInfo.map(b => (
                <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="text-blue-400 mt-0.5 shrink-0">•</span>{b}
                </li>
              ))}
            </ul>
          </div>

          {/* Gaps */}
          <div>
            <div className="text-xs font-bold text-red-500 uppercase tracking-wide mb-2">Compliance Gaps Identified</div>
            <ul className="space-y-1.5">
              {summary.gaps.map(g => (
                <li key={g} className="flex items-start gap-2 text-sm text-slate-600 bg-red-50 rounded-lg px-3 py-2">
                  <AlertTriangle size={13} className="text-red-400 mt-0.5 shrink-0" />{g}
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div>
            <div className="text-xs font-bold text-green-600 uppercase tracking-wide mb-2">AI Recommendations</div>
            <ul className="space-y-1.5">
              {summary.recommendations.map((r, i) => (
                <li key={r} className="flex items-start gap-2 text-sm text-slate-600 bg-green-50 rounded-lg px-3 py-2">
                  <span className="text-green-600 font-bold shrink-0">{i + 1}.</span>{r}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-50 rounded-lg px-3 py-2">
            🤖 This analysis is AI-generated based on document content and applicable fire safety codes. Always verify with a qualified fire safety professional.
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-slate-100">
          <button onClick={onConfirm} className="btn btn-primary flex-1">Upload Document</button>
          <button onClick={onClose} className="btn btn-outline flex-1">Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default function OrgDocsPage() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [facility, setFacility] = useState('All Facilities')
  const [showUpload, setShowUpload] = useState(false)
  const [uploadForm, setUploadForm] = useState({ name: '', facility: FACILITIES[1], category: CATEGORIES[1], expiry: '' })
  const [showAI, setShowAI] = useState(false)
  const [docs, setDocs] = useState(DOCS)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const filtered = docs.filter(d =>
    (cat === 'All' || d.category === cat) &&
    (facility === 'All Facilities' || d.facility === facility) &&
    d.name.toLowerCase().includes(search.toLowerCase())
  )

  const expiring = docs.filter(d => d.status === 'Expiring' || d.status === 'Expired')

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Document Vault</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">Centralised repository for all Phoenix Group facility documents</p>
          </div>
          <button onClick={() => setShowUpload(true)} className="btn btn-primary text-sm flex items-center gap-2"><Upload size={14} />Upload Document</button>
        </div>

        {/* Alerts */}
        {expiring.length > 0 && (
          <div className="bg-amber-400/10 border border-amber-400/30 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle size={16} className="text-amber-400 mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-amber-400">Document Attention Required</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                {expiring.map(d => <span key={d.id} className="mr-3">• {d.name} — <span className={d.status === 'Expired' ? 'text-red-400' : 'text-amber-400'}>{d.status}</span></span>)}
              </div>
            </div>
          </div>
        )}

        {/* KPI strip */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Documents', value: docs.length, color: 'blue' },
            { label: 'Valid', value: docs.filter(d => d.status === 'Valid').length, color: 'green' },
            { label: 'Expiring Soon', value: docs.filter(d => d.status === 'Expiring').length, color: 'amber' },
            { label: 'Expired', value: docs.filter(d => d.status === 'Expired').length, color: 'red' },
          ].map(k => (
            <div key={k.label} className={`card border-l-4 ${k.color === 'green' ? 'border-green-500' : k.color === 'amber' ? 'border-amber-400' : k.color === 'red' ? 'border-red-500' : 'border-blue-500'}`}>
              <div className="text-2xl font-bold text-[var(--text)]">{k.value}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{k.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-2.5 text-[var(--text-muted)]" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search documents…"
              className="border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] rounded-lg pl-8 pr-3 py-2 text-sm w-56 focus:outline-none focus:border-amber-400" />
          </div>
          <select value={facility} onChange={e => setFacility(e.target.value)}
            className="border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400">
            {FACILITIES.map(f => <option key={f}>{f}</option>)}
          </select>
          <div className="flex gap-1">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${cat === c ? 'bg-amber-400 text-black' : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead><tr><th>Document Name</th><th>Facility</th><th>Category</th><th>Issued</th><th>Expires</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id}>
                  <td><div className="flex items-center gap-2"><FileText size={14} className="text-[var(--text-muted)]" /><span className="font-medium text-[var(--text)] text-sm">{d.name}</span></div></td>
                  <td className="text-sm text-[var(--text-muted)]">{d.facility}</td>
                  <td><Badge status="gray" label={d.category} size="sm" /></td>
                  <td className="text-sm text-[var(--text-muted)]">{d.issued}</td>
                  <td className="text-sm text-[var(--text-muted)]">{d.expiry}</td>
                  <td><div className="flex items-center gap-1">{statusIcon(d.status)}<Badge status={d.status} size="sm" /></div></td>
                  <td><div className="flex gap-2">
                    <button className="btn btn-ghost text-xs flex items-center gap-1"><Eye size={11} />View</button>
                    <button className="btn btn-outline text-xs flex items-center gap-1"><Download size={11} />DL</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {showUpload && !showAI && !uploadSuccess && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[480px] shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 text-lg">Upload Document</h3>
              <button onClick={() => setShowUpload(false)}><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Document Name</label>
                <input value={uploadForm.name} onChange={e => setUploadForm(f => ({...f, name: e.target.value}))}
                  placeholder="e.g. Fire NOC 2026 — Phoenix Bengaluru"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Facility</label>
                  <select value={uploadForm.facility} onChange={e => setUploadForm(f => ({...f, facility: e.target.value}))}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400">
                    {FACILITIES.slice(1).map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Category</label>
                  <select value={uploadForm.category} onChange={e => setUploadForm(f => ({...f, category: e.target.value}))}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400">
                    {CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Expiry Date</label>
                <input type="date" value={uploadForm.expiry} onChange={e => setUploadForm(f => ({...f, expiry: e.target.value}))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
              </div>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center">
                <Upload size={20} className="mx-auto text-slate-300 mb-2" />
                <div className="text-sm text-slate-500">Drag & drop or <span className="text-amber-500 cursor-pointer">browse</span></div>
                <div className="text-xs text-slate-400 mt-1">PDF, CAD, DWG up to 50 MB</div>
              </div>

              {/* AI analysis callout */}
              <div className="flex items-center gap-3 p-3 bg-indigo-50 border border-indigo-200 rounded-xl">
                <Sparkles size={16} className="text-indigo-500 shrink-0" />
                <div className="text-xs text-indigo-700">
                  <span className="font-semibold">Document Intelligence</span> — FireShield AI will analyse this document for compliance gaps and NBC 2016 alignment.
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => { if (uploadForm.name) setShowAI(true) }}
                className="btn btn-primary flex-1 flex items-center justify-center gap-2">
                <Sparkles size={14} /> Analyse & Upload
              </button>
              <button onClick={() => setShowUpload(false)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* AI Intelligence Modal */}
      {showAI && (
        <DocIntelligenceModal
          fileName={uploadForm.name || 'Document'}
          category={uploadForm.category}
          onClose={() => { setShowAI(false); setShowUpload(false) }}
          onConfirm={() => {
            const expDate = uploadForm.expiry
              ? new Date(uploadForm.expiry).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })
              : 'N/A'
            const newDoc = {
              id: `D0${docs.length + 1}`,
              name: uploadForm.name || `${uploadForm.category} Document`,
              facility: uploadForm.facility,
              category: uploadForm.category,
              issued: new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
              expiry: expDate,
              status: 'Valid' as const,
              size: '1.0 MB',
            }
            setDocs(d => [newDoc, ...d])
            setShowAI(false)
            setShowUpload(false)
            setUploadSuccess(true)
            setTimeout(() => setUploadSuccess(false), 3000)
          }}
        />
      )}

      {/* Upload success toast */}
      {uploadSuccess && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 z-50 text-sm font-medium">
          <CheckCircle size={16} /> Document uploaded successfully
        </div>
      )}
    </DashboardLayout>
  )
}
