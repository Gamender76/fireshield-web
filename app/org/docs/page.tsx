'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { FileText, Upload, Search, AlertTriangle, CheckCircle, Clock, Download, Eye, Filter } from 'lucide-react'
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

export default function OrgDocsPage() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [facility, setFacility] = useState('All Facilities')
  const [showUpload, setShowUpload] = useState(false)

  const filtered = DOCS.filter(d =>
    (cat === 'All' || d.category === cat) &&
    (facility === 'All Facilities' || d.facility === facility) &&
    d.name.toLowerCase().includes(search.toLowerCase())
  )

  const expiring = DOCS.filter(d => d.status === 'Expiring' || d.status === 'Expired')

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
            { label: 'Total Documents', value: DOCS.length, color: 'blue' },
            { label: 'Valid', value: DOCS.filter(d => d.status === 'Valid').length, color: 'green' },
            { label: 'Expiring Soon', value: DOCS.filter(d => d.status === 'Expiring').length, color: 'amber' },
            { label: 'Expired', value: DOCS.filter(d => d.status === 'Expired').length, color: 'red' },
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
      {showUpload && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 w-[440px]">
            <h3 className="font-bold text-[var(--text)] mb-4">Upload Document</h3>
            <div className="space-y-3">
              {[['Document Name', 'text', 'e.g. Fire NOC 2026'], ['Facility', 'select', ''], ['Category', 'select', ''], ['Expiry Date', 'date', '']].map(([label, type, ph]) => (
                <div key={label as string}>
                  <label className="text-xs text-[var(--text-muted)] block mb-1">{label as string}</label>
                  {type === 'select' ? (
                    <select className="w-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none">
                      {label === 'Facility' ? FACILITIES.slice(1).map(f => <option key={f}>{f}</option>) : CATEGORIES.slice(1).map(c => <option key={c}>{c}</option>)}
                    </select>
                  ) : (
                    <input type={type as string} placeholder={ph as string} className="w-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
                  )}
                </div>
              ))}
              <div className="border-2 border-dashed border-[var(--border)] rounded-lg p-6 text-center">
                <Upload size={20} className="mx-auto text-[var(--text-muted)] mb-2" />
                <div className="text-sm text-[var(--text-muted)]">Drag & drop or <span className="text-amber-400 cursor-pointer">browse</span></div>
                <div className="text-xs text-[var(--text-muted)] mt-1">PDF, CAD, DWG up to 50 MB</div>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button className="btn btn-primary flex-1">Upload</button>
              <button onClick={() => setShowUpload(false)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
