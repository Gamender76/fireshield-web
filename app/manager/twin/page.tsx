'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { useState } from 'react'
import { ChevronRight, Building2, Layers, Grid3x3, Box, Flame, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react'
import { clsx } from 'clsx'

interface TreeNode {
  id: string
  name: string
  type: 'org'|'facility'|'building'|'floor'|'zone'|'asset'
  status: 'OK'|'FAULT'|'WARNING'|'CRITICAL'
  children?: TreeNode[]
  meta?: string
  risk?: string
  assets?: number
  findings?: number
}

const TWIN: TreeNode = {
  id:'org1', name:'Phoenix Group', type:'org', status:'WARNING', meta:'5 facilities · 2 issues',
  children: [
    {
      id:'F001', name:'Phoenix Marketcity Bengaluru', type:'facility', status:'WARNING', meta:'4F + 3B · 7.5L sqft', risk:'HIGH',
      children: [
        { id:'F001-B1', name:'Main Mall Tower', type:'building', status:'WARNING', meta:'4 floors + 3 basements',
          children: [
            { id:'F001-GF', name:'Ground Floor', type:'floor', status:'OK', meta:'Retail · 15 zones',
              children: [
                { id:'GF-Z1', name:'Atrium / Food Court', type:'zone', status:'OK', meta:'Zone GF-A · 2,400 sqm', assets:18, findings:0 },
                { id:'GF-Z2', name:'Anchor Store 1 (H&M)', type:'zone', status:'OK', meta:'Zone GF-B · 3,100 sqm', assets:12, findings:0 },
                { id:'GF-Z3', name:'Main Entrance Lobby', type:'zone', status:'OK', meta:'Zone GF-C · 850 sqm', assets:8, findings:0 },
              ]
            },
            { id:'F001-1F', name:'First Floor', type:'floor', status:'OK', meta:'Retail · 18 zones', children:[
              { id:'1F-Z1', name:'Fashion Zone North', type:'zone', status:'OK', meta:'Zone 1F-A · 2,800 sqm', assets:22, findings:0 },
              { id:'1F-Z2', name:'Electronics Zone', type:'zone', status:'OK', meta:'Zone 1F-B · 1,600 sqm', assets:14, findings:0 },
            ]},
            { id:'F001-2F', name:'Second Floor', type:'floor', status:'WARNING', meta:'F&B + Entertainment · 12 zones', children:[
              { id:'2F-Z1', name:'Food Court',    type:'zone', status:'WARNING', meta:'Zone 2F-A · 3,200 sqm', assets:24, findings:1 },
              { id:'2F-Z2', name:'Multiplex Lobby', type:'zone', status:'OK', meta:'Zone 2F-B · 1,800 sqm', assets:16, findings:0 },
              { id:'2F-Z3', name:'HVAC Zone 2F',  type:'zone', status:'WARNING', meta:'Zone 2F-HVAC · Services', assets:6, findings:1 },
            ]},
            { id:'F001-B1L', name:'Basement 1', type:'floor', status:'CRITICAL', meta:'Car Park · Fire Suppression', children:[
              { id:'B1-Z1', name:'Car Park B1 East',  type:'zone', status:'CRITICAL', meta:'Zone B1-A · 4,800 sqm', assets:32, findings:3 },
              { id:'B1-Z2', name:'Car Park B1 West',  type:'zone', status:'OK',       meta:'Zone B1-B · 4,200 sqm', assets:28, findings:0 },
              { id:'B1-Z3', name:'Services Corridor',  type:'zone', status:'OK',       meta:'Zone B1-C · 600 sqm',  assets:10, findings:0 },
            ]},
          ]
        },
      ]
    },
    { id:'F011', name:'Phoenix Marketcity Pune',   type:'facility', status:'CRITICAL', meta:'4F + 2B · 6.1L sqft', risk:'HIGH',    children:[] },
    { id:'F012', name:'Palladium Mumbai',           type:'facility', status:'OK',       meta:'6F + 3B · 4.2L sqft', risk:'MEDIUM',  children:[] },
    { id:'F013', name:'Citadel Indore',             type:'facility', status:'OK',       meta:'3F + 2B · 3.8L sqft', risk:'LOW',     children:[] },
  ]
}

const ZONE_ASSETS = [
  { id:'AS001', tag:'FD-GF-001', name:'Smoke Detector',         zone:'Atrium / Food Court', make:'Bosch',   model:'FCD-420-EN', status:'OK',      lastTest:'01 Jun 2026', nextTest:'01 Dec 2026' },
  { id:'AS002', tag:'SP-GF-001', name:'Sprinkler Head',         zone:'Atrium / Food Court', make:'Viking',  model:'M-Series',   status:'OK',      lastTest:'15 May 2026', nextTest:'15 Nov 2026' },
  { id:'AS003', tag:'HL-GF-001', name:'Hose Reel',              zone:'Atrium / Food Court', make:'Newage',  model:'HR25',       status:'OK',      lastTest:'10 May 2026', nextTest:'10 Nov 2026' },
  { id:'AS004', tag:'EL-GF-001', name:'Emergency Light',        zone:'Main Entrance Lobby', make:'Philips', model:'CoreLine',   status:'FAULT',   lastTest:'08 Jun 2026', nextTest:'08 Dec 2026' },
  { id:'AS005', tag:'FD-B1-001', name:'Linear Heat Detector',   zone:'Car Park B1 East',    make:'Hochiki', model:'AH-9B',      status:'CRITICAL',lastTest:'01 Jun 2026', nextTest:'01 Dec 2026' },
  { id:'AS006', tag:'SP-B1-001', name:'Sprinkler Head',         zone:'Car Park B1 East',    make:'Viking',  model:'M-Series',   status:'WARNING', lastTest:'10 May 2026', nextTest:'10 Nov 2026' },
  { id:'AS007', tag:'HY-EXT-01', name:'Yard Hydrant',           zone:'External Perimeter',  make:'Naffco',  model:'NH65',       status:'OK',      lastTest:'05 Jun 2026', nextTest:'05 Dec 2026' },
  { id:'AS008', tag:'MCP-B1-01', name:'Manual Call Point',      zone:'Car Park B1 East',    make:'Agni',    model:'MCP-01',     status:'OK',      lastTest:'01 Jun 2026', nextTest:'01 Dec 2026' },
]

const STATUS_COLOR: Record<string, string> = {
  OK:'bg-green-500', WARNING:'bg-amber-400', FAULT:'bg-orange-500', CRITICAL:'bg-red-500'
}
const STATUS_TEXT: Record<string, string> = {
  OK:'text-green-600', WARNING:'text-amber-600', FAULT:'text-orange-600', CRITICAL:'text-red-600'
}

function TreeItem({ node, depth=0, onSelect, selected }: { node: TreeNode, depth?: number, onSelect:(n:TreeNode)=>void, selected:string|null }) {
  const [open, setOpen] = useState(depth < 2)
  const hasChildren = node.children && node.children.length > 0
  const isSelected = selected === node.id

  return (
    <div>
      <div
        onClick={() => { onSelect(node); if (hasChildren) setOpen(!open) }}
        className={clsx(
          'flex items-center gap-2 py-2 px-3 rounded-lg cursor-pointer select-none',
          isSelected ? 'bg-amber-50 border border-amber-200' : 'hover:bg-slate-50',
        )}
        style={{ paddingLeft: `${12 + depth * 16}px` }}
      >
        <span className={clsx('w-2 h-2 rounded-full shrink-0', STATUS_COLOR[node.status])} />
        {hasChildren && (
          <ChevronRight size={12} className={clsx('text-slate-400 transition-transform', open && 'rotate-90')} />
        )}
        {!hasChildren && <span className="w-3" />}
        <span className="text-sm flex-1 text-[var(--text)]">{node.name}</span>
        {node.findings != null && node.findings > 0 && (
          <span className="text-[10px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded-full">{node.findings}</span>
        )}
      </div>
      {open && hasChildren && node.children!.map(child => (
        <TreeItem key={child.id} node={child} depth={depth+1} onSelect={onSelect} selected={selected} />
      ))}
    </div>
  )
}

export default function DigitalTwinPage() {
  const [selected, setSelected] = useState<TreeNode | null>(null)
  const [assetView, setAssetView] = useState(false)

  const zoneAssets = selected ? ZONE_ASSETS.filter(a => a.zone === selected.name) : ZONE_ASSETS

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Digital Twin — Asset Explorer</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Org → Facility → Building → Floor → Zone → Asset hierarchy</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setAssetView(!assetView)} className={clsx('btn text-sm', assetView ? 'btn-primary' : 'btn-outline')}>
            Asset View
          </button>
          <button className="btn btn-outline text-sm">Export Asset Register</button>
        </div>
      </div>

      <div className="flex gap-4 h-[calc(100vh-14rem)]">
        {/* Tree panel */}
        <div className="w-72 shrink-0 card p-3 overflow-y-auto">
          <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-3 px-1">Asset Hierarchy</div>
          <TreeItem node={TWIN} onSelect={setSelected} selected={selected?.id ?? null} />
        </div>

        {/* Detail panel */}
        <div className="flex-1 flex flex-col gap-4 overflow-y-auto">
          {!selected ? (
            <div className="card flex-1 flex flex-col items-center justify-center text-[var(--text-muted)]">
              <Building2 size={48} className="mb-3 text-slate-200" />
              <div className="font-medium">Select a node from the hierarchy to view details</div>
              <div className="text-sm mt-1">Click any item on the left to explore assets, systems, and compliance status</div>
            </div>
          ) : (
            <>
              {/* Node header */}
              <div className="card">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-slate-100 text-slate-600 font-medium px-2 py-0.5 rounded-full capitalize">{selected.type}</span>
                      {selected.risk && <Badge label={selected.risk} size="sm" />}
                    </div>
                    <h2 className="text-xl font-bold text-[var(--text)]">{selected.name}</h2>
                    <p className="text-sm text-[var(--text-muted)] mt-0.5">{selected.meta}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={clsx('font-semibold text-sm', STATUS_TEXT[selected.status])}>{selected.status}</span>
                    <span className={clsx('w-3 h-3 rounded-full', STATUS_COLOR[selected.status])} />
                  </div>
                </div>

                {selected.type === 'zone' && selected.assets != null && (
                  <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-[var(--border)]">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[var(--text)]">{selected.assets}</div>
                      <div className="text-xs text-[var(--text-muted)]">Assets</div>
                    </div>
                    <div className="text-center">
                      <div className={clsx('text-2xl font-bold', (selected.findings ?? 0) > 0 ? 'text-red-600' : 'text-green-600')}>
                        {selected.findings ?? 0}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">Open Findings</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[var(--text)]">
                        {selected.findings ? Math.round((1 - selected.findings/selected.assets) * 100) : 100}%
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">Compliance</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Asset list for zones */}
              {(selected.type === 'zone' || assetView) && (
                <div className="card p-0 overflow-hidden">
                  <div className="px-5 py-3 border-b border-[var(--border)] flex items-center justify-between">
                    <span className="font-semibold text-sm text-[var(--text)]">Fire Safety Assets</span>
                    <button className="btn btn-primary text-xs py-1 px-3">+ Add Asset</button>
                  </div>
                  <table className="data-table">
                    <thead>
                      <tr><th>Tag</th><th>Asset Name</th><th>Zone</th><th>Make / Model</th><th>Status</th><th>Last Test</th><th>Next Test</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {(selected.type === 'zone' ? ZONE_ASSETS.filter(a => a.zone === selected.name) : ZONE_ASSETS).map(a => (
                        <tr key={a.id}>
                          <td className="font-mono text-xs font-medium text-blue-600">{a.tag}</td>
                          <td className="font-medium text-sm text-[var(--text)]">{a.name}</td>
                          <td className="text-xs text-[var(--text-muted)]">{a.zone}</td>
                          <td className="text-xs">{a.make} · {a.model}</td>
                          <td>
                            <span className={clsx('text-xs font-semibold flex items-center gap-1', STATUS_TEXT[a.status])}>
                              <span className={clsx('w-1.5 h-1.5 rounded-full', STATUS_COLOR[a.status])} />{a.status}
                            </span>
                          </td>
                          <td className="text-sm">{a.lastTest}</td>
                          <td className="text-sm">{a.nextTest}</td>
                          <td>
                            <div className="flex gap-1">
                              <button className="btn btn-ghost text-xs px-2 py-1">Log</button>
                              <button className="btn btn-outline text-xs px-2 py-1">Edit</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {(selected.type === 'zone' ? ZONE_ASSETS.filter(a => a.zone === selected.name) : ZONE_ASSETS).length === 0 && (
                        <tr><td colSpan={8} className="text-center py-8 text-[var(--text-muted)]">No assets registered in this zone</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Children summary for non-zones */}
              {selected.type !== 'zone' && selected.type !== 'asset' && selected.children && selected.children.length > 0 && (
                <div className="card">
                  <h3 className="font-semibold text-[var(--text)] mb-3">
                    {selected.type === 'facility' ? 'Buildings' : selected.type === 'building' ? 'Floors' : 'Sub-areas'}
                  </h3>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {selected.children.map(child => (
                      <div key={child.id} onClick={() => setSelected(child)}
                        className="border border-[var(--border)] rounded-xl p-4 hover:border-amber-300 cursor-pointer transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-[var(--text)]">{child.name}</span>
                          <span className={clsx('w-2.5 h-2.5 rounded-full', STATUS_COLOR[child.status])} />
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">{child.meta}</div>
                        {child.children && (
                          <div className="text-xs text-[var(--text-muted)] mt-1">{child.children.length} sub-areas</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
