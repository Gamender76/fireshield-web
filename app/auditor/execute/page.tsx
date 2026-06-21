'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { ALL_FACILITIES, type Facility, type Building, type Floor, type Room, type Asset } from '@/lib/data/auditExecutionData'
import { useAuth } from '@/lib/context/AuthContext'
import { getAllRecommendations } from '@/lib/engine/recommendationEngine'
import { generateChecklist, scoreChecklist, type Answer } from '@/lib/engine/checklistEngine'

// ─── Types ────────────────────────────────────────────────────────────────────
type InspectionAnswer = 'YES' | 'NO' | 'NA'
type ViewMode = 'select' | 'facility' | 'building' | 'floor' | 'room' | 'asset' | 'summary'

interface AssetInspection {
  present: InspectionAnswer; accessible: InspectionAnswer; functional: InspectionAnswer
  expiryValid: InspectionAnswer; pressureOk: InspectionAnswer; signageOk: InspectionAnswer
  sealIntact: InspectionAnswer; comment: string; hasPhoto: boolean; hasVoice: boolean
  findingSeverity: '' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  findingDescription: string; inspectedAt: string; inspectedBy: string
}

interface Finding {
  id: string; assetId: string; assetTag: string; assetType: string
  facility: string; building: string; floor: string; room: string
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  description: string; recommendation: string; targetDays: number
  status: 'Open' | 'Acknowledged'; raisedAt: string
}

const CRITERIA = ['present','accessible','functional','expiryValid','pressureOk','signageOk','sealIntact'] as const

function calcComplianceScore(assetIds: string[], inspections: Record<string, AssetInspection>): number | null {
  let yes = 0, no = 0
  for (const id of assetIds) {
    const ins = inspections[id]
    if (!ins) continue
    for (const k of CRITERIA) {
      if (ins[k] === 'YES') yes++
      else if (ins[k] === 'NO') no++
    }
  }
  return (yes + no) > 0 ? Math.round((yes / (yes + no)) * 100) : null
}

const BLANK_INSPECTION = (): AssetInspection => ({
  present:'NA', accessible:'NA', functional:'NA', expiryValid:'NA',
  pressureOk:'NA', signageOk:'NA', sealIntact:'NA',
  comment:'', hasPhoto:false, hasVoice:false,
  findingSeverity:'', findingDescription:'',
  inspectedAt:'', inspectedBy:'',
})

// ─── Helpers ──────────────────────────────────────────────────────────────────
const SEV_STYLE: Record<string, string> = {
  CRITICAL:'bg-red-100 text-red-700 border-red-200',
  HIGH:    'bg-orange-100 text-orange-700 border-orange-200',
  MEDIUM:  'bg-amber-100 text-amber-700 border-amber-200',
  LOW:     'bg-blue-100 text-blue-700 border-blue-200',
}

const CRIT_STYLE: Record<string, string> = {
  CRITICAL:'border-l-4 border-l-red-500',
  HIGH:    'border-l-4 border-l-orange-500',
  NORMAL:  'border-l-4 border-l-slate-200',
  LOW:     'border-l-4 border-l-blue-200',
}

const STATUS_BADGE: Record<string, string> = {
  OK:       'bg-green-100 text-green-700',
  EXPIRING: 'bg-amber-100 text-amber-700',
  EXPIRED:  'bg-red-100 text-red-700',
  MISSING:  'bg-slate-100 text-slate-500',
  DEFECTIVE:'bg-red-100 text-red-800 font-bold',
}

const ASSET_ICON: Record<string, string> = {
  'Main Electric Fire Pump':'⚙️','Jockey Pump':'⚙️','Diesel Fire Pump':'⚙️',
  'Gas Suppression System — FM200':'💨','Novec 1230 Gas Suppression':'💨',
  'Gas Suppression — FM200':'💨','Gas Suppression System — CO2 Total Flood':'💨',
  'VESDA Aspirating Smoke Detector':'💨',
  'Smoke Detector':'🔵','Heat Detector (Fixed Temp 68°C)':'🌡️',
  'Multi-sensor Detector':'🔵','Multi-sensor Detector (intrinsically safe)':'🔵',
  'Manual Call Point':'🔴','Sprinkler Head — Pendent':'💧',
  'Sprinkler Head — Concealed':'💧','Sprinkler Head — Upright (K-factor 8.0)':'💧',
  'Internal Hydrant 65mm':'🚒','Internal Hydrant Point':'🚒',
  'Emergency Light 2x9W':'💡','Emergency Light 3hr Backup':'💡',
  'Emergency Light — Theatre Grade':'💡','Emergency Light (battery 3hr)':'💡',
  'Emergency Light':'💡',
  'Exit Sign (Internally Lit)':'🚪','Exit Sign (Explosion-proof)':'🚪',
  'Floor Number Signage / Exit Arrow':'🚪',
  'Fire Alarm Control Panel':'📟','PA System Amplifier':'📢',
  'Refuge Floor Phone System':'📞',
  'Water Level Indicator':'📊','Sluice Valve':'🔧',
  'Pressurisation Fan AHU':'💨','Differential Pressure Gauge':'📊',
  'Kitchen Suppression System':'🍳',
  'Under-Floor Heat Detector':'🌡️',
}
function assetIcon(type: string) { return ASSET_ICON[type] ?? '🧯' }
function scoreColor(s: number) { return s >= 85 ? 'text-green-600' : s >= 70 ? 'text-amber-600' : 'text-red-600' }

function getRoomProgress(room: Room, ins: Record<string, AssetInspection>) {
  const total = room.assets.length
  const done = room.assets.filter(a => ins[a.id]?.inspectedAt).length
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 }
}

function getFloorProgress(floor: Floor, ins: Record<string, AssetInspection>) {
  const rps = floor.rooms.map(r => getRoomProgress(r, ins))
  const ta = rps.reduce((s,t) => s + t.total, 0), da = rps.reduce((s,t) => s + t.done, 0)
  return { totalAssets:ta, doneAssets:da, doneRooms:rps.filter(t=>t.pct===100).length, totalRooms:floor.rooms.length, pct:ta ? Math.round((da/ta)*100) : 0 }
}

function getBuildingProgress(building: Building, ins: Record<string, AssetInspection>) {
  const fps = building.floors.map(f => getFloorProgress(f, ins))
  const ta = fps.reduce((s,f)=>s+f.totalAssets,0), da = fps.reduce((s,f)=>s+f.doneAssets,0)
  return { totalAssets:ta, doneAssets:da, pct:ta ? Math.round((da/ta)*100) : 0 }
}

// ─── ProgressRing ─────────────────────────────────────────────────────────────
function ProgressRing({ pct, size=48 }: { pct: number; size?: number }) {
  const r=(size-8)/2, c=2*Math.PI*r, dash=(pct/100)*c
  const col = pct>=80?'#22c55e':pct>=50?'#f59e0b':'#ef4444'
  return (
    <div className="relative flex items-center justify-center" style={{width:size,height:size}}>
      <svg width={size} height={size} className="absolute -rotate-90">
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e2e8f0" strokeWidth={6}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth={6}
          strokeDasharray={`${dash} ${c}`} strokeLinecap="round"/>
      </svg>
      <span className="text-xs font-black" style={{color:col}}>{pct}%</span>
    </div>
  )
}

// ─── Answer Button ─────────────────────────────────────────────────────────────
function AnswerBtn({ value, current, onChange }: { value: InspectionAnswer; current: InspectionAnswer; onChange: (v: InspectionAnswer) => void }) {
  const style = value==='YES'?'bg-green-500 text-white border-green-500 shadow-sm':value==='NO'?'bg-red-500 text-white border-red-500 shadow-sm':'bg-slate-100 text-slate-500 border-slate-200'
  const inactive = 'border-slate-200 text-slate-300 hover:border-slate-300'
  return (
    <button onClick={()=>onChange(value===current?'NA':value)}
      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${current===value?style:inactive}`}>
      {value==='YES'?'✓ Yes':value==='NO'?'✗ No':'N/A'}
    </button>
  )
}

// ─── Findings Panel ────────────────────────────────────────────────────────────
function FindingsPanel({ findings, onClose }: { findings: Finding[]; onClose: () => void }) {
  const sorted = [...findings].sort((a,b)=>['CRITICAL','HIGH','MEDIUM','LOW'].indexOf(a.severity)-['CRITICAL','HIGH','MEDIUM','LOW'].indexOf(b.severity))
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={onClose}/>
      <div className="w-[480px] bg-white shadow-2xl flex flex-col overflow-hidden">
        <div className="bg-slate-900 px-5 py-4 flex items-center justify-between shrink-0">
          <div>
            <div className="text-white font-bold">Findings Raised This Session</div>
            <div className="text-slate-400 text-xs mt-0.5">{findings.length} finding{findings.length!==1?'s':''}</div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-xl">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {sorted.length===0&&<div className="text-center text-slate-400 text-sm py-12">No findings raised yet in this session ✓</div>}
          {sorted.map(f=>(
            <div key={f.id} className={`rounded-xl p-4 border ${f.severity==='CRITICAL'?'bg-red-50 border-red-200':f.severity==='HIGH'?'bg-orange-50 border-orange-200':f.severity==='MEDIUM'?'bg-amber-50 border-amber-200':'bg-blue-50 border-blue-200'}`}>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${SEV_STYLE[f.severity]}`}>{f.severity}</span>
                <span className="text-xs text-slate-500 font-mono">{f.assetTag}</span>
                <span className="ml-auto text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded">{f.status}</span>
              </div>
              <div className="text-xs font-semibold text-slate-800 mb-1">{f.assetType} — {f.room}</div>
              <div className="text-xs text-slate-600 mb-2">{f.description}</div>
              <div className="text-[10px] text-slate-400 flex flex-wrap gap-3">
                <span>📍 {f.floor} · {f.building}</span>
                <span>⏰ Target: {f.targetDays} days</span>
                <span>🕒 {f.raisedAt}</span>
              </div>
              {f.recommendation&&<div className="mt-2 text-[10px] text-green-700 bg-green-50 rounded px-2 py-1.5 border border-green-100">💡 {f.recommendation}</div>}
            </div>
          ))}
        </div>
        {findings.length>0&&(
          <div className="p-4 border-t border-slate-100 shrink-0 space-y-2">
            <div className="grid grid-cols-4 gap-2 text-center">
              {(['CRITICAL','HIGH','MEDIUM','LOW'] as const).map(sev=>{
                const cnt=findings.filter(f=>f.severity===sev).length
                return <div key={sev} className={`py-2 rounded-lg text-xs font-bold ${SEV_STYLE[sev]}`}>{cnt}<div className="font-normal text-[9px] opacity-70">{sev}</div></div>
              })}
            </div>
            <button className="w-full bg-slate-900 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors">Generate Findings Report →</button>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── AI Insight Sidebar ────────────────────────────────────────────────────────
function AIInsight({ room, asset:a }: { room?: Room; asset?: Asset }) {
  const standards = a?.applicableStandards??room?.applicableStandards??[]
  return (
    <div className="bg-gradient-to-b from-slate-900 to-indigo-950 rounded-2xl p-4 space-y-3 text-xs">
      <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
        <span>🤖</span><span>AI Fire Safety Assistant</span>
      </div>
      {a&&(
        <>
          <div>
            <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-1.5">Why this asset is required</div>
            <div className="text-slate-300 leading-relaxed">
              {a.type.includes('Extinguisher')&&'IS 2190:2010 mandates portable extinguishers as the first line of defence. One unit per 100 sqm for assembly occupancies; one per 15 sqm for kitchens with K-class.'}
              {a.type.includes('Detector')&&'Early detection per IS 2189:2008 allows zone identification within seconds. Addressable systems reduce evacuation response time by 40% over conventional systems.'}
              {a.type.includes('Sprinkler')&&'Automatic sprinklers per IS 15105:2002 control 70% of commercial fires with 4 or fewer heads — the single most effective passive protection measure.'}
              {a.type.includes('Hydrant')&&'Internal hydrant system (IS 3844:1989) allows fire brigades to fight deep-seated fires in remote areas of large buildings where external jets cannot reach.'}
              {a.type.includes('Emergency Light')&&'Emergency lighting (IS 1944) must activate within 0.5 seconds, sustain for min 3 hours, and illuminate exit routes to min 1 lux.'}
              {a.type.includes('Gas Suppression')&&'Gas suppression discharges in under 10 seconds, leaving zero residue — critical for server rooms and switchgear where water damage exceeds fire damage.'}
              {a.type.includes('Pump')&&'Fire pumps must maintain 7.0 bar at the topmost hydrant. Diesel backup is mandatory per NBC 2016 Cl. 4.15.6 — grid failures are common during fire events.'}
              {a.type.includes('Kitchen Suppression')&&'Kitchen hood suppression (NBC 2016 Cl. 4.16) addresses Class K fires. K-class extinguishers use wet chemical — water and CO2 are NOT acceptable on cooking oil fires.'}
              {a.type.includes('Manual Call Point')&&'MCPs provide immediate manual fire alert without relying on automatic detection. NBC 2016 requires MCPs within 30m travel distance of any point on a floor.'}
              {!['Extinguisher','Detector','Sprinkler','Hydrant','Emergency Light','Gas Suppression','Pump','Kitchen','Manual Call Point'].some(k=>a.type.includes(k))&&'This asset is required by applicable fire safety standards for the building type and occupancy classification.'}
            </div>
          </div>
          {a.status!=='OK'&&(
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg px-3 py-2">
              <div className="text-red-400 font-bold text-[10px] uppercase tracking-wider mb-1">⚠️ Status Alert</div>
              <div className="text-red-200 text-[11px] leading-relaxed">
                {a.status==='EXPIRING'&&'Approaching expiry. Schedule replacement immediately — operating an expired asset is an offence under the Fire Safety Act.'}
                {a.status==='EXPIRED'&&'EXPIRED: Must be replaced before the facility can be deemed compliant. Raise a CRITICAL finding.'}
                {a.status==='DEFECTIVE'&&'DEFECTIVE: Asset is non-operational. Raise a CRITICAL finding — facility is non-compliant until rectified.'}
                {a.status==='MISSING'&&'MISSING: Required asset not present. Raise a CRITICAL finding immediately.'}
              </div>
            </div>
          )}
          {a.prevFindings.length>0&&(
            <div>
              <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-1">Previous Findings on this Asset</div>
              {a.prevFindings.map((f,i)=><div key={i} className="text-amber-200 bg-amber-500/10 rounded px-2 py-1 mb-1 text-[10px]">⚠️ {f}</div>)}
            </div>
          )}
        </>
      )}
      {!a&&room&&(
        <>
          <div className="text-slate-300">
            {room.criticality==='CRITICAL'&&<div className="text-red-400 font-medium mb-2 text-[11px]">⚠️ CRITICAL AREA — Inspect every asset methodically. Any failure here has life-safety implications.</div>}
            {room.prevFindings.length>0&&(
              <>
                <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-1">Historical Findings in this Room</div>
                {room.prevFindings.map((f,i)=><div key={i} className="text-amber-200 bg-amber-500/10 rounded px-2 py-1 mb-1 text-[10px]">⚠️ {f}</div>)}
              </>
            )}
          </div>
        </>
      )}
      {standards.length>0&&(
        <div>
          <div className="text-slate-400 text-[10px] uppercase tracking-wider mb-1">Applicable Standards</div>
          {standards.map(s=><div key={s} className="text-amber-200 bg-white/5 rounded px-2 py-1 mb-1 text-[10px]">§ {s}</div>)}
        </div>
      )}
    </div>
  )
}

// ─── View: Select Facility ─────────────────────────────────────────────────────
function SelectFacilityView({ onSelect }: { onSelect: (f: Facility) => void }) {
  const ICONS: Record<string,string>={'F-PMB':'🏬','F-AHD':'🏥','F-IMY':'🖥️','F-LTC':'🏭'}
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="text-4xl mb-3">🏢</div>
        <h2 className="text-2xl font-bold text-[var(--text)]">Select Facility to Audit</h2>
        <p className="text-sm text-[var(--text-muted)] mt-1">Organisation → Facility → Building → Floor → Room → Asset</p>
      </div>
      {/* Org-level grouping header */}
      <div className="flex items-center gap-3 mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
        <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center text-slate-900 font-black text-sm shrink-0">🏛</div>
        <div>
          <div className="font-bold text-slate-700 text-sm">Assigned Organisation: Demo Portfolio</div>
          <div className="text-xs text-slate-500">4 facilities across 3 organisations · All assigned to you</div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ALL_FACILITIES.map(f=>{
          const totalAssets=f.buildings.flatMap(b=>b.floors).flatMap(fl=>fl.rooms).flatMap(r=>r.assets).length
          return (
            <button key={f.id} onClick={()=>onSelect(f)} className="card text-left hover:shadow-xl hover:border-amber-300 transition-all group cursor-pointer">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl shrink-0 group-hover:bg-amber-200 transition-colors">{ICONS[f.id]??'🏢'}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-[var(--text)] text-base leading-tight group-hover:text-amber-600 transition-colors">{f.name}</h3>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{f.org}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{f.city}, {f.state}</div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${f.nocStatus==='Valid'?'bg-green-100 text-green-700':f.nocStatus==='Expiring'?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>NOC {f.nocStatus}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center mb-3">
                {[{l:'FRI',v:`${f.fri}`},{l:'Buildings',v:`${f.buildings.length}`},{l:'Assets',v:`${totalAssets}`},{l:'NOC',v:f.nocExpiry.split(' ').slice(0,2).join(' ')}].map(k=>(
                  <div key={k.l} className="bg-slate-50 rounded-lg py-2">
                    <div className={`text-base font-black ${k.l==='FRI'?scoreColor(f.fri):'text-slate-700'}`}>{k.v}</div>
                    <div className="text-[9px] text-slate-400">{k.l}</div>
                  </div>
                ))}
              </div>
              {f.criticalAreas.slice(0,3).length>0&&(
                <div className="flex flex-wrap gap-1">
                  {f.criticalAreas.slice(0,3).map(a=><span key={a} className="text-[10px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-100">⚠️ {a}</span>)}
                  {f.criticalAreas.length>3&&<span className="text-[10px] text-slate-400 self-center">+{f.criticalAreas.length-3} more</span>}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ─── View: Facility ────────────────────────────────────────────────────────────
function FacilityView({ facility:f, onSelectBuilding }: { facility: Facility; onSelectBuilding: (b:Building) => void }) {
  const [facTab, setFacTab] = useState<'buildings'|'checklist'>('buildings')
  const [clAnswers, setClAnswers] = useState<Record<string,Answer>>({})
  const TYPE_MAP: Record<string,string> = { 'Mall':'shopping_mall','Shopping Mall':'shopping_mall','Hospital':'hospital','IT Park':'it_park','Industrial':'industrial' }
  const bldType = TYPE_MAP[f.type] ?? 'shopping_mall'
  const checklist = generateChecklist(bldType, {
    state: f.state, buildingType: bldType,
    occupancyGroup: 'F', heightM: 50, areaSqm: 120000, basements: 2,
  })
  const clScore = checklist ? scoreChecklist(checklist, clAnswers) : null

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center text-2xl shrink-0">🏢</div>
          <div className="flex-1">
            <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">{f.state} · {f.type}</div>
            <h2 className="text-white font-bold text-xl">{f.name}</h2>
            <div className="text-slate-300 text-sm mt-0.5">{f.address}, {f.city}</div>
            <div className="flex flex-wrap gap-3 mt-3 text-xs">
              <span className="text-slate-300">🚒 {f.fireStation} ({f.distanceKm} km)</span>
              <span className="text-slate-300">📞 {f.emergencyContact}</span>
              <span className={`font-bold px-2 py-0.5 rounded-full ${f.nocStatus==='Valid'?'bg-green-500/20 text-green-400':'bg-amber-500/20 text-amber-400'}`}>NOC {f.nocStatus} — {f.nocExpiry}</span>
            </div>
          </div>
          <div className="text-center shrink-0">
            <div className={`text-4xl font-black ${scoreColor(f.complianceScore)}`}>{f.complianceScore}</div>
            <div className="text-slate-400 text-[10px] uppercase mt-0.5">FRI Score</div>
          </div>
        </div>
      </div>

      {f.criticalAreas.length>0&&(
        <div className="card border-l-4 border-l-red-500">
          <div className="text-xs font-bold text-red-600 uppercase tracking-wider mb-2">Critical Areas — Priority Inspection Required</div>
          <div className="flex flex-wrap gap-2">{f.criticalAreas.map(a=><span key={a} className="text-xs bg-red-50 text-red-700 border border-red-100 px-2 py-1 rounded-lg">⚠️ {a}</span>)}</div>
        </div>
      )}

      {f.prevMajorFindings.length>0&&(
        <div className="card">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Previous Major Findings</div>
          {f.prevMajorFindings.map((finding,i)=>(
            <div key={i} className="flex items-start gap-2 text-xs text-amber-900 bg-amber-50 rounded-lg px-3 py-2 mb-2 border border-amber-100"><span className="text-amber-500 shrink-0">⚠️</span>{finding}</div>
          ))}
        </div>
      )}

      <div>
        <h3 className="font-bold text-[var(--text)] mb-3">Buildings — Select to Begin Inspection</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {f.buildings.map(b=>(
            <button key={b.id} onClick={()=>onSelectBuilding(b)} className="card text-left hover:shadow-lg hover:border-amber-300 transition-all group cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-bold text-[var(--text)] group-hover:text-amber-600 transition-colors">{b.name}</div>
                  <div className="text-xs text-slate-500 font-mono">{b.code} · {b.nbcGroup}</div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${SEV_STYLE[b.riskCategory]??'bg-slate-100 text-slate-600 border-slate-200'}`}>{b.riskCategory}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs mb-3">
                {[{l:'Height',v:`${b.heightM}m`},{l:'Floors',v:`G+${b.totalFloors-1}+${b.basements}B`},{l:'Area',v:`${(b.builtUpAreaSqm/1000).toFixed(0)}k sqm`}].map(k=>(
                  <div key={k.l} className="bg-slate-50 rounded-lg py-1.5"><div className="font-bold text-slate-700">{k.v}</div><div className="text-[9px] text-slate-400">{k.l}</div></div>
                ))}
              </div>
              <div className="text-[10px] text-slate-400 mb-2">{b.floors.length} floors · {b.floors.flatMap(fl=>fl.rooms).length} rooms · {b.floors.flatMap(fl=>fl.rooms).flatMap(r=>r.assets).length} assets</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full"><div className="h-full bg-amber-400 rounded-full" style={{width:`${b.complianceScore}%`}}/></div>
                <span className={`text-xs font-bold ${scoreColor(b.complianceScore)}`}>{b.complianceScore}%</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card"><div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Responsible Authority</div><div className="text-sm font-medium text-slate-800">{f.authority}</div><div className="text-xs text-slate-500 mt-1">NOC: {f.nocNumber}</div></div>
        <div className="card"><div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">NOC Status</div><div className={`text-sm font-bold ${f.nocStatus==='Valid'?'text-green-700':f.nocStatus==='Expiring'?'text-amber-700':'text-red-700'}`}>{f.nocStatus} — Valid until {f.nocExpiry}</div></div>
      </div>

      {/* ─── Mode selector ─────────────────────────────────────────────────────── */}
      <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit">
        {([['buildings','🏗 Asset Inspection'],['checklist','📋 Standard Checklist']] as const).map(([key,label])=>(
          <button key={key} onClick={()=>setFacTab(key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${facTab===key?'bg-white shadow-sm text-slate-900':'text-slate-500 hover:text-slate-700'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* ─── Standard Checklist (regulation engine) ───────────────────────────── */}
      {facTab==='checklist' && checklist && (
        <div className="space-y-4">
          {/* Score header */}
          {clScore && clScore.totalAnswered > 0 && (
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl text-white">
              <div className="text-center">
                <div className={`text-4xl font-black ${clScore.overallScore>=80?'text-green-400':clScore.overallScore>=65?'text-amber-400':'text-red-400'}`}>{clScore.overallScore}%</div>
                <div className="text-slate-400 text-xs mt-0.5">Checklist Score</div>
              </div>
              <div className="flex-1 grid grid-cols-3 gap-3 text-center">
                <div><div className="text-lg font-bold text-green-400">{clScore.totalAnswered-clScore.findings.length}</div><div className="text-xs text-slate-400">Compliant</div></div>
                <div><div className="text-lg font-bold text-red-400">{clScore.findings.length}</div><div className="text-xs text-slate-400">Findings</div></div>
                <div><div className="text-lg font-bold text-amber-400">{clScore.criticalFailures.length}</div><div className="text-xs text-slate-400">Critical Fails</div></div>
              </div>
              <div className="text-right text-xs text-slate-400">
                <div>{checklist.label}</div>
                <div className="font-mono mt-0.5">v{checklist.version}</div>
                <div className="mt-1">Pass mark: {checklist.passMark}%</div>
              </div>
            </div>
          )}

          {/* Sections */}
          {checklist.sections.map(section=>{
            const sScore = clScore?.sectionScores[section.id]
            const answered = section.items.filter(i=>clAnswers[i.id]).length
            return (
              <div key={section.id} className="card">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-[var(--text)]">{section.title}</h3>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">{section.items.length} items · weight {section.weight}%</div>
                  </div>
                  {sScore!==undefined && answered>0 && (
                    <span className={`text-sm font-black px-3 py-1 rounded-lg ${sScore>=80?'bg-green-100 text-green-700':sScore>=65?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>{sScore}%</span>
                  )}
                </div>
                <div className="space-y-2">
                  {section.items.map(item=>{
                    const ans = clAnswers[item.id] ?? null
                    return (
                      <div key={item.id} className={`p-3 rounded-xl border transition-all ${ans==='NO'?'bg-red-50 border-red-200':ans==='YES'?'bg-green-50 border-green-200':ans==='NA'?'bg-slate-50 border-slate-200':'border-[var(--border)]'}`}>
                        <div className="flex items-start gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                              {item.critical&&<span className="text-[9px] font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded shrink-0">CRITICAL</span>}
                              {item.ruleRef&&<span className="text-[9px] font-mono text-slate-400 shrink-0">{item.ruleRef}</span>}
                            </div>
                            <p className="text-sm text-[var(--text)] leading-snug">{item.question}</p>
                            {item.guidance&&<p className="text-[10px] text-slate-400 mt-1 italic">💡 {item.guidance}</p>}
                          </div>
                          <div className="flex gap-1 shrink-0">
                            {(['YES','NO','NA'] as Answer[]).map(v=>(
                              <button key={v} onClick={()=>setClAnswers(a=>({...a,[item.id]:ans===v?null:v}))}
                                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                                  ans===v
                                    ? v==='YES'?'bg-green-500 text-white border-green-500':v==='NO'?'bg-red-500 text-white border-red-500':'bg-slate-500 text-white border-slate-500'
                                    : 'border-slate-200 text-slate-400 hover:border-slate-300'
                                }`}>{v==='YES'?'✓':v==='NO'?'✗':'N/A'}</button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ─── View: Building ────────────────────────────────────────────────────────────
function BuildingView({ building:b, inspections, onSelectFloor }: { building:Building; inspections:Record<string,AssetInspection>; onSelectFloor:(f:Floor)=>void }) {
  const bp=getBuildingProgress(b,inspections)
  const sortedFloors=[...b.floors].sort((a,x)=>x.level-a.level)
  const buildingAssetIds = b.floors.flatMap(fl=>fl.rooms).flatMap(r=>r.assets).map(a=>a.id)
  const bCompScore = calcComplianceScore(buildingAssetIds, inspections)
  return (
    <div className="space-y-5">
      <div className="card">
        <div className="flex items-start gap-4">
          <div className="text-4xl">🏗</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h2 className="font-bold text-[var(--text)] text-lg">{b.name}</h2>
              <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{b.code}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded border ${SEV_STYLE[b.riskCategory]}`}>{b.riskCategory} RISK</span>
              {bCompScore!==null&&(
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${bCompScore>=80?'bg-green-50 text-green-700 border-green-200':bCompScore>=60?'bg-amber-50 text-amber-700 border-amber-200':'bg-red-50 text-red-700 border-red-200'}`}>
                  {bCompScore}% Compliance
                </span>
              )}
            </div>
            <div className="text-sm text-[var(--text-muted)]">{b.nbcGroup}</div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-3 text-xs">
              {[{l:'Height',v:`${b.heightM} m`},{l:'Occupancy',v:`${b.occupancy.toLocaleString()}`},{l:'Area',v:`${(b.builtUpAreaSqm/1000).toFixed(1)}k sqm`},{l:'Construction',v:b.constructionType},{l:'Built',v:`${b.yearBuilt}`}].map(k=>(
                <div key={k.l}><div className="text-slate-400">{k.l}</div><div className="font-medium text-slate-700 mt-0.5">{k.v}</div></div>
              ))}
            </div>
          </div>
          <div className="text-center shrink-0">
            <ProgressRing pct={bp.pct} size={64}/>
            <div className="text-[10px] text-slate-400 mt-1">{bp.doneAssets}/{bp.totalAssets} assets</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card"><div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Fire Systems</div><ul className="space-y-1">{b.requiredSystems.map(s=><li key={s} className="text-xs text-slate-700 flex gap-1.5"><span className="text-red-400 shrink-0 mt-0.5">▸</span>{s}</li>)}</ul></div>
        <div className="card">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Applicable Standards</div>
          <div className="flex flex-wrap gap-1 mb-3">{b.applicableStandards.map(s=><span key={s} className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{s}</span>)}</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Documents</div>
          <ul className="space-y-1">{b.requiredDocs.slice(0,5).map(d=><li key={d} className="text-[10px] text-slate-600 flex gap-1.5"><span className="text-blue-400 shrink-0">📋</span>{d}</li>)}</ul>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[var(--text)]">Floor Navigator</h3>
          <div className="text-xs text-slate-400">{b.floors.length} floors · click to inspect</div>
        </div>
        <div className="space-y-1.5">
          {sortedFloors.map(floor=>{
            const fp=getFloorProgress(floor,inspections)
            const hasCritical=floor.rooms.some(r=>r.criticality==='CRITICAL')
            return (
              <button key={floor.id} onClick={()=>onSelectFloor(floor)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all hover:shadow-md text-left ${floor.level<0?'bg-slate-800/5 border-slate-300':floor.level===0?'bg-blue-50/50 border-blue-200':'bg-white border-slate-200 hover:border-amber-300'}`}>
                <div className={`w-10 h-8 rounded-lg flex items-center justify-center text-xs font-black shrink-0 ${floor.level<0?'bg-slate-700 text-white':floor.level===0?'bg-blue-600 text-white':'bg-amber-400 text-slate-900'}`}>
                  {floor.level<0?`B${Math.abs(floor.level)}`:floor.level===0?'GF':`${floor.level}F`}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="text-sm font-semibold text-slate-800">{floor.name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{floor.rooms.length} rooms · {floor.rooms.flatMap(r=>r.assets).length} assets{floor.criticalAreas.length>0&&<span className="text-red-500 ml-2">⚠️ {floor.criticalAreas.slice(0,2).join(' · ')}</span>}</div>
                </div>
                {hasCritical&&<span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-medium shrink-0">CRITICAL</span>}
                <div className="flex items-center gap-2 shrink-0">
                  <div className="w-20 h-1.5 bg-slate-200 rounded-full"><div className={`h-full rounded-full ${fp.pct===100?'bg-green-500':fp.pct>0?'bg-amber-400':'bg-slate-300'}`} style={{width:`${fp.pct}%`}}/></div>
                  <span className={`text-xs font-bold w-8 text-right ${fp.pct===100?'text-green-600':fp.pct>0?'text-amber-600':'text-slate-400'}`}>{fp.pct}%</span>
                </div>
                <span className="text-slate-300 shrink-0">›</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ─── View: Floor ───────────────────────────────────────────────────────────────
function FloorView({ floor, inspections, onSelectRoom }: { floor:Floor; inspections:Record<string,AssetInspection>; onSelectRoom:(r:Room)=>void }) {
  const fp=getFloorProgress(floor,inspections)
  const floorAssetIds = floor.rooms.flatMap(r=>r.assets).map(a=>a.id)
  const fCompScore = calcComplianceScore(floorAssetIds, inspections)
  return (
    <div className="space-y-5">
      <div className="card">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-10 rounded-xl flex items-center justify-center text-sm font-black shrink-0 ${floor.level<0?'bg-slate-700 text-white':floor.level===0?'bg-blue-600 text-white':'bg-amber-400 text-slate-900'}`}>
            {floor.level<0?`B${Math.abs(floor.level)}`:floor.level===0?'GF':`${floor.level}F`}
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-[var(--text)] text-lg">{floor.name}</h2>
            <div className="text-xs text-[var(--text-muted)]">{floor.rooms.length} rooms · {fp.totalAssets} assets to inspect</div>
            {fCompScore!==null&&(
              <div className={`inline-flex items-center gap-1 mt-1 text-xs font-bold px-2 py-0.5 rounded-full border ${fCompScore>=80?'bg-green-50 text-green-700 border-green-200':fCompScore>=60?'bg-amber-50 text-amber-700 border-amber-200':'bg-red-50 text-red-700 border-red-200'}`}>
                {fCompScore>=80?'✓':fCompScore>=60?'⚠':'✗'} {fCompScore}% Compliance
              </div>
            )}
          </div>
          <ProgressRing pct={fp.pct} size={56}/>
        </div>
        {floor.criticalAreas.length>0&&(
          <div className="mt-3 flex flex-wrap gap-1.5">{floor.criticalAreas.map(a=><span key={a} className="text-[10px] bg-red-50 text-red-600 border border-red-100 px-2 py-0.5 rounded">⚠️ {a}</span>)}</div>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {floor.rooms.map(room=>{
          const rp=getRoomProgress(room,inspections)
          const defects=room.assets.filter(a=>a.status!=='OK').length
          return (
            <button key={room.id} onClick={()=>onSelectRoom(room)} className={`card text-left hover:shadow-lg transition-all group ${CRIT_STYLE[room.criticality]}`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${room.criticality==='CRITICAL'?'bg-red-100 text-red-600':room.criticality==='HIGH'?'bg-orange-100 text-orange-600':'bg-slate-100 text-slate-500'}`}>{room.criticality}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{room.number}</span>
                  </div>
                  <div className="font-semibold text-[var(--text)] text-sm group-hover:text-amber-600 transition-colors">{room.name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 capitalize">{room.type.replace(/_/g,' ')} · {room.areaSqm} sqm</div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`text-xl font-black ${scoreColor(rp.pct)}`}>{rp.pct}%</div>
                  <div className="text-[9px] text-slate-400">{rp.done}/{rp.total}</div>
                </div>
              </div>
              <div className="h-1.5 bg-slate-200 rounded-full mb-3"><div className={`h-full rounded-full ${rp.pct===100?'bg-green-500':rp.pct>0?'bg-amber-400':'bg-slate-300'}`} style={{width:`${rp.pct}%`}}/></div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-slate-500">{room.assets.length} assets</span>
                {defects>0&&<span className="text-red-500 font-medium">⚠️ {defects} issue{defects>1?'s':''}</span>}
                {rp.pct===100&&<span className="text-green-500 font-medium">✓ Complete</span>}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ─── View: Room ────────────────────────────────────────────────────────────────
function RoomView({ room, inspections, onSelectAsset }: { room:Room; inspections:Record<string,AssetInspection>; onSelectAsset:(a:Asset)=>void }) {
  const [tab,setTab]=useState<'assets'|'expected'|'standards'|'findings'>('assets')
  const rp=getRoomProgress(room,inspections)
  return (
    <div className="space-y-5">
      <div className={`card ${CRIT_STYLE[room.criticality]}`}>
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${room.criticality==='CRITICAL'?'bg-red-100':room.criticality==='HIGH'?'bg-orange-100':'bg-slate-100'}`}>
            {room.type==='fire_pump_room'?'⚙️':room.type==='fire_control_room'?'📟':room.type==='server_room'?'🖥️':room.type==='operation_theatre'?'🏥':room.type==='food_court'?'🍽️':room.type==='chemical_storage'?'⚗️':room.type==='welding_area'?'⚒️':room.type==='icu'?'🩺':room.type==='electrical_room'?'⚡':room.type==='staircase'?'🚶':room.type==='emergency_ward'?'🚑':room.type==='medical_gas_room'?'💉':room.type==='water_storage'?'💧':room.type==='dg_room'?'⚡':room.type==='pharmacy_store'?'💊':'🏠'}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h2 className="font-bold text-[var(--text)] text-lg">{room.name}</h2>
              <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">{room.number}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${room.criticality==='CRITICAL'?'bg-red-100 text-red-700':room.criticality==='HIGH'?'bg-orange-100 text-orange-700':'bg-slate-100 text-slate-500'}`}>{room.criticality}</span>
            </div>
            <div className="text-xs text-[var(--text-muted)] capitalize">{room.type.replace(/_/g,' ')} · {room.areaSqm} sqm</div>
          </div>
          <div className="text-center shrink-0"><ProgressRing pct={rp.pct} size={56}/><div className="text-[10px] text-slate-400 mt-1">{rp.done}/{rp.total}</div></div>
        </div>
      </div>

      <div className="flex gap-0.5 border-b border-[var(--border)]">
        {(['assets','expected','standards','findings'] as const).map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={`px-3 py-2 text-xs font-medium border-b-2 -mb-px transition-colors ${tab===t?'border-amber-400 text-[var(--text)]':'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'}`}>
            {t==='assets'?`Assets (${room.assets.length})`:t==='expected'?'Expected Items':t==='standards'?'Standards':`History (${room.prevFindings.length})`}
          </button>
        ))}
      </div>

      {tab==='assets'&&(
        <div className="space-y-2">
          {room.assets.map(a=>{
            const ins=inspections[a.id]; const done=!!ins?.inspectedAt; const hasIssue=a.status!=='OK'
            return (
              <button key={a.id} onClick={()=>onSelectAsset(a)} className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-md text-left ${done?'bg-green-50 border-green-200':hasIssue?'bg-red-50 border-red-200':'bg-white border-slate-200 hover:border-amber-300'}`}>
                <div className="text-2xl shrink-0">{assetIcon(a.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <span className="text-sm font-semibold text-slate-800">{a.type}</span>
                    {a.capacity&&<span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{a.capacity}</span>}
                  </div>
                  <div className="text-xs text-slate-500 font-mono">{a.tag} · {a.make} {a.model}</div>
                  {a.expiryDate!=='—'&&<div className="text-[10px] text-slate-400 mt-0.5">Expiry: {a.expiryDate} · Last svc: {a.lastServiceDate}</div>}
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${STATUS_BADGE[a.status]}`}>{a.status}</span>
                  {done?<span className="text-[10px] text-green-600 font-medium">✓ Inspected</span>:<span className="text-[10px] text-slate-400">Tap to inspect →</span>}
                </div>
              </button>
            )
          })}
        </div>
      )}
      {tab==='expected'&&(
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card"><div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Expected Assets</div>{room.expectedAssets.map(a=><div key={a} className="flex items-start gap-2 text-xs text-slate-700 mb-1.5"><span className="text-amber-500 shrink-0 mt-0.5">▸</span>{a}</div>)}</div>
          <div className="card"><div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Expected Documents / Records</div>{room.expectedDocs.map(d=><div key={d} className="flex items-start gap-2 text-xs text-slate-700 mb-1.5"><span className="text-blue-400 shrink-0 mt-0.5">📋</span>{d}</div>)}</div>
        </div>
      )}
      {tab==='standards'&&(
        <div className="card space-y-2">{room.applicableStandards.map(s=><div key={s} className="flex items-start gap-2 text-xs text-slate-700 bg-purple-50 border border-purple-100 rounded-lg px-3 py-2"><span className="text-purple-500 shrink-0 mt-0.5">§</span>{s}</div>)}</div>
      )}
      {tab==='findings'&&(
        <div className="space-y-2">
          {room.prevFindings.length===0&&<div className="card text-center py-8 text-slate-400 text-sm">No previous findings for this room ✓</div>}
          {room.prevFindings.map((f,i)=><div key={i} className="flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3"><span className="text-amber-500 shrink-0 mt-0.5">⚠️</span><span className="text-xs text-amber-900">{f}</span></div>)}
        </div>
      )}
    </div>
  )
}

// ─── View: Asset Inspection ────────────────────────────────────────────────────
function AssetView({ asset:a, room, floor, building, inspection, onUpdate, onRaiseFinding }: {
  asset:Asset; room:Room; floor:Floor; building:Building
  inspection:AssetInspection; onUpdate:(f:Partial<AssetInspection>)=>void
  onRaiseFinding:(f:Omit<Finding,'id'>)=>void
}) {
  const { user } = useAuth()
  const [saved,setSaved]=useState(!!inspection.inspectedAt)
  const isExtinguisher=a.type.toLowerCase().includes('extinguisher')
  const isHydrant=a.type.toLowerCase().includes('hydrant')
  const isPump=a.type.toLowerCase().includes('pump')
  const hasPressure=isExtinguisher||isHydrant||isPump
  const answeredNo=[inspection.present,inspection.accessible,inspection.functional,inspection.expiryValid,inspection.sealIntact,hasPressure?inspection.pressureOk:'NA'].some(v=>v==='NO')

  function getRecommendation() {
    if(inspection.present==='NO') return `Procure and install missing ${a.type} immediately from IS-marked vendor. Obtain installation certificate.`
    if(inspection.accessible==='NO') return `Clear obstruction around ${a.type}. Maintain minimum 1m clearance radius (NBC 2016).`
    if(inspection.functional==='NO') return `Replace/repair defective ${a.type}. Obtain test certificate from licensed vendor.`
    if(inspection.expiryValid==='NO') return `Replace expired ${a.type} within 48 hours. Non-compliance is an offence under the Fire Safety Act.`
    if(inspection.pressureOk==='NO') return `Recharge/recalibrate ${a.type}. Pressure must be within green zone on gauge.`
    if(inspection.sealIntact==='NO') return `Replace ${a.type} — broken seal indicates prior discharge. Unit is not serviceable.`
    return `Rectify all identified deficiencies for ${a.type} as per applicable standards.`
  }

  function handleSave() {
    const now=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})
    onUpdate({inspectedAt:`${new Date().toLocaleDateString('en-IN')} ${now}`,inspectedBy:user?.name??'Auditor'})
    if(answeredNo&&inspection.findingSeverity) {
      onRaiseFinding({
        assetId:a.id,assetTag:a.tag,assetType:a.type,
        facility:'',building:building.name,floor:floor.name,room:room.name,
        severity:inspection.findingSeverity as Finding['severity'],
        description:inspection.findingDescription||`${a.type} (${a.tag}) — Inspection checklist failure`,
        recommendation:getRecommendation(),
        targetDays:inspection.findingSeverity==='CRITICAL'?3:inspection.findingSeverity==='HIGH'?15:30,
        status:'Open',raisedAt:`${new Date().toLocaleDateString('en-IN')} ${now}`,
      })
    }
    setSaved(true)
  }

  return (
    <div className="space-y-4">
      {/* Asset info card */}
      <div className={`card border-2 ${a.status==='OK'?'border-green-200':a.status==='EXPIRING'?'border-amber-300':'border-red-300'}`}>
        <div className="flex items-start gap-4">
          <div className="text-4xl">{assetIcon(a.type)}</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h2 className="font-bold text-[var(--text)] text-base">{a.type}</h2>
              {a.capacity&&<span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">{a.capacity}</span>}
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${STATUS_BADGE[a.status]}`}>{a.status}</span>
              {saved&&<span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">✓ Inspected</span>}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1.5 text-xs mt-2">
              {[['Tag',a.tag],['Make / Model',`${a.make} ${a.model}`],['Installed',a.installDate],['Expiry',a.expiryDate],['Last Service',a.lastServiceDate],['AMC Vendor',a.amcVendor],['AMC Expiry',a.amcExpiry],a.serialNumber?['Serial No.',a.serialNumber]:null].filter(Boolean).map(pair=>pair&&(
                <div key={pair[0]}><span className="text-slate-400">{pair[0]}: </span><span className={`font-medium ${pair[0]==='Expiry'&&a.status==='EXPIRED'?'text-red-600 font-bold':pair[0]==='Expiry'&&a.status==='EXPIRING'?'text-amber-600 font-bold':''}`}>{pair[1]}</span></div>
              ))}
            </div>
          </div>
          {/* QR code simulation */}
          <div className="shrink-0">
            <div className="w-14 h-14 bg-slate-900 rounded-lg p-1.5 grid grid-cols-6 gap-px">
              {Array.from({length:36},(_,i)=>(
                <div key={i} className={`${[0,1,2,3,4,5,6,11,12,17,18,23,24,29,30,31,32,33,34,35,7,14,21,28,8,15,22,9,16].includes(i)?'bg-white':'bg-slate-900'} rounded-sm`}/>
              ))}
            </div>
            <div className="text-[8px] text-slate-400 text-center mt-1">QR · {a.tag}</div>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="card">
        <h3 className="font-bold text-[var(--text)] mb-4">Field Inspection Checklist</h3>
        <div className="space-y-2.5">
          {[
            {l:'Asset Present at Designated Location',k:'present' as const,req:true},
            {l:'Accessible — Min 1m clearance, not obstructed',k:'accessible' as const,req:true},
            {l:'Functional — Operational and ready for use',k:'functional' as const,req:true},
            {l:'Expiry Date Valid — Not expired or due within 30 days',k:'expiryValid' as const,req:true},
            hasPressure?{l:'Pressure / Charge Level — Gauge within green zone',k:'pressureOk' as const,req:true}:null,
            isExtinguisher?{l:'Safety Seal & Pin Intact — Not previously discharged',k:'sealIntact' as const,req:true}:null,
            {l:'Identification Label / Signage Present and legible',k:'signageOk' as const,req:false},
          ].filter(Boolean).map(item=>item&&(
            <div key={item.k} className={`flex items-center justify-between gap-4 py-2.5 rounded-lg px-3 ${item.req?'':''} border-b border-slate-100 last:border-b-0`}>
              <div className="flex-1 text-sm text-slate-700">{item.l}{item.req&&<span className="text-red-400 ml-0.5">*</span>}</div>
              <div className="flex gap-1.5 shrink-0">
                <AnswerBtn value="YES" current={inspection[item.k]} onChange={v=>onUpdate({[item.k]:v})}/>
                <AnswerBtn value="NO" current={inspection[item.k]} onChange={v=>onUpdate({[item.k]:v})}/>
                <AnswerBtn value="NA" current={inspection[item.k]} onChange={v=>onUpdate({[item.k]:v})}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Evidence */}
      <div className="card">
        <h3 className="font-bold text-[var(--text)] mb-3 text-sm">Evidence Capture</h3>
        <div className="grid grid-cols-3 gap-3 mb-3">
          <button onClick={()=>onUpdate({hasPhoto:!inspection.hasPhoto})} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all ${inspection.hasPhoto?'bg-green-50 border-green-300':'border-dashed border-slate-300 hover:border-amber-300'}`}>
            <span className="text-2xl">{inspection.hasPhoto?'✅':'📷'}</span>
            <span className="text-xs font-medium text-slate-600">{inspection.hasPhoto?'Photo Added':'Add Photo'}</span>
          </button>
          <button onClick={()=>onUpdate({hasVoice:!inspection.hasVoice})} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all ${inspection.hasVoice?'bg-green-50 border-green-300':'border-dashed border-slate-300 hover:border-amber-300'}`}>
            <span className="text-2xl">{inspection.hasVoice?'✅':'🎙️'}</span>
            <span className="text-xs font-medium text-slate-600">{inspection.hasVoice?'Voice Added':'Voice Note'}</span>
          </button>
          <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-green-200 bg-green-50">
            <span className="text-2xl">📍</span>
            <span className="text-xs font-medium text-green-700">GPS Captured</span>
            <span className="text-[9px] text-green-600">12.9826°N 77.5877°E</span>
          </div>
        </div>
        <textarea value={inspection.comment} onChange={e=>onUpdate({comment:e.target.value})}
          rows={3} placeholder="Inspector observations, defect details, brand information, any other notes..."
          className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:border-amber-400"/>
      </div>

      {/* Finding raiser — shows when any NO is selected */}
      {answeredNo&&(
        <div className="card border-2 border-amber-300 bg-amber-50">
          <h3 className="font-bold text-amber-800 mb-3 text-sm">⚠️ Raise Finding</h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">Severity *</label>
              <div className="flex gap-2 flex-wrap">
                {(['CRITICAL','HIGH','MEDIUM','LOW'] as const).map(sev=>(
                  <button key={sev} onClick={()=>onUpdate({findingSeverity:sev})}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-bold transition-all ${inspection.findingSeverity===sev?`${SEV_STYLE[sev]} border`:'border-slate-200 text-slate-500 hover:border-slate-400'}`}>
                    {sev==='CRITICAL'?'🚨':sev==='HIGH'?'🔴':sev==='MEDIUM'?'🟡':'🔵'} {sev}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">Finding Description *</label>
              <textarea value={inspection.findingDescription} onChange={e=>onUpdate({findingDescription:e.target.value})}
                rows={2} placeholder="Describe the non-compliance — what is wrong, exact location, what risk it poses..."
                className="w-full border border-amber-200 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:border-amber-400 bg-white"/>
            </div>
          </div>
        </div>
      )}

      {/* Auto-metadata */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Auto-Captured Metadata</div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
          {[['Auditor',user?.name??'Current User'],['Timestamp',new Date().toLocaleString('en-IN')],['GPS','12.9826°N, 77.5877°E'],['Building',building.name],['Floor',floor.name],['Room',`${room.number} — ${room.name}`]].map(([l,v])=>(
            <div key={l}><span className="text-slate-400">{l}: </span><span className="font-medium text-slate-700">{v}</span></div>
          ))}
        </div>
      </div>

      {!saved?(
        <button onClick={handleSave} className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-xl font-bold text-sm transition-colors">
          ✓ Complete Inspection &amp; Save
        </button>
      ):(
        <div className="bg-green-50 border border-green-300 rounded-xl px-5 py-4 text-center">
          <div className="text-green-700 font-bold text-base">✅ Asset Inspection Recorded</div>
          <div className="text-green-600 text-xs mt-1">by {inspection.inspectedBy} · {inspection.inspectedAt}</div>
        </div>
      )}
    </div>
  )
}

// ─── Audit Summary View ───────────────────────────────────────────────────────
function AuditSummaryView({ facility, inspections, findings, inspectedCount, totalAssets, onBack, onReset }:{
  facility: Facility; inspections: Record<string,AssetInspection>; findings: Finding[];
  inspectedCount: number; totalAssets: number; onBack:()=>void; onReset:()=>void;
}) {
  const allRooms = facility.buildings.flatMap(b=>b.floors).flatMap(fl=>fl.rooms)
  const allAssets = allRooms.flatMap(r=>r.assets)
  const yesCount = Object.values(inspections).reduce((s,i)=>s+CRITERIA.filter(k=>i[k]==='YES').length,0)
  const noCount  = Object.values(inspections).reduce((s,i)=>s+CRITERIA.filter(k=>i[k]==='NO').length,0)
  const naCount  = Object.values(inspections).reduce((s,i)=>s+CRITERIA.filter(k=>i[k]==='NA').length,0)
  const totalAnswered = yesCount + noCount
  const complianceScore = totalAnswered>0 ? Math.round((yesCount/totalAnswered)*100) : 0

  const critCount = findings.filter(f=>f.severity==='CRITICAL').length
  const highCount = findings.filter(f=>f.severity==='HIGH').length
  const medCount  = findings.filter(f=>f.severity==='MEDIUM').length
  const lowCount  = findings.filter(f=>f.severity==='LOW').length

  // Risk score: weighted findings
  const riskRaw = critCount*10 + highCount*7 + medCount*4 + lowCount*1
  const riskScore = Math.max(0, Math.min(100, 100 - riskRaw))

  // Readiness: blend compliance, no open criticals, good inspection coverage
  const coveragePct = totalAssets>0 ? Math.round((inspectedCount/totalAssets)*100) : 0
  const readinessScore = Math.round((complianceScore*0.5 + riskScore*0.3 + coveragePct*0.2))

  const scoreColor = (s:number) => s>=80?'text-green-600':s>=60?'text-amber-500':s>=40?'text-orange-600':'text-red-600'
  const scoreBg    = (s:number) => s>=80?'bg-green-50 border-green-200':s>=60?'bg-amber-50 border-amber-200':s>=40?'bg-orange-50 border-orange-200':'bg-red-50 border-red-200'

  const auditNo = `AUD-${new Date().getFullYear()}${String(new Date().getMonth()+1).padStart(2,'0')}-${Math.floor(Math.random()*900+100)}`

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">Audit Complete</div>
            <h2 className="text-2xl font-black">{facility.name}</h2>
            <p className="text-slate-400 text-sm mt-1">{facility.org} · {facility.city}, {facility.state}</p>
            <p className="text-slate-500 text-xs mt-2 font-mono">{auditNo}</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-400 mb-1">Audit Date</div>
            <div className="font-semibold">{new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</div>
            <div className="text-xs text-slate-400 mt-2">Auditor</div>
            <div className="font-semibold">Priya Nair</div>
          </div>
        </div>
      </div>

      {/* Score cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label:'Compliance Score', value:complianceScore, desc:'Compliant items ÷ Total items × 100' },
          { label:'Risk Score',       value:riskScore,       desc:'Weighted by finding severity' },
          { label:'Readiness Score',  value:readinessScore,  desc:'Compliance + Risk + Coverage' },
        ].map(s=>(
          <div key={s.label} className={`card border-2 text-center ${scoreBg(s.value)}`}>
            <div className={`text-5xl font-black mb-1 ${scoreColor(s.value)}`}>{s.value}%</div>
            <div className="text-sm font-bold text-slate-700">{s.label}</div>
            <div className="text-[10px] text-slate-500 mt-1">{s.desc}</div>
          </div>
        ))}
      </div>

      {/* Inspection stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label:'Assets Inspected',  value:`${inspectedCount}/${totalAssets}`, sub:`${coveragePct}% coverage`   },
          { label:'Checklist Answered',value:`${totalAnswered}`,                 sub:`${yesCount} YES · ${noCount} NO · ${naCount} N/A` },
          { label:'Total Findings',    value:`${findings.length}`,               sub:'Raised in this session'     },
          { label:'Buildings Covered', value:`${facility.buildings.length}`,     sub:`${allRooms.length} rooms`   },
        ].map(k=>(
          <div key={k.label} className="card">
            <div className="text-xs text-slate-500 mb-1">{k.label}</div>
            <div className="text-2xl font-black text-slate-800">{k.value}</div>
            <div className="text-[10px] text-slate-400 mt-0.5">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Findings breakdown */}
      <div className="card">
        <h3 className="font-bold text-slate-700 mb-3">Findings Breakdown</h3>
        <div className="grid grid-cols-4 gap-3 mb-4">
          {[['CRITICAL',critCount,'bg-red-100 text-red-700'],['HIGH',highCount,'bg-orange-100 text-orange-700'],['MEDIUM',medCount,'bg-amber-100 text-amber-700'],['LOW',lowCount,'bg-slate-100 text-slate-600']].map(([sev,cnt,cls])=>(
            <div key={sev as string} className={`rounded-xl p-3 text-center ${cls as string}`}>
              <div className="text-2xl font-black">{cnt as number}</div>
              <div className="text-xs font-semibold mt-0.5">{sev as string}</div>
            </div>
          ))}
        </div>
        {findings.length>0 ? (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {findings.map(f=>(
              <div key={f.id} className="flex items-start gap-2 text-xs p-2 bg-slate-50 rounded-lg">
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${f.severity==='CRITICAL'?'bg-red-100 text-red-700':f.severity==='HIGH'?'bg-orange-100 text-orange-700':f.severity==='MEDIUM'?'bg-amber-100 text-amber-700':'bg-slate-100 text-slate-600'}`}>{f.severity}</span>
                <span className="text-slate-700">{f.description}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-green-600 font-medium">✅ No findings raised — excellent compliance!</div>
        )}
      </div>

      {/* Recommendations — from engine */}
      <div className="card">
        <h3 className="font-bold text-slate-700 mb-3">AI-Powered Recommendations</h3>
        <div className="space-y-2">
          {critCount>0&&(
            <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-xl">
              <span className="text-red-500 text-base shrink-0 mt-0.5">🔴</span>
              <div>
                <div className="text-sm font-semibold text-red-700">CRITICAL — Immediate Action Required</div>
                <div className="text-xs text-red-600 mt-0.5">Address {critCount} critical finding{critCount>1?'s':''} within 24 hours. Under NBC 2016 Cl. 4.1, unresolved critical deficiencies constitute a regulatory violation and may trigger NOC suspension.</div>
              </div>
            </div>
          )}
          {highCount>0&&(
            <div className="flex items-start gap-3 p-3 bg-orange-50 border border-orange-200 rounded-xl">
              <span className="text-orange-500 text-base shrink-0 mt-0.5">🟠</span>
              <div>
                <div className="text-sm font-semibold text-orange-700">HIGH — 7-Day Rectification Required</div>
                <div className="text-xs text-orange-600 mt-0.5">Resolve {highCount} high-severity finding{highCount>1?'s':''} within 7 days. Document corrective actions in the CAPA register and verify with re-inspection.</div>
              </div>
            </div>
          )}
          {complianceScore<80&&(
            <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-xl">
              <span className="text-amber-500 text-base shrink-0 mt-0.5">⚠️</span>
              <div>
                <div className="text-sm font-semibold text-amber-700">Below Compliance Threshold</div>
                <div className="text-xs text-amber-600 mt-0.5">Compliance score {complianceScore}% is below the 80% acceptable threshold. A follow-up inspection should be scheduled within 30 days to verify rectification.</div>
              </div>
            </div>
          )}
          {coveragePct<100&&(
            <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-xl">
              <span className="text-blue-500 text-base shrink-0 mt-0.5">ℹ️</span>
              <div>
                <div className="text-sm font-semibold text-blue-700">Incomplete Coverage</div>
                <div className="text-xs text-blue-600 mt-0.5">{totalAssets-inspectedCount} asset{totalAssets-inspectedCount>1?'s':''} remain uninspected ({100-coveragePct}% uncovered). Schedule return visit. Scores reflect inspected assets only and may not represent true facility status.</div>
              </div>
            </div>
          )}
          {/* Engine recommendations — top 3 by severity */}
          {getAllRecommendations().slice(0,3).map(rec=>(
            <div key={rec.id} className={`flex items-start gap-3 p-3 rounded-xl border ${rec.severity==='CRITICAL'?'bg-red-50 border-red-200':rec.severity==='MAJOR'?'bg-amber-50 border-amber-200':'bg-slate-50 border-slate-200'}`}>
              <span className="text-base shrink-0 mt-0.5">{rec.severity==='CRITICAL'?'🔴':rec.severity==='MAJOR'?'🟡':'🔵'}</span>
              <div className="flex-1 min-w-0">
                <div className={`text-xs font-bold ${rec.severity==='CRITICAL'?'text-red-700':rec.severity==='MAJOR'?'text-amber-700':'text-slate-700'}`}>{rec.title}</div>
                <div className="text-xs text-slate-600 mt-0.5">{rec.shortText}</div>
                <div className="flex flex-wrap gap-3 mt-1.5 text-[10px] text-slate-400">
                  <span>⏱ {rec.estimatedTimeline}</span>
                  <span>💰 {rec.estimatedCost}</span>
                  <span>📋 {rec.authority}</span>
                </div>
              </div>
            </div>
          ))}
          {findings.length===0&&complianceScore>=80&&(
            <div className="flex items-start gap-2 p-3 bg-green-50 border border-green-200 rounded-xl text-sm">
              <span className="text-green-500 shrink-0">✅</span>
              <span className="text-green-700">Excellent compliance. No critical findings raised. Maintain current maintenance schedule and confirm next audit date with Safety Manager.</span>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 print:hidden">
        <button onClick={()=>window.print()} className="btn btn-primary flex items-center gap-2">🖨️ Print Report</button>
        <button className="btn btn-outline flex items-center gap-2" onClick={()=>{
          const el=document.getElementById('report-preview'); if(el) el.style.display='flex'
        }}>📄 Full Report Preview</button>
        <button className="btn btn-outline flex items-center gap-2">📤 Submit to Safety Manager</button>
        <button onClick={onBack} className="btn btn-ghost">← Back to Facility</button>
        <button onClick={onReset} className="btn btn-ghost text-red-500">Start New Audit</button>
      </div>

      {/* ─── Full Report Preview ───────────────────────────────────────────────── */}
      <div id="report-preview" style={{display:'none'}} className="fixed inset-0 z-50 bg-black/60 items-start justify-center overflow-y-auto p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl my-4">
          {/* Preview header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 print:hidden">
            <span className="font-bold text-slate-800">Audit Report Preview</span>
            <div className="flex gap-2">
              <button onClick={()=>window.print()} className="btn btn-primary text-sm">🖨️ Print</button>
              <button onClick={()=>{const el=document.getElementById('report-preview');if(el)el.style.display='none'}} className="btn btn-outline text-sm">Close</button>
            </div>
          </div>

          {/* Report body */}
          <div className="p-8 space-y-6 text-slate-800" id="printable-report">
            {/* Cover */}
            <div className="border-b-2 border-slate-900 pb-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">FireShield AI™ — Audit Report</div>
                  <h1 className="text-2xl font-black text-slate-900">{facility.name}</h1>
                  <p className="text-slate-500 mt-1">{facility.org} · {facility.city}, {facility.state}</p>
                </div>
                <div className="text-right text-sm text-slate-500">
                  <div className="font-mono font-bold text-slate-700 text-base">{auditNo}</div>
                  <div className="mt-1">{new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</div>
                  <div>Auditor: Priya Nair</div>
                </div>
              </div>
            </div>

            {/* Executive Summary */}
            <div>
              <h2 className="text-base font-black text-slate-800 uppercase tracking-wide mb-3 border-b border-slate-200 pb-1">1. Executive Summary</h2>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  {label:'Compliance Score',value:`${complianceScore}%`,color:complianceScore>=80?'text-green-600':complianceScore>=60?'text-amber-600':'text-red-600'},
                  {label:'Risk Score',value:`${riskScore}%`,color:riskScore>=80?'text-green-600':riskScore>=60?'text-amber-600':'text-red-600'},
                  {label:'Readiness Score',value:`${readinessScore}%`,color:readinessScore>=80?'text-green-600':readinessScore>=60?'text-amber-600':'text-red-600'},
                ].map(s=>(
                  <div key={s.label} className="text-center border border-slate-200 rounded-lg p-3">
                    <div className={`text-3xl font-black ${s.color}`}>{s.value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                A fire safety audit of <strong>{facility.name}</strong> was conducted on {new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})} by {facility.org}. The audit covered {inspectedCount} of {totalAssets} assets across {facility.buildings.length} building{facility.buildings.length>1?'s':''}.
                The facility achieved a compliance score of <strong>{complianceScore}%</strong> against applicable NBC 2016 and IS standards.
                {findings.length>0?` A total of ${findings.length} finding${findings.length>1?'s were':' was'} raised, including ${critCount} critical and ${highCount} high severity.`:' No findings were raised during this inspection.'}
              </p>
            </div>

            {/* Inspection Statistics */}
            <div>
              <h2 className="text-base font-black text-slate-800 uppercase tracking-wide mb-3 border-b border-slate-200 pb-1">2. Inspection Statistics</h2>
              <table className="w-full text-sm border-collapse">
                <tbody>
                  {[
                    ['Assets Inspected',`${inspectedCount} of ${totalAssets} (${coveragePct}%)`],
                    ['Checklist Items Answered',`${totalAnswered} (YES: ${yesCount} · NO: ${noCount} · N/A: ${naCount})`],
                    ['Total Findings',`${findings.length}`],
                    ['Critical Findings',`${critCount}`],
                    ['High Severity',`${highCount}`],
                    ['Medium Severity',`${medCount}`],
                    ['Low Severity',`${lowCount}`],
                    ['Buildings Covered',`${facility.buildings.length}`],
                    ['Rooms Covered',`${allRooms.length}`],
                  ].map(([k,v])=>(
                    <tr key={k as string} className="border-b border-slate-100">
                      <td className="py-1.5 pr-4 text-slate-500 w-48">{k}</td>
                      <td className="py-1.5 font-medium">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Findings */}
            {findings.length>0&&(
              <div>
                <h2 className="text-base font-black text-slate-800 uppercase tracking-wide mb-3 border-b border-slate-200 pb-1">3. Findings</h2>
                <div className="space-y-2">
                  {findings.map((f,i)=>(
                    <div key={f.id} className={`border rounded-lg p-3 ${f.severity==='CRITICAL'?'border-red-300 bg-red-50':f.severity==='HIGH'?'border-orange-300 bg-orange-50':f.severity==='MEDIUM'?'border-amber-300 bg-amber-50':'border-slate-200 bg-slate-50'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${f.severity==='CRITICAL'?'bg-red-200 text-red-800':f.severity==='HIGH'?'bg-orange-200 text-orange-800':f.severity==='MEDIUM'?'bg-amber-200 text-amber-800':'bg-slate-200 text-slate-700'}`}>{f.severity}</span>
                        <span className="text-xs text-slate-500 font-mono">{f.assetTag}</span>
                        <span className="text-xs text-slate-500">— F{String(i+1).padStart(3,'0')}</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-800">{f.assetType} · {f.room} · {f.floor} · {f.building}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{f.description}</div>
                      {f.recommendation&&<div className="text-[10px] text-green-700 mt-1">Recommendation: {f.recommendation}</div>}
                      <div className="text-[10px] text-slate-400 mt-0.5">Target: {f.targetDays} days · Raised: {f.raisedAt}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            <div>
              <h2 className="text-base font-black text-slate-800 uppercase tracking-wide mb-3 border-b border-slate-200 pb-1">{findings.length>0?'4':'3'}. Recommendations</h2>
              <div className="space-y-2">
                {getAllRecommendations().slice(0,5).map((rec,i)=>(
                  <div key={rec.id} className="border border-slate-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${rec.severity==='CRITICAL'?'bg-red-100 text-red-700':rec.severity==='MAJOR'?'bg-amber-100 text-amber-700':'bg-slate-100 text-slate-600'}`}>{rec.severity}</span>
                      <span className="text-xs font-semibold text-slate-800">{rec.title}</span>
                    </div>
                    <div className="text-xs text-slate-600">{rec.shortText}</div>
                    <div className="text-[10px] text-slate-400 mt-1">Timeline: {rec.estimatedTimeline} · Cost: {rec.estimatedCost} · Authority: {rec.authority}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sign-off */}
            <div className="border-t-2 border-slate-200 pt-4 grid grid-cols-2 gap-8 text-sm">
              <div>
                <div className="text-slate-500 text-xs mb-1">Auditor Sign-off</div>
                <div className="font-semibold">Priya Nair</div>
                <div className="text-slate-400 text-xs">Lead Auditor ISO 45001 · Reg. No. LA-2023-0041</div>
                <div className="mt-8 border-t border-slate-300 pt-1 text-xs text-slate-400">Signature & Date</div>
              </div>
              <div>
                <div className="text-slate-500 text-xs mb-1">Reviewed By</div>
                <div className="font-semibold">Vikram Mehta</div>
                <div className="text-slate-400 text-xs">Senior Audit Manager · EY India</div>
                <div className="mt-8 border-t border-slate-300 pt-1 text-xs text-slate-400">Signature & Date</div>
              </div>
            </div>

            <div className="text-center text-[10px] text-slate-400 border-t border-slate-200 pt-4">
              Generated by FireShield AI™ · Report {auditNo} · {new Date().toLocaleDateString('en-IN')} · For official use only
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const DRAFT_KEY = 'fireshield_audit_draft'

type DraftState = {
  facilityId: string | null
  inspections: Record<string, AssetInspection>
  findings: Finding[]
  savedAt: string
}

export default function AuditExecutePage() {
  const { user } = useAuth()
  const [view,setView]=useState<ViewMode>('select')
  const [facility,setFacility]=useState<Facility|null>(null)
  const [building,setBuilding]=useState<Building|null>(null)
  const [floor,setFloor]=useState<Floor|null>(null)
  const [room,setRoom]=useState<Room|null>(null)
  const [assetObj,setAssetObj]=useState<Asset|null>(null)
  const [inspections,setInspections]=useState<Record<string,AssetInspection>>({})
  const [findings,setFindings]=useState<Finding[]>([])
  const [showFindings,setShowFindings]=useState(false)
  const [draftBanner, setDraftBanner] = useState<{savedAt:string}|null>(null)
  const [syncStatus, setSyncStatus] = useState<'saved'|'saving'|''>('')
  const saveTimer = useRef<ReturnType<typeof setTimeout>|null>(null)

  // Load draft on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) return
      const draft: DraftState = JSON.parse(raw)
      if (draft.facilityId && Object.keys(draft.inspections).length > 0) {
        setDraftBanner({ savedAt: draft.savedAt })
      }
    } catch { /* ignore */ }
  }, [])

  // Auto-save inspections + findings to localStorage (debounced 1.5s)
  useEffect(() => {
    if (Object.keys(inspections).length === 0 && findings.length === 0) return
    setSyncStatus('saving')
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      try {
        const draft: DraftState = {
          facilityId: facility?.id ?? null,
          inspections,
          findings,
          savedAt: new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' }),
        }
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
        setSyncStatus('saved')
        setTimeout(() => setSyncStatus(''), 2000)
      } catch { setSyncStatus('') }
    }, 1500)
    return () => { if (saveTimer.current) clearTimeout(saveTimer.current) }
  }, [inspections, findings, facility])

  const resumeDraft = useCallback(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) return
      const draft: DraftState = JSON.parse(raw)
      const fac = draft.facilityId ? ALL_FACILITIES.find(f => f.id === draft.facilityId) ?? null : null
      if (fac) { setFacility(fac); setView('facility') }
      setInspections(draft.inspections ?? {})
      setFindings(draft.findings ?? [])
      setDraftBanner(null)
    } catch { setDraftBanner(null) }
  }, [])

  const discardDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY)
    setDraftBanner(null)
  }, [])

  const updateInspection=useCallback((id:string,fields:Partial<AssetInspection>)=>{
    setInspections(prev=>({...prev,[id]:{...(prev[id]??BLANK_INSPECTION()),...fields}}))
  },[])

  const getInspection=useCallback((id:string)=>inspections[id]??BLANK_INSPECTION(),[inspections])

  const raiseFinding=useCallback((f:Omit<Finding,'id'>)=>{
    setFindings(prev=>[...prev,{...f,id:`F${Date.now()}`,facility:facility?.name??''}])
  },[facility])

  const crumbs=useMemo(()=>{
    const items:[string,ViewMode][]=[]
    if(view!=='select'){
      if(facility) items.push([facility.name.split(' — ')[0],'facility'])
      if(building) items.push([building.name,'building'])
      if(floor) items.push([floor.name,'floor'])
      if(room) items.push([room.name,'room'])
      if(assetObj) items.push([assetObj.type,'asset'])
    }
    return items
  },[view,facility,building,floor,room,assetObj])

  const totalAssets=facility?.buildings.flatMap(b=>b.floors).flatMap(fl=>fl.rooms).flatMap(r=>r.assets).length??0
  const inspectedCount=Object.values(inspections).filter(i=>i.inspectedAt).length
  const overallPct=totalAssets?Math.round((inspectedCount/totalAssets)*100):0

  function navTo(v:ViewMode) {
    setView(v)
    if(v==='facility'){setBuilding(null);setFloor(null);setRoom(null);setAssetObj(null)}
    else if(v==='building'){setFloor(null);setRoom(null);setAssetObj(null)}
    else if(v==='floor'){setRoom(null);setAssetObj(null)}
    else if(v==='room'){setAssetObj(null)}
  }

  return (
    <DashboardLayout>
      {/* Draft resume banner */}
      {draftBanner && (
        <div className="flex items-center gap-3 mb-4 p-3 bg-blue-50 border border-blue-200 rounded-xl text-sm">
          <span className="text-blue-500 text-lg">💾</span>
          <div className="flex-1">
            <span className="font-semibold text-blue-700">Unsaved draft found</span>
            <span className="text-blue-500 ml-2">Last saved at {draftBanner.savedAt}</span>
          </div>
          <button onClick={resumeDraft} className="btn btn-primary text-xs px-3 py-1.5">Resume</button>
          <button onClick={discardDraft} className="text-xs text-blue-400 hover:text-blue-600 underline">Discard</button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-4 gap-4">
        <div>
          <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-1">Audit Execution · Field Inspection Engine</div>
          <h1 className="text-xl font-bold text-[var(--text)] truncate max-w-lg">
            {view==='select'?'Select Facility to Audit':view==='facility'?facility?.name:view==='building'?building?.name:view==='floor'?floor?.name:view==='room'?room?.name:assetObj?.type}
          </h1>
        </div>
        <div className="flex gap-2 items-center shrink-0">
          {view!=='select'&&totalAssets>0&&(
            <div className="hidden sm:flex card px-3 py-1.5 items-center gap-2">
              <div className="w-24 h-1.5 bg-slate-200 rounded-full"><div className="h-full bg-amber-400 rounded-full" style={{width:`${overallPct}%`}}/></div>
              <span className="text-xs font-bold text-slate-600">{inspectedCount}/{totalAssets}</span>
            </div>
          )}
          {syncStatus === 'saving' && <span className="text-xs text-slate-400 hidden sm:block">Saving…</span>}
          {syncStatus === 'saved' && <span className="text-xs text-green-500 hidden sm:block">✓ Draft saved</span>}
          <button onClick={()=>setShowFindings(true)} className={`btn text-sm ${findings.length>0?'btn-primary':'btn-secondary'}`}>
            {findings.length>0&&<span className="w-4 h-4 bg-red-500 text-white text-[9px] rounded-full inline-flex items-center justify-center mr-1.5">{findings.length}</span>}
            Findings
          </button>
          {view!=='select'&&view!=='summary'&&inspectedCount>0&&(
            <button onClick={()=>{ setView('summary'); localStorage.removeItem(DRAFT_KEY) }} className="btn text-sm" style={{background:'#22c55e',color:'white'}}>
              Complete Audit
            </button>
          )}
          {view!=='select'&&<button onClick={()=>{setView('select');setFacility(null);setBuilding(null);setFloor(null);setRoom(null);setAssetObj(null)}} className="btn btn-secondary text-sm">Change Facility</button>}
        </div>
      </div>

      {/* Breadcrumb */}
      {crumbs.length>0&&(
        <div className="flex items-center gap-1 flex-wrap mb-4 text-xs">
          <button onClick={()=>{setView('select');setFacility(null);setBuilding(null);setFloor(null);setRoom(null);setAssetObj(null)}} className="text-slate-400 hover:text-amber-600 transition-colors">All Facilities</button>
          {crumbs.map(([label,v],i)=>(
            <span key={i} className="flex items-center gap-1">
              <span className="text-slate-300">›</span>
              <button onClick={()=>navTo(v)} className={`${i===crumbs.length-1?'text-[var(--text)] font-medium':'text-slate-400 hover:text-amber-600 transition-colors'} max-w-[180px] truncate`}>{label}</button>
            </span>
          ))}
        </div>
      )}

      {/* Content */}
      <div className={view==='asset'?'grid grid-cols-1 xl:grid-cols-3 gap-6':''}>
        <div className={view==='asset'?'xl:col-span-2':''}>
          {view==='select'&&<SelectFacilityView onSelect={f=>{setFacility(f);setView('facility')}}/>}
          {view==='facility'&&facility&&<FacilityView facility={facility} onSelectBuilding={b=>{setBuilding(b);setView('building')}}/>}
          {view==='building'&&building&&<BuildingView building={building} inspections={inspections} onSelectFloor={fl=>{setFloor(fl);setView('floor')}}/>}
          {view==='floor'&&floor&&<FloorView floor={floor} inspections={inspections} onSelectRoom={r=>{setRoom(r);setView('room')}}/>}
          {view==='room'&&room&&<RoomView room={room} inspections={inspections} onSelectAsset={a=>{setAssetObj(a);setView('asset')}}/>}
          {view==='asset'&&assetObj&&room&&floor&&building&&(
            <AssetView asset={assetObj} room={room} floor={floor} building={building}
              inspection={getInspection(assetObj.id)}
              onUpdate={fields=>updateInspection(assetObj.id,fields)}
              onRaiseFinding={raiseFinding}/>
          )}
          {view==='summary'&&facility&&(
            <AuditSummaryView
              facility={facility}
              inspections={inspections}
              findings={findings}
              inspectedCount={inspectedCount}
              totalAssets={totalAssets}
              onBack={()=>setView('facility')}
              onReset={()=>{setView('select');setFacility(null);setBuilding(null);setFloor(null);setRoom(null);setAssetObj(null);setInspections({});setFindings([])}}
            />
          )}
        </div>

        {/* AI + session sidebar */}
        {(view==='room'||view==='asset')&&(
          <div className="xl:col-span-1 space-y-4">
            <AIInsight room={view==='room'?room!:undefined} asset={view==='asset'?assetObj!:undefined}/>
            {view==='asset'&&(
              <div className="card">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Audit Session</div>
                <div className="space-y-2 text-xs">
                  {[['Facility',facility?.name.split(' — ')[0]??''],['Auditor',user?.name??'Auditor'],['Inspected',`${inspectedCount} assets`],['Findings',`${findings.length} raised`]].map(([l,v])=>(
                    <div key={l} className="flex justify-between"><span className="text-slate-400">{l}</span><span className="font-medium text-slate-700">{v}</span></div>
                  ))}
                </div>
              </div>
            )}
            {findings.length>0&&(
              <div className="card">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Findings Summary</div>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {(['CRITICAL','HIGH','MEDIUM','LOW'] as const).map(sev=>{
                    const cnt=findings.filter(f=>f.severity===sev).length
                    return cnt>0?<span key={sev} className={`text-xs px-2 py-0.5 rounded font-bold border ${SEV_STYLE[sev]}`}>{cnt} {sev}</span>:null
                  })}
                </div>
                <button onClick={()=>setShowFindings(true)} className="text-xs text-amber-600 hover:underline">View all findings →</button>
              </div>
            )}
          </div>
        )}
      </div>

      {showFindings&&<FindingsPanel findings={findings} onClose={()=>setShowFindings(false)}/>}
    </DashboardLayout>
  )
}
