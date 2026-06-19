'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { facilityDocuments } from '@/lib/data/mockData'
import { useState } from 'react'
import { Upload, Search, FileText, Download, Eye, Trash2, AlertTriangle } from 'lucide-react'
import { clsx } from 'clsx'

const ALL_DOCS = [
  ...facilityDocuments,
  { id:'D009', name:'CCTV & Access Control Plan',   facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'2.1 MB', uploaded:'10 Mar 2026', expiry:'10 Mar 2027', status:'VALID',   pages:16 },
  { id:'D010', name:'NBC Compliance Report 2025',   facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'8.4 MB', uploaded:'15 Jan 2026', expiry:'15 Jan 2027', status:'VALID',   pages:62 },
  { id:'D011', name:'Sprinkler Design Drawing',     facility:'Phoenix Marketcity Bengaluru', type:'CAD', size:'24.6 MB',uploaded:'05 Dec 2025', expiry:'N/A',          status:'VALID',   pages:18 },
  { id:'D012', name:'AMC Certificate — Fire Panel', facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'0.6 MB', uploaded:'01 Feb 2026', expiry:'31 Jan 2027', status:'VALID',   pages:2  },
  { id:'D013', name:'Hydrant System AMC',           facility:'Phoenix Marketcity Bengaluru', type:'PDF', size:'0.8 MB', uploaded:'30 Jun 2025', expiry:'30 Jun 2026', status:'EXPIRING',pages:3  },
]

const TAGS: Record<string, string[]> = {
  'Fire Safety Plan':      ['NBC','Fire Plan','Approved'],
  'Architectural Drawing': ['CAD','BIM','Structural'],
  'Evacuation Plan':       ['Egress','Emergency','Floor Plan'],
  'Fire NOC':              ['NOC','Karnataka','Legal'],
  'Emergency Response Plan':['ERP','NBC 6.4','Operations'],
  'Electrical Safety Cert.':['Electrical','CEA','Expired'],
  'BIM Model — Ground Floor':['BIM','Digital Twin','Floor Plan'],
  'Hydrant System AMC':    ['AMC','Hydrant','Expiring'],
}

const TYPE_ICON: Record<string, string> = { PDF:'📄', CAD:'📐', BIM:'🏗' }

export default function DocsPage() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [uploadModal, setUploadModal] = useState(false)
  const [view, setView] = useState<'grid'|'list'>('list')

  const filtered = ALL_DOCS.filter(d =>
    (typeFilter === 'ALL' || d.type === typeFilter) &&
    (statusFilter === 'ALL' || d.status === statusFilter) &&
    d.name.toLowerCase().includes(search.toLowerCase())
  )

  const expired = ALL_DOCS.filter(d => d.status === 'EXPIRED').length
  const expiring = ALL_DOCS.filter(d => d.status === 'EXPIRING').length

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Document Vault</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Phoenix Marketcity Bengaluru · {ALL_DOCS.length} documents</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView(v => v === 'grid' ? 'list' : 'grid')} className="btn btn-outline text-sm">
            {view === 'grid' ? '☰ List' : '⊞ Grid'}
          </button>
          <button onClick={() => setUploadModal(true)} className="btn btn-primary text-sm flex items-center gap-1.5">
            <Upload size={14} /> Upload Document
          </button>
        </div>
      </div>

      {(expired > 0 || expiring > 0) && (
        <div className="mb-5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-3">
          <AlertTriangle size={16} className="text-amber-500" />
          <span className="text-sm text-amber-800">
            <strong>{expired} document expired</strong> and <strong>{expiring} expiring soon</strong> — renew to maintain NOC compliance.
          </span>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 flex-wrap mb-4 items-center">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search documents…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-52"
          />
        </div>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Types</option>
          <option>PDF</option><option>CAD</option><option>BIM</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Statuses</option>
          <option>VALID</option><option>EXPIRING</option><option>EXPIRED</option>
        </select>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} documents</span>
      </div>

      {view === 'list' ? (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead>
              <tr><th>Document</th><th>Type</th><th>Tags</th><th>Uploaded</th><th>Expiry</th><th>Status</th><th>Size</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(doc => (
                <tr key={doc.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{TYPE_ICON[doc.type] ?? '📄'}</span>
                      <div>
                        <div className="font-medium text-sm text-[var(--text)]">{doc.name}</div>
                        {doc.pages > 0 && <div className="text-xs text-[var(--text-muted)]">{doc.pages} pages</div>}
                      </div>
                    </div>
                  </td>
                  <td><span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded">{doc.type}</span></td>
                  <td>
                    <div className="flex gap-1 flex-wrap">
                      {(TAGS[doc.name] ?? []).map(tag => (
                        <span key={tag} className="text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </td>
                  <td className="text-sm text-[var(--text-muted)]">{doc.uploaded}</td>
                  <td className={clsx('text-sm font-medium', doc.status==='EXPIRED'?'text-red-600':doc.status==='EXPIRING'?'text-amber-600':'')}>
                    {doc.expiry}
                  </td>
                  <td><Badge label={doc.status} size="sm" /></td>
                  <td className="text-xs text-[var(--text-muted)]">{doc.size}</td>
                  <td>
                    <div className="flex gap-1">
                      <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-blue-600"><Eye size={13} /></button>
                      <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-green-600"><Download size={13} /></button>
                      <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-red-600"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map(doc => (
            <div key={doc.id} className="card hover:shadow-md transition-shadow cursor-pointer group">
              <div className="text-4xl mb-3 text-center">{TYPE_ICON[doc.type] ?? '📄'}</div>
              <div className="font-medium text-sm text-[var(--text)] text-center mb-1 line-clamp-2">{doc.name}</div>
              <div className="text-xs text-[var(--text-muted)] text-center mb-2">{doc.size}</div>
              <div className="flex justify-center mb-3"><Badge label={doc.status} size="sm" /></div>
              <div className="flex gap-1 justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-blue-600"><Eye size={13} /></button>
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-green-600"><Download size={13} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {uploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-800">Upload Document</h3>
              <button onClick={() => setUploadModal(false)} className="text-slate-400 hover:text-slate-600 text-xl leading-none">×</button>
            </div>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center mb-4 hover:border-amber-400 transition-colors cursor-pointer">
              <Upload size={32} className="mx-auto mb-2 text-slate-300" />
              <div className="text-sm font-medium text-slate-600">Drop files here or click to browse</div>
              <div className="text-xs text-slate-400 mt-1">PDF, CAD, BIM, DOCX, XLSX — max 100MB</div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Document Category</label>
                <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                  <option>Fire NOC</option><option>AMC Certificate</option><option>Audit Report</option>
                  <option>Drawings</option><option>ERP</option><option>Insurance</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Expiry Date</label>
                <input type="date" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Tags (comma-separated)</label>
                <input placeholder="NBC, AMC, Hydrant…" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button className="btn btn-primary flex-1">Upload</button>
              <button onClick={() => setUploadModal(false)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
