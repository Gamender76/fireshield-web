'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState, useMemo } from 'react'
import { getAllRules, getApplicableRegulations, getStateInfo, getBuildingMapping, getOccupancyGroups, type ApplicableRule } from '@/lib/engine/regulationEngine'
import { getAvailableTemplates } from '@/lib/engine/checklistEngine'
import versionData from '@/public/assets/regulations/regulation_versions.json'

// ─── Static colour maps ───────────────────────────────────────────────────────
const SEV_COLOR: Record<string, string> = {
  CRITICAL: 'bg-red-100 text-red-700 border border-red-200',
  MAJOR:    'bg-amber-100 text-amber-700 border border-amber-200',
  MINOR:    'bg-blue-100 text-blue-700 border border-blue-200',
}
const SRC_COLOR: Record<string, string> = {
  NBC:   'bg-purple-100 text-purple-700',
  BIS:   'bg-blue-100 text-blue-700',
  PESO:  'bg-orange-100 text-orange-700',
  STATE: 'bg-green-100 text-green-700',
}
const STATUS_COLOR: Record<string, string> = {
  CURRENT:         'bg-green-100 text-green-700 border border-green-200',
  SUPERSEDED:      'bg-slate-100 text-slate-500 border border-slate-200',
  ANTICIPATED:     'bg-purple-100 text-purple-700 border border-purple-200',
  DRAFT:           'bg-amber-100 text-amber-700 border border-amber-200',
  NOTIFIED:        'bg-blue-100 text-blue-700 border border-blue-200',
  DRAFT_STAGE:     'bg-amber-100 text-amber-700 border border-amber-200',
  UNDER_DISCUSSION:'bg-slate-100 text-slate-600 border border-slate-200',
}
const BUILDING_TYPES = [
  { value: 'shopping_mall',      label: 'Shopping Mall' },
  { value: 'hospital',           label: 'Hospital' },
  { value: 'industrial',         label: 'Industrial' },
  { value: 'educational',        label: 'Educational' },
  { value: 'hotel',              label: 'Hotel' },
  { value: 'residential_tower',  label: 'Residential Tower' },
  { value: 'warehouse',          label: 'Warehouse' },
  { value: 'airport',            label: 'Airport' },
]
const STATES = ['Karnataka','Maharashtra','Madhya Pradesh','Delhi','Tamil Nadu','Gujarat']
const TABS = ['All Regulations','NBC 2016','BIS Standards','PESO Rules','State Rules','Building Mappings','Regulation Engine','Checklist Templates','Versioning'] as const
type Tab = typeof TABS[number]

// ─── Architecture Info Card ───────────────────────────────────────────────────
function ArchitectureCard() {
  return (
    <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-2xl p-5 mb-5 border border-indigo-900/50">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center shrink-0">
          <span className="text-lg">⚙️</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h3 className="text-white font-bold text-sm">Configuration-Driven Regulation Engine</h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500 text-white">NBC 2016 — Current Standard</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900">Future-Ready for NBC Revisions</span>
          </div>
          <p className="text-slate-300 text-xs leading-relaxed mb-3">
            The current active standard is <strong className="text-white">NBC 2016 (BIS SP 7:2016)</strong>, published by the Bureau of Indian Standards.
            All clauses, checklists, and requirements in this engine are sourced from NBC 2016, BIS Standards, PESO Regulations, and State Fire Service Rules.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { label: 'Current Standard', val: 'NBC 2016', color: 'text-green-400' },
              { label: 'Framework', val: 'Config-Driven', color: 'text-amber-400' },
              { label: 'Code Changes to Update', val: 'Zero', color: 'text-green-400' },
              { label: 'Time to Add New Rule', val: 'Minutes', color: 'text-amber-400' },
            ].map(item => (
              <div key={item.label} className="bg-white/5 rounded-lg px-3 py-2">
                <div className={`text-sm font-bold ${item.color}`}>{item.val}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Rule Detail Panel ────────────────────────────────────────────────────────
function RuleDetail({ rule, onClose }: { rule: ApplicableRule; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-slate-900 rounded-t-2xl px-6 py-4 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${SRC_COLOR[rule.source]}`}>{rule.source}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${SEV_COLOR[rule.severity]}`}>{rule.severity}</span>
              <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded font-medium">NBC 2016 — Active Standard</span>
            </div>
            <div className="text-white font-bold text-base leading-tight">{rule.clause} — {rule.title}</div>
            <div className="text-slate-400 text-xs mt-0.5">{rule.standard} · {rule.category}</div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white ml-4 text-xl leading-none shrink-0">✕</button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Requirement</div>
            <p className="text-sm text-slate-700 leading-relaxed">{rule.requirement}</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1.5">Why This Applies</div>
              <p className="text-sm text-blue-900">{rule.whyItApplies}</p>
            </div>
            <div className="bg-red-50 border border-red-100 rounded-xl p-4">
              <div className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1.5">Potential Consequences of Non-Compliance</div>
              <p className="text-sm text-red-900">{rule.consequences}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {rule.requiredSystems.length > 0 && (
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Systems</div>
                <ul className="space-y-1">
                  {rule.requiredSystems.map((s, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-xs text-slate-700"><span className="text-amber-500 shrink-0 mt-0.5">▸</span>{s}</li>
                  ))}
                </ul>
              </div>
            )}
            {rule.requiredDocuments.length > 0 && (
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Documents</div>
                <ul className="space-y-1">
                  {rule.requiredDocuments.map((d, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-xs text-slate-700"><span className="text-blue-400 shrink-0 mt-0.5">📄</span>{d}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {rule.recommendations.length > 0 && (
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Recommendations</div>
              <ul className="space-y-1.5">
                {rule.recommendations.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700 bg-green-50 rounded-lg px-3 py-2"><span className="text-green-500 shrink-0 mt-0.5">✓</span>{r}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Responsible Authority</div>
            <div className="text-sm font-medium text-slate-800">{rule.authority}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Rules Table ─────────────────────────────────────────────────────────────
function RulesTable({ rules }: { rules: ApplicableRule[] }) {
  const [selected, setSelected] = useState<ApplicableRule | null>(null)
  return (
    <>
      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Source</th><th>Clause / Code</th><th>Title</th><th>Category</th><th>Severity</th><th>Authority</th><th></th>
            </tr>
          </thead>
          <tbody>
            {rules.map(rule => (
              <tr key={rule.id} className="cursor-pointer hover:bg-amber-50/40 transition-colors" onClick={() => setSelected(rule)}>
                <td><span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${SRC_COLOR[rule.source]}`}>{rule.source}</span></td>
                <td><span className="font-mono text-xs text-blue-600 font-medium">{rule.clause}</span></td>
                <td><span className="text-xs font-medium text-[var(--text)]">{rule.title}</span></td>
                <td><span className="text-xs text-[var(--text-muted)]">{rule.category}</span></td>
                <td><span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${SEV_COLOR[rule.severity]}`}>{rule.severity}</span></td>
                <td className="text-xs text-[var(--text-muted)] max-w-[180px] truncate">{rule.authority}</td>
                <td><button className="text-xs text-blue-600 hover:underline">View →</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && <RuleDetail rule={selected} onClose={() => setSelected(null)} />}
    </>
  )
}

// ─── Regulation Engine Demo Tab ───────────────────────────────────────────────
function RegulationEngineTab() {
  const [form, setForm] = useState({
    state: 'Karnataka', buildingType: 'shopping_mall', occupancyGroup: 'G',
    heightM: '18', areaSqm: '75000', basements: '3',
    hasLPG: false, hasPetroleumStorage: false,
  })
  const [result, setResult] = useState<ReturnType<typeof getApplicableRegulations> | null>(null)
  const [selectedRule, setSelectedRule] = useState<ApplicableRule | null>(null)
  const f = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }))

  function runEngine() {
    setResult(getApplicableRegulations({
      state: form.state, buildingType: form.buildingType, occupancyGroup: form.occupancyGroup,
      heightM: Number(form.heightM), areaSqm: Number(form.areaSqm), basements: Number(form.basements),
      hasLPG: form.hasLPG, hasPetroleumStorage: form.hasPetroleumStorage,
    }))
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h3 className="font-bold text-[var(--text)] mb-1">Building Profile Input</h3>
        <p className="text-xs text-[var(--text-muted)] mb-4">
          Enter building parameters to automatically determine all applicable standards from NBC 2016, BIS, PESO, and the selected state's fire service rules.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">State *</label>
            <select value={form.state} onChange={e => f('state', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 bg-white">
              {STATES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Building Type *</label>
            <select value={form.buildingType} onChange={e => f('buildingType', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 bg-white">
              {BUILDING_TYPES.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">NBC Occupancy Group *</label>
            <select value={form.occupancyGroup} onChange={e => f('occupancyGroup', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 bg-white">
              {Object.entries(getOccupancyGroups()).map(([k, v]) => <option key={k} value={k}>{k} — {v.label.split('—')[1]?.trim() ?? v.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Building Height (m)</label>
            <input type="number" value={form.heightM} onChange={e => f('heightM', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" placeholder="18" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Built-up Area (sqm)</label>
            <input type="number" value={form.areaSqm} onChange={e => f('areaSqm', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" placeholder="75000" />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">No. of Basements</label>
            <input type="number" value={form.basements} onChange={e => f('basements', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" placeholder="3" />
          </div>
          <div className="flex items-end gap-4 col-span-2">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input type="checkbox" checked={form.hasLPG} onChange={e => f('hasLPG', e.target.checked)} className="w-4 h-4 accent-amber-500" />
              Has LPG Installation
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input type="checkbox" checked={form.hasPetroleumStorage} onChange={e => f('hasPetroleumStorage', e.target.checked)} className="w-4 h-4 accent-amber-500" />
              Has Petroleum Storage
            </label>
          </div>
        </div>
        <button onClick={runEngine} className="btn btn-primary px-8">Determine Applicable Regulations →</button>
      </div>

      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { label: 'Total Rules', val: result.summary.totalRules, color: 'text-[var(--text)]' },
              { label: 'Critical', val: result.summary.criticalCount, color: 'text-red-600' },
              { label: 'Major', val: result.summary.majorCount, color: 'text-amber-600' },
              { label: 'Minor', val: result.summary.minorCount, color: 'text-blue-600' },
              { label: 'NBC 2016', val: result.summary.nbcCount, color: 'text-purple-600' },
              { label: 'BIS', val: result.summary.bisCount, color: 'text-blue-600' },
              { label: 'PESO / State', val: result.summary.pesoCount + result.summary.stateCount, color: 'text-orange-600' },
            ].map(item => (
              <div key={item.label} className="card text-center py-3">
                <div className={`text-2xl font-black ${item.color}`}>{item.val}</div>
                <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h4 className="font-bold text-[var(--text)] text-sm mb-3 flex items-center gap-2"><span className="text-amber-500">📐</span> Applicable Standards</h4>
              <div className="flex flex-wrap gap-1.5">
                {result.applicableStandards.map(s => (
                  <span key={s} className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">{s}</span>
                ))}
              </div>
            </div>
            {result.stateInfo && (
              <div className="card">
                <h4 className="font-bold text-[var(--text)] text-sm mb-3 flex items-center gap-2"><span className="text-green-500">🏛</span> State Authority</h4>
                <div className="space-y-1.5 text-xs">
                  <div><span className="font-medium text-slate-500">Authority: </span><span>{result.stateInfo.authority.name}</span></div>
                  <div><span className="font-medium text-slate-500">NOC Form: </span><span>{result.stateInfo.authority.nocForm}</span></div>
                  <div><span className="font-medium text-slate-500">Fee: </span><span>{result.stateInfo.authority.fee}</span></div>
                  <div><span className="font-medium text-slate-500">Timeline: </span><span>{result.stateInfo.authority.timeline}</span></div>
                  <div><span className="font-medium text-slate-500">Renewal: </span><span>{result.stateInfo.authority.renewalPeriod}</span></div>
                </div>
              </div>
            )}
            <div className="card">
              <h4 className="font-bold text-[var(--text)] text-sm mb-3 flex items-center gap-2"><span className="text-red-500">🔥</span> Required Fire Systems</h4>
              <ul className="space-y-1 max-h-44 overflow-y-auto">
                {result.requiredSystems.map((s, i) => <li key={i} className="flex items-start gap-2 text-xs text-slate-700"><span className="text-amber-500 shrink-0 mt-0.5">▸</span>{s}</li>)}
              </ul>
            </div>
            <div className="card">
              <h4 className="font-bold text-[var(--text)] text-sm mb-3 flex items-center gap-2"><span className="text-blue-500">📄</span> Required Documents</h4>
              <ul className="space-y-1 max-h-44 overflow-y-auto">
                {result.requiredDocuments.map((d, i) => <li key={i} className="flex items-start gap-2 text-xs text-slate-700"><span className="text-blue-400 shrink-0 mt-0.5">📋</span>{d}</li>)}
              </ul>
            </div>
          </div>

          {result.stateInfo?.nocRequirements && (
            <div className="card">
              <h4 className="font-bold text-[var(--text)] text-sm mb-3">NOC Application Requirements — {result.buildingProfile.state}</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Documents Required</div>
                  <ul className="space-y-1">
                    {result.stateInfo.nocRequirements.documents.map((d, i) => <li key={i} className="text-xs text-slate-700 flex gap-1.5"><span className="text-slate-400 shrink-0">·</span>{d}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Fee Schedule</div>
                  <ul className="space-y-1">
                    {Object.entries(result.stateInfo.nocRequirements.fees).map(([k, v]) => (
                      <li key={k} className="text-xs text-slate-700 flex justify-between gap-2">
                        <span className="capitalize text-slate-500">{k.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span className="font-medium">{String(v)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Inspection Protocol</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{result.stateInfo.nocRequirements.inspectionProtocol}</p>
                </div>
              </div>
            </div>
          )}

          <div>
            <h4 className="font-bold text-[var(--text)] mb-3">All Applicable Rules ({result.applicableRules.length})</h4>
            <RulesTable rules={result.applicableRules} />
          </div>
        </div>
      )}
      {selectedRule && <RuleDetail rule={selectedRule} onClose={() => setSelectedRule(null)} />}
    </div>
  )
}

// ─── Building Mappings Tab ────────────────────────────────────────────────────
function BuildingMappingsTab() {
  const [selected, setSelected] = useState(BUILDING_TYPES[0].value)
  const mapping = getBuildingMapping(selected)
  if (!mapping) return null
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="card p-0">
        <div className="p-3 border-b border-[var(--border)]"><div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Building Types</div></div>
        {BUILDING_TYPES.map(bt => (
          <button key={bt.value} onClick={() => setSelected(bt.value)}
            className={`w-full text-left px-4 py-3 text-sm border-b border-[var(--border)] transition-colors ${selected === bt.value ? 'bg-amber-50 text-amber-700 font-medium' : 'text-[var(--text-muted)] hover:bg-slate-50'}`}>
            {bt.label}
          </button>
        ))}
      </div>
      <div className="col-span-2 space-y-4">
        <div className="card">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-bold text-[var(--text)]">{mapping.label}</h3>
              <p className="text-xs text-[var(--text-muted)]">{mapping.description}</p>
            </div>
            <div className={`text-xs font-bold px-2 py-1 rounded ${String(mapping.riskCategory).includes('HIGH') || String(mapping.riskCategory).includes('CRITICAL') ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
              {String(mapping.riskCategory)}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div><span className="text-slate-500 block mb-0.5">NBC Occupancy Group</span><span className="font-semibold">{mapping.nbcOccupancyGroup}</span></div>
            <div><span className="text-slate-500 block mb-0.5">Typical Height</span><span className="font-semibold">{mapping.typicalHeight}</span></div>
            <div><span className="text-slate-500 block mb-0.5">Typical Area</span><span className="font-semibold">{mapping.typicalArea}</span></div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="card">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Applicable Standards</div>
            <div className="flex flex-wrap gap-1">
              {mapping.applicableStandards.map(s => <span key={s} className="text-[10px] px-1.5 py-0.5 bg-purple-100 text-purple-700 rounded font-medium">{s}</span>)}
            </div>
          </div>
          <div className="card">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Inspections</div>
            <ul className="space-y-1">
              {mapping.requiredInspections.map((i, idx) => <li key={idx} className="text-xs text-slate-700 flex gap-1.5"><span className="text-amber-400">·</span>{i}</li>)}
            </ul>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="card max-h-52 overflow-y-auto">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Fire Systems ({mapping.requiredSystems.length})</div>
            <ul className="space-y-1">
              {mapping.requiredSystems.map((s, i) => <li key={i} className="text-xs text-slate-700 flex gap-1.5"><span className="text-red-400">▸</span>{s}</li>)}
            </ul>
          </div>
          <div className="card max-h-52 overflow-y-auto">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Documents ({mapping.requiredDocuments.length})</div>
            <ul className="space-y-1">
              {mapping.requiredDocuments.map((d, i) => <li key={i} className="text-xs text-slate-700 flex gap-1.5"><span className="text-blue-400">📋</span>{d}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Checklist Templates Tab ──────────────────────────────────────────────────
function ChecklistTemplatesTab() {
  const templates = getAvailableTemplates()
  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800">
        <strong>Dynamic Generation:</strong> Checklists are generated at runtime by reading <code className="bg-amber-100 px-1 rounded font-mono text-xs">checklist_templates.json</code>. Each item references a rule ID from NBC 2016 / BIS. Adding or editing a checklist item requires only a JSON file update — no code changes, no redeployment.
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {templates.map(t => (
          <div key={t.id} className="card">
            <div className="flex items-start justify-between mb-3">
              <div className="text-2xl">{
                t.buildingType === 'shopping_mall' ? '🏬' : t.buildingType === 'hospital' ? '🏥' :
                t.buildingType === 'industrial' ? '🏭' : t.buildingType === 'hotel' ? '🏨' :
                t.buildingType === 'educational' ? '🏫' : t.buildingType === 'residential_tower' ? '🏢' :
                t.buildingType === 'warehouse' ? '🏗' : '✈️'
              }</div>
              <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">v{t.version}</span>
            </div>
            <div className="font-semibold text-sm text-[var(--text)] mb-1 leading-tight">{t.label}</div>
            <div className="text-[10px] text-[var(--text-muted)] mb-3 font-mono">{t.id}</div>
            <div className="grid grid-cols-2 gap-2 text-xs mb-2">
              <div className="bg-slate-50 rounded-lg p-2 text-center"><div className="font-bold text-lg text-[var(--text)]">{t.totalItems}</div><div className="text-[var(--text-muted)]">Items</div></div>
              <div className="bg-slate-50 rounded-lg p-2 text-center"><div className="font-bold text-lg text-green-600">{t.passMark}%</div><div className="text-[var(--text-muted)]">Pass Mark</div></div>
            </div>
            <div className="text-[10px] text-slate-500">All items reference NBC 2016 / BIS clauses</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Versioning Tab ───────────────────────────────────────────────────────────
function VersioningTab() {
  const [selectedStd, setSelectedStd] = useState('NBC')

  const stdMap: Record<string, string> = {
    'NBC': 'NBC',
    'IS 2189': 'BIS-IS2189',
    'IS 15105': 'BIS-IS15105',
    'IS 3844': 'BIS-IS3844',
    'PESO': 'PESO-PA1934',
    'Karnataka': 'STATE-KA',
    'Maharashtra': 'STATE-MH',
  }

  const stdData = versionData.standards.find(s => s.standardId === stdMap[selectedStd])

  return (
    <div className="space-y-5">

      {/* Key architectural message */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="col-span-2 bg-gradient-to-br from-slate-900 to-indigo-950 rounded-2xl p-5 border border-indigo-900/30">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-amber-400 text-lg">🔄</span>
            <h3 className="text-white font-bold text-sm">Regulation Versioning Architecture</h3>
          </div>
          <p className="text-slate-300 text-xs leading-relaxed mb-4">
            FireShield AI tracks every version of every applicable standard. When a new version of NBC, a BIS standard, or a state rule is published,
            only the configuration JSON files need to be updated. The engine automatically applies the correct version based on the audit date.
            Historical audits retain the regulation version that was active when the audit was conducted.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { title: 'Version History', desc: 'Full history of all standards — superseded dates, key changes', icon: '📖' },
              { title: 'Effective Dates', desc: 'Engine applies correct version for any given audit date', icon: '📅' },
              { title: 'Draft Tracking', desc: 'Upcoming regulations visible to Admins before they take effect', icon: '📝' },
              { title: 'Zero-Code Updates', desc: 'JSON file update is all that is needed when regulations change', icon: '⚡' },
            ].map(item => (
              <div key={item.title} className="bg-white/5 rounded-xl p-3">
                <div className="text-base mb-1">{item.icon}</div>
                <div className="text-white text-xs font-medium mb-0.5">{item.title}</div>
                <div className="text-slate-400 text-[10px] leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Update process card */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-green-500 text-base">✅</span>
            <h4 className="font-bold text-sm text-[var(--text)]">When NBC is Revised</h4>
          </div>
          <div className="text-xs text-[var(--text-muted)] mb-3">How to update FireShield AI when regulations change:</div>
          <ol className="space-y-2">
            {(versionData.engineArchitecture.updateProcess.whenNBCIsRevised as string[]).map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
            <div className="text-xs font-bold text-green-700">Code Changes Required</div>
            <div className="text-lg font-black text-green-600">None</div>
            <div className="text-[10px] text-green-600">Zero application code changes</div>
          </div>
        </div>
      </div>

      {/* Standard version selector */}
      <div className="card">
        <h4 className="font-bold text-[var(--text)] mb-3">Version History by Standard</h4>
        <div className="flex gap-2 flex-wrap mb-4">
          {Object.keys(stdMap).map(k => (
            <button key={k} onClick={() => setSelectedStd(k)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium border transition-colors ${selectedStd === k ? 'bg-amber-400 border-amber-400 text-slate-900' : 'border-slate-200 text-slate-600 hover:border-amber-300'}`}>
              {k}
            </button>
          ))}
        </div>

        {stdData && (
          <div>
            <div className="mb-3">
              <div className="font-semibold text-[var(--text)] text-sm">{stdData.fullName}</div>
              <div className="text-xs text-[var(--text-muted)]">Issued by: {stdData.issuedBy}</div>
            </div>
            <div className="relative pl-6">
              {/* Timeline line */}
              <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-slate-200" />
              <div className="space-y-4">
                {(stdData.versions as any[]).map((v, i) => (
                  <div key={v.id} className="relative">
                    {/* Timeline dot */}
                    <div className={`absolute -left-4 top-3 w-3 h-3 rounded-full border-2 ${v.status === 'CURRENT' ? 'bg-green-500 border-green-500' : v.status === 'ANTICIPATED' ? 'bg-purple-400 border-purple-400' : 'bg-slate-300 border-slate-300'}`} />
                    <div className={`rounded-xl p-4 border ${v.status === 'CURRENT' ? 'border-green-200 bg-green-50' : v.status === 'ANTICIPATED' ? 'border-purple-200 bg-purple-50' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                        <div>
                          <div className="font-bold text-sm text-[var(--text)]">{v.version}</div>
                          {v.publishedDate && <div className="text-[10px] text-[var(--text-muted)] mt-0.5">Published: {v.publishedDate.split('T')[0]}</div>}
                          {v.anticipatedYear && <div className="text-[10px] text-[var(--text-muted)] mt-0.5">Anticipated: {v.anticipatedYear}</div>}
                          {v.supersededDate && <div className="text-[10px] text-slate-400 mt-0.5">Superseded: {v.supersededDate.split('T')[0]}</div>}
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${STATUS_COLOR[v.status] ?? 'bg-slate-100 text-slate-500'}`}>{v.status}</span>
                      </div>
                      <ul className="space-y-1">
                        {((v.keyChanges ?? v.anticipatedChanges ?? []) as string[]).map((c: string, ci: number) => (
                          <li key={ci} className="text-xs text-slate-600 flex items-start gap-1.5">
                            <span className={`shrink-0 mt-0.5 ${v.status === 'CURRENT' ? 'text-green-500' : v.status === 'ANTICIPATED' ? 'text-purple-500' : 'text-slate-400'}`}>·</span>
                            {c}
                          </li>
                        ))}
                      </ul>
                      {v.note && <p className="text-xs text-slate-500 mt-2 italic">{v.note}</p>}
                      {v.engineReadiness && (
                        <div className="mt-2 flex items-start gap-1.5 text-[10px] text-amber-700 bg-amber-50 rounded-lg px-2 py-1.5">
                          <span className="shrink-0 mt-0.5">⚙️</span>{v.engineReadiness}
                        </div>
                      )}
                      {/* NBC 2016 amendments */}
                      {v.amendments && (v.amendments as any[]).length > 0 && (
                        <div className="mt-3">
                          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Published Amendments</div>
                          <div className="space-y-1">
                            {(v.amendments as any[]).map((a: any) => (
                              <div key={a.amendmentNo} className="text-[10px] text-slate-600 bg-white rounded px-2 py-1.5 border border-slate-100 flex gap-2">
                                <span className="font-bold text-blue-600 shrink-0">{a.amendmentNo}</span>
                                <span>{a.date} — {a.description}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {/* State adoption */}
                      {v.implementationStatus && (
                        <div className="mt-3">
                          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">State Adoption Status</div>
                          <div className="flex flex-wrap gap-1">
                            {Object.entries(v.implementationStatus).map(([state, status]) => (
                              <span key={state} className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${status === 'Adopted' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                {state}: {String(status)}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upcoming / Draft Regulations */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-bold text-[var(--text)]">Upcoming &amp; Draft Regulations</h4>
          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-medium">Watch List</span>
        </div>
        <p className="text-xs text-[var(--text-muted)] mb-4">
          Regulations at draft or consultation stage. These will be added to the active compliance engine when officially published — requiring only a JSON configuration update.
        </p>
        <div className="space-y-3">
          {(versionData.upcomingRegulations as any[]).map((reg: any) => (
            <div key={reg.id} className={`rounded-xl p-4 border ${
              reg.status === 'NOTIFIED' ? 'border-blue-200 bg-blue-50' :
              reg.status === 'DRAFT' ? 'border-amber-200 bg-amber-50' :
              'border-slate-200 bg-slate-50'
            }`}>
              <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                <div>
                  <div className="font-semibold text-sm text-[var(--text)]">{reg.title}</div>
                  <div className="text-[10px] text-[var(--text-muted)]">{reg.issuingBody} · Expected: {reg.anticipatedDate}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${STATUS_COLOR[reg.status] ?? 'bg-slate-100 text-slate-500 border-slate-200'}`}>{reg.status}</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 mb-2">{reg.description}</p>
              <div className="flex items-start gap-1.5 text-[10px] text-amber-700 bg-amber-50 rounded-lg px-2 py-1.5 border border-amber-100">
                <span className="shrink-0 mt-0.5">⚙️</span>
                <span><strong>Engine Readiness:</strong> {reg.engineReadiness}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function RegulationsPage() {
  const [tab, setTab] = useState<Tab>('All Regulations')
  const [search, setSearch] = useState('')
  const [filterSeverity, setFilterSeverity] = useState('ALL')
  const [filterSource, setFilterSource] = useState('ALL')
  const [filterCategory, setFilterCategory] = useState('ALL')

  const allRules = useMemo(() => getAllRules(), [])

  const categories = useMemo(() =>
    ['ALL', ...new Set(allRules.map(r => r.category))].sort(),
    [allRules]
  )

  const filtered = useMemo(() => {
    let rules = allRules
    if (tab === 'NBC 2016') rules = rules.filter(r => r.source === 'NBC')
    else if (tab === 'BIS Standards') rules = rules.filter(r => r.source === 'BIS')
    else if (tab === 'PESO Rules') rules = rules.filter(r => r.source === 'PESO')

    if (search) {
      const q = search.toLowerCase()
      rules = rules.filter(r =>
        r.title.toLowerCase().includes(q) ||
        r.clause.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.requirement.toLowerCase().includes(q)
      )
    }
    if (filterSeverity !== 'ALL') rules = rules.filter(r => r.severity === filterSeverity)
    if (filterSource !== 'ALL') rules = rules.filter(r => r.source === filterSource)
    if (filterCategory !== 'ALL') rules = rules.filter(r => r.category === filterCategory)
    return rules
  }, [allRules, tab, search, filterSeverity, filterSource, filterCategory])

  const showFilters = ['All Regulations','NBC 2016','BIS Standards','PESO Rules'].includes(tab)

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-start justify-between mb-4 gap-4">
        <div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-1">Platform Admin · Configuration</div>
          <div className="flex items-center gap-3 flex-wrap mb-1">
            <h1 className="text-xl font-bold text-[var(--text)]">Regulation Browser</h1>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500 text-white">NBC 2016 — Current Standard</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900">Future-Ready for NBC Revisions</span>
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            National, State and Local Fire Safety Requirements ·
            <span className="text-amber-500 font-medium"> Configuration-driven · Zero code changes to update regulations</span>
          </p>
        </div>
        <div className="flex gap-2 shrink-0 flex-wrap justify-end">
          <div className="card px-4 py-2 text-center">
            <div className="text-2xl font-black text-purple-600">{allRules.filter(r => r.source === 'NBC').length}</div>
            <div className="text-[10px] text-slate-500">NBC 2016</div>
          </div>
          <div className="card px-4 py-2 text-center">
            <div className="text-2xl font-black text-blue-600">{allRules.filter(r => r.source === 'BIS').length}</div>
            <div className="text-[10px] text-slate-500">BIS</div>
          </div>
          <div className="card px-4 py-2 text-center">
            <div className="text-2xl font-black text-orange-600">{allRules.filter(r => r.source === 'PESO').length}</div>
            <div className="text-[10px] text-slate-500">PESO</div>
          </div>
          <div className="card px-4 py-2 text-center">
            <div className="text-2xl font-black text-green-600">6</div>
            <div className="text-[10px] text-slate-500">States</div>
          </div>
        </div>
      </div>

      {/* Architecture card */}
      <ArchitectureCard />

      {/* Regulations are config-driven info strip */}
      <div className="mb-5 grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { icon: '📂', title: 'Regulations are configuration-driven', body: 'All rules, checklists, and recommendations are stored in JSON files. Updating regulations requires only a file update — not a code change or redeployment.' },
          { icon: '📅', title: 'Effective date and version aware', body: 'Every regulation includes an effective date and superseded date. The engine automatically applies the correct version for any given audit date.' },
          { icon: '🔭', title: 'Upcoming regulations tracked', body: 'Draft and anticipated regulatory changes are visible in the Versioning tab, demonstrating platform readiness before standards are formally published.' },
        ].map(card => (
          <div key={card.title} className="card border-l-4 border-l-amber-400">
            <div className="text-base mb-1.5">{card.icon}</div>
            <div className="font-semibold text-sm text-[var(--text)] mb-1">{card.title}</div>
            <div className="text-xs text-[var(--text-muted)] leading-relaxed">{card.body}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-0.5 border-b border-[var(--border)] mb-5 overflow-x-auto">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors -mb-px shrink-0 ${
              tab === t ? 'border-amber-400 text-[var(--text)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}>{t}</button>
        ))}
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="flex flex-wrap gap-3 mb-5">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search clauses, requirements, categories…"
            className="flex-1 min-w-[200px] border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-[var(--card-bg)] text-[var(--text)] focus:outline-none focus:border-amber-400" />
          <select value={filterSeverity} onChange={e => setFilterSeverity(e.target.value)} className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-[var(--card-bg)] text-[var(--text)] focus:outline-none focus:border-amber-400">
            <option value="ALL">All Severities</option>
            <option value="CRITICAL">Critical</option>
            <option value="MAJOR">Major</option>
            <option value="MINOR">Minor</option>
          </select>
          {tab === 'All Regulations' && (
            <select value={filterSource} onChange={e => setFilterSource(e.target.value)} className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-[var(--card-bg)] text-[var(--text)] focus:outline-none focus:border-amber-400">
              <option value="ALL">All Sources</option>
              <option value="NBC">NBC 2016</option>
              <option value="BIS">BIS</option>
              <option value="PESO">PESO</option>
            </select>
          )}
          <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-[var(--card-bg)] text-[var(--text)] focus:outline-none focus:border-amber-400">
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <div className="flex items-center text-xs text-[var(--text-muted)] px-2">{filtered.length} rule{filtered.length !== 1 ? 's' : ''} shown</div>
        </div>
      )}

      {/* Tab content */}
      {tab === 'State Rules' ? (
        <div className="space-y-4">
          {['Karnataka','Maharashtra','Madhya Pradesh','Delhi','Tamil Nadu','Gujarat'].map(state => {
            const info = getStateInfo(state)
            if (!info) return null
            return (
              <div key={state} className="card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-[var(--text)]">{state}</h3>
                    <p className="text-xs text-[var(--text-muted)]">{info.authority.name}</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-medium">{(info as any).stateCode}</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs mb-4">
                  <div><span className="text-slate-500 block">NOC Form</span><span className="font-medium">{info.authority.nocForm}</span></div>
                  <div><span className="text-slate-500 block">Timeline</span><span className="font-medium">{info.authority.timeline}</span></div>
                  <div><span className="text-slate-500 block">Renewal</span><span className="font-medium">{info.authority.renewalPeriod}</span></div>
                  <div><span className="text-slate-500 block">Emergency</span><span className="font-medium">{info.authority.emergencyContact}</span></div>
                </div>
                <div className="space-y-2">
                  {info.specificRules.map(rule => (
                    <div key={rule.id} className="bg-slate-50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${SEV_COLOR[rule.severity as string] ?? 'bg-gray-100 text-gray-700'}`}>{rule.severity}</span>
                        <span className="text-xs font-medium text-[var(--text)]">{rule.title}</span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">{rule.requirement}</p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      ) : tab === 'Building Mappings' ? (
        <BuildingMappingsTab />
      ) : tab === 'Regulation Engine' ? (
        <RegulationEngineTab />
      ) : tab === 'Checklist Templates' ? (
        <ChecklistTemplatesTab />
      ) : tab === 'Versioning' ? (
        <VersioningTab />
      ) : (
        <RulesTable rules={filtered} />
      )}
    </DashboardLayout>
  )
}
