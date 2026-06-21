'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { organizations } from '@/lib/data/mockData'
import { useState } from 'react'
import { Search, Plus, Download, X, ChevronRight, ChevronLeft, Check, Building2, FileText, Flame, Upload } from 'lucide-react'

export default function OrgsPage() {
  const [search, setSearch] = useState('')
  const [risk, setRisk] = useState('ALL')
  const [view, setView] = useState<'table'|'cards'>('cards')
  const [addModal, setAddModal] = useState(false)

  const filtered = organizations.filter(o=>
    (risk==='ALL'||o.risk===risk) &&
    o.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Organisations</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">{organizations.length} registered organisations · Platform-wide</p>
        </div>
        <div className="flex gap-2">
          <button onClick={()=>setView(v=>v==='table'?'cards':'table')} className="btn btn-outline text-sm">{view==='table'?'⊞ Cards':'☰ Table'}</button>
          <button className="btn btn-outline text-sm flex items-center gap-1"><Download size={14}/> Export</button>
          <button onClick={()=>setAddModal(true)} className="btn btn-primary text-sm flex items-center gap-1"><Plus size={14}/> Register Org</button>
        </div>
      </div>

      <div className="flex gap-2 mb-4 items-center flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search orgs…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-48"/>
        </div>
        <select value={risk} onChange={e=>setRisk(e.target.value)} className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Risk</option><option>LOW</option><option>MEDIUM</option><option>HIGH</option>
        </select>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} orgs</span>
      </div>

      {view==='cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(o=>(
            <div key={o.id} className="card hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0 mr-3">
                  <div className="font-semibold text-[var(--text)]">{o.name}</div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">{o.industry}</div>
                  <div className="font-mono text-xs text-[var(--text-muted)] mt-1">{o.gst}</div>
                </div>
                <ScoreRing score={o.compliance} size={56} strokeWidth={6} label="Comp"/>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border)]">
                <div className="text-sm"><span className="text-[var(--text-muted)]">Facilities: </span><span className="font-semibold">{o.facilities}</span></div>
                <div className="flex gap-1.5">
                  <Badge label={o.risk} size="sm"/>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="btn btn-ghost text-xs flex-1 py-1.5">View</button>
                <button className="btn btn-outline text-xs flex-1 py-1.5">Audit</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <table className="data-table">
            <thead><tr><th>Organisation</th><th>Industry</th><th>GST</th><th>Facilities</th><th>Compliance</th><th>Risk</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(o=>(
                <tr key={o.id}>
                  <td><div className="font-medium text-[var(--text)]">{o.name}</div><div className="text-xs text-[var(--text-muted)]">{o.id}</div></td>
                  <td className="text-sm">{o.industry}</td>
                  <td className="font-mono text-xs">{o.gst}</td>
                  <td className="text-center font-medium">{o.facilities}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full"><div className="h-1.5 rounded-full" style={{width:`${o.compliance}%`,background:o.compliance>=85?'#22c55e':o.compliance>=70?'#f59e0b':'#ef4444'}}/></div>
                      <span className="text-sm font-medium">{o.compliance}%</span>
                    </div>
                  </td>
                  <td><Badge label={o.risk} size="sm"/></td>
                  <td><div className="flex gap-1"><button className="btn btn-ghost text-xs px-2 py-1">View</button><button className="btn btn-outline text-xs px-2 py-1">Audit</button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {addModal && <RegisterOrgModal onClose={()=>setAddModal(false)} />}
    </DashboardLayout>
  )
}

// ─── Multi-step Register Organisation Modal ───────────────────────────────────

const STEPS = ['Organisation','Building Classification','Building Details','Fire Safety','Documents','Review']

const STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal']
const INDUSTRIES = ['Retail & Commercial','Healthcare & Hospitals','Information Technology','Real Estate & Construction','Manufacturing & EPC','Ports & Logistics','Defence & Government','Education','Hospitality & Hotels','BFSI & Finance','Energy & Utilities','Pharma & Life Sciences','Airports & Transport','Food & Beverage','Media & Entertainment']
const BUILDING_TYPES = ['Shopping Mall','Hospital','IT Campus / Tech Park','Mixed Use Development','Manufacturing Plant','Warehouse / Logistics','Residential Tower','Hotel / Hospitality','Educational Building','Government Building','Airport / Transport Hub','Defence / Critical Infrastructure','Data Centre','Power Plant','SEZ / Industrial Estate']
const NBC_GROUPS = ['Group A — Residential','Group B — Educational','Group C — Institutional (Hospital)','Group D — Assembly (Mall/Cinema)','Group E — Business (IT/Office)','Group F — Mercantile (Retail)','Group G — Industrial (Factory)','Group H — Storage (Warehouse)','Group I — Hazardous (Chemical/Fuel)']
const FIRE_SYSTEMS = ['Fire Extinguishers (ABC Type)','Hydrant System (Yard + Internal)','Wet Riser System','Sprinkler System (Wet Pipe)','Sprinkler System (Dry Pipe)','Fire Pumps (Electric)','Diesel Pump (Standby)','Jockey Pump (Pressure Maintenance)','Smoke Detection System (Addressable)','Conventional Fire Alarm Panel','Addressable Fire Alarm System','Manual Call Points','Emergency Lighting System','Exit Signage (Illuminated)','Public Address System','Fire Command Centre (FCC)','Refuge Area','Staircase Pressurisation System','Lift Lobby Pressurisation','Smoke Exhaust / Ventilation System','Gas Suppression System (Server Room)','Kitchen Suppression System','Foam System (Fuel Storage)']
const DOCS_LIST = [
  {name:'Approved Building Plan',fmt:'PDF/CAD',req:true},
  {name:'Fire Floor Plan',fmt:'PDF/CAD',req:true},
  {name:'Architectural Drawings',fmt:'PDF/CAD/DWG',req:true},
  {name:'Fire NOC',fmt:'PDF',req:true},
  {name:'Occupancy Certificate',fmt:'PDF',req:true},
  {name:'Electrical Safety Certificate',fmt:'PDF',req:true},
  {name:'Emergency Response Plan (ERP)',fmt:'PDF/Word',req:true},
  {name:'Evacuation Plan',fmt:'PDF',req:false},
  {name:'CAD Files (.dwg)',fmt:'DWG',req:false},
  {name:'BIM Files (.ifc / .rvt)',fmt:'IFC/RVT',req:false},
]

function Field({label,placeholder,value,onChange,required,type='text',children}:{label:string,placeholder?:string,value?:string,onChange?:(v:string)=>void,required?:boolean,type?:string,children?:React.ReactNode}) {
  return (
    <div>
      <label className="text-xs font-semibold text-slate-600 block mb-1">{label}{required&&<span className="text-red-500 ml-0.5">*</span>}</label>
      {children ?? <input type={type} placeholder={placeholder} value={value??''} onChange={e=>onChange?.(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition"/>}
    </div>
  )
}

function Select({label,value,onChange,options,required}:{label:string,value:string,onChange:(v:string)=>void,options:string[],required?:boolean}) {
  return (
    <Field label={label} required={required}>
      <select value={value} onChange={e=>onChange(e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 bg-white">
        <option value="">Select {label}</option>
        {options.map(o=><option key={o}>{o}</option>)}
      </select>
    </Field>
  )
}

function RegisterOrgModal({onClose}:{onClose:()=>void}) {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState<Record<string,string>>({})
  const [systems, setSystems] = useState<string[]>([])
  const [docs, setDocs] = useState<Record<string,string>>({})

  const f = (k:string) => form[k] ?? ''
  const set = (k:string,v:string) => setForm(p=>({...p,[k]:v}))

  if(submitted) return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><Check size={28} className="text-green-600"/></div>
        <h3 className="font-bold text-lg mb-2">Organisation Registered!</h3>
        <p className="text-slate-500 text-sm mb-2">{f('orgName') || 'The organisation'} has been registered successfully on FireShield AI.</p>
        <p className="text-xs text-slate-400 mb-6">Organisation ID <strong>O{Math.floor(Math.random()*9000+1000)}</strong> assigned. Org Admin credentials will be sent via email.</p>
        <button onClick={onClose} className="btn btn-primary w-full">Close</button>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-slate-900 rounded-t-2xl px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center"><Building2 size={16} className="text-slate-900"/></div>
            <div>
              <div className="text-white font-bold text-sm">Register Organisation</div>
              <div className="text-slate-400 text-xs">Step {step+1} of {STEPS.length} — {STEPS[step]}</div>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={18}/></button>
        </div>

        {/* Step indicator */}
        <div className="flex border-b border-slate-100 shrink-0 overflow-x-auto">
          {STEPS.map((s,i)=>(
            <button key={s} onClick={()=>i<step&&setStep(i)}
              className={`flex items-center gap-1.5 px-4 py-3 text-xs font-medium border-b-2 shrink-0 transition-colors ${i===step?'border-amber-400 text-slate-800':i<step?'border-green-400 text-green-600 cursor-pointer':'border-transparent text-slate-400'}`}>
              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${i<step?'bg-green-400 text-white':i===step?'bg-amber-400 text-slate-900':'bg-slate-200 text-slate-500'}`}>
                {i<step?'✓':i+1}
              </span>
              {s}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">

          {/* STEP 0 — Organisation Details */}
          {step===0 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><Field label="Organisation Name" placeholder="e.g. Phoenix Group Pvt. Ltd." value={f('orgName')} onChange={v=>set('orgName',v)} required/></div>
                <Select label="Organisation Type" value={f('orgType')} onChange={v=>set('orgType',v)} options={['Private Limited Company','Public Limited Company','LLP','Partnership Firm','Proprietorship','Government Body','PSU / Public Sector','Trust / NGO','Society']} required/>
                <Select label="Industry Sector" value={f('industry')} onChange={v=>set('industry',v)} options={INDUSTRIES} required/>
                <Field label="Business Category" placeholder="e.g. Regional Shopping Centre Operator" value={f('bizCategory')} onChange={v=>set('bizCategory',v)}/>
                <Field label="GST Number" placeholder="e.g. 29AABCP1234M1Z5" value={f('gst')} onChange={v=>set('gst',v)} required/>
                <Field label="PAN Number" placeholder="e.g. AABCP1234M" value={f('pan')} onChange={v=>set('pan',v)} required/>
                <Field label="CIN Number" placeholder="e.g. U74999MH2005PLC153992" value={f('cin')} onChange={v=>set('cin',v)}/>
                <Field label="Corporate Email" placeholder="compliance@company.com" value={f('email')} onChange={v=>set('email',v)} type="email" required/>
                <Field label="Website" placeholder="https://www.company.com" value={f('website')} onChange={v=>set('website',v)}/>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Registered Address</div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2"><Field label="Street Address" placeholder="Building / Street / Area" value={f('regAddr')} onChange={v=>set('regAddr',v)} required/></div>
                  <Select label="State" value={f('regState')} onChange={v=>set('regState',v)} options={STATES} required/>
                  <Field label="District" placeholder="e.g. Bengaluru Urban" value={f('regDistrict')} onChange={v=>set('regDistrict',v)} required/>
                  <Field label="City" placeholder="e.g. Bengaluru" value={f('regCity')} onChange={v=>set('regCity',v)} required/>
                  <Field label="Pin Code" placeholder="e.g. 560001" value={f('regPin')} onChange={v=>set('regPin',v)} required/>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Key Contacts</div>
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Emergency Contact Number" placeholder="+91 98xxxxxxxx" value={f('emergencyPhone')} onChange={v=>set('emergencyPhone',v)} required/>
                  <Field label="Emergency Coordinator Name" placeholder="Full name" value={f('emergencyCoord')} onChange={v=>set('emergencyCoord',v)} required/>
                  <Field label="Authorised Representative" placeholder="Full name & designation" value={f('authRep')} onChange={v=>set('authRep',v)} required/>
                  <Field label="Nodal Officer for Fire Safety" placeholder="Full name" value={f('nodalOfficer')} onChange={v=>set('nodalOfficer',v)}/>
                  <Field label="Facility Head" placeholder="Full name" value={f('facilityHead')} onChange={v=>set('facilityHead',v)}/>
                  <Field label="Head — Designation" placeholder="e.g. Chief Safety Officer" value={f('facilityHeadDesig')} onChange={v=>set('facilityHeadDesig',v)}/>
                </div>
              </div>
            </div>
          )}

          {/* STEP 1 — Building Classification */}
          {step===1 && (
            <div className="space-y-5">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
                <strong>NBC 2016 Classification:</strong> Building classification determines applicable fire safety standards, required systems, and inspection frequency per NBC 2016 Part 4. Select accurately.
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Building Name" placeholder="e.g. Phoenix Marketcity" value={f('buildingName')} onChange={v=>set('buildingName',v)} required/>
                <Field label="Facility Name" placeholder="e.g. Phoenix Marketcity Bengaluru" value={f('facilityName')} onChange={v=>set('facilityName',v)} required/>
                <Select label="Building Type" value={f('buildingType')} onChange={v=>set('buildingType',v)} options={BUILDING_TYPES} required/>
                <Select label="NBC Occupancy Group" value={f('nbcGroup')} onChange={v=>set('nbcGroup',v)} options={NBC_GROUPS} required/>
                <Select label="Primary Building Use" value={f('primaryUse')} onChange={v=>set('primaryUse',v)} options={['Retail / Shopping','Healthcare / Medical','Corporate Office','IT / Technology','Manufacturing / Production','Storage / Warehousing','Hospitality / Hotel','Education / Training','Government / Administrative','Residential / Housing','Mixed Use','Hazardous / Industrial','Critical Infrastructure']} required/>
                <Select label="Occupancy Type" value={f('occupancyType')} onChange={v=>set('occupancyType',v)} options={['Single Occupancy','Multiple Occupancy','Mixed Occupancy','Assembly Occupancy']} required/>
                <Select label="Building Sub-Category" value={f('buildingSubCat')} onChange={v=>set('buildingSubCat',v)} options={['Regional Shopping Centre','Community Mall','High Street Retail','Multi-Specialty Hospital','General Hospital','Nursing Home','IT SEZ','IT Park (Non-SEZ)','BPO / Call Centre','Class A Office','Industrial Shed','Heavy Manufacturing','Pharma Manufacturing','Cold Storage','Data Centre','Luxury Hotel (5-Star)','Budget Hotel','Service Apartment','Engineering College','School','Residential Township','Mixed Use (Retail + Office)','Mixed Use (Retail + Residential)','Airport Terminal','Metro Station','Bus Terminal','Defence Establishment','Critical Utility (Power/Water)']}/>
                <Select label="Ownership Type" value={f('ownershipType')} onChange={v=>set('ownershipType',v)} options={['Private Ownership','Government Ownership','PSU / Semi-Government','Joint Venture','Leased / Tenanted','Under Development / Under Construction']}/>
              </div>

              {/* Compliance Engine preview */}
              {f('nbcGroup') && f('buildingType') && (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <div className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Flame size={12} className="text-amber-500"/> Applicable Standards (Auto-detected)
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {['NBC 2016 Part 4 — Fire and Life Safety','IS 15105:2002 — Sprinkler Systems','IS 2189:2008 — Fire Detection & Alarm','IS 3844:1989 — Hydrant Systems','IS 2190:2010 — Portable Extinguishers','PESO — Petroleum & Gas Safety'].map(s=>(
                      <div key={s} className="flex items-center gap-1.5 text-xs text-slate-600"><span className="text-green-500">✓</span>{s}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2 — Building Details */}
          {step===2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Building Code / Registration No." placeholder="e.g. BBMP/BLD/2018/04521" value={f('buildingCode')} onChange={v=>set('buildingCode',v)}/>
                <Field label="Construction Year" placeholder="e.g. 2008" value={f('constructionYear')} onChange={v=>set('constructionYear',v)} type="number"/>
                <Field label="Last Renovation Year" placeholder="e.g. 2022" value={f('renovationYear')} onChange={v=>set('renovationYear',v)} type="number"/>
                <Field label="Built-Up Area (sq ft)" placeholder="e.g. 750000" value={f('builtupArea')} onChange={v=>set('builtupArea',v)}/>
                <Field label="Plot Area (sq ft)" placeholder="e.g. 120000" value={f('plotArea')} onChange={v=>set('plotArea',v)}/>
                <Field label="Building Height (metres)" placeholder="e.g. 24" value={f('buildingHeight')} onChange={v=>set('buildingHeight',v)}/>
                <Field label="Number of Buildings on Campus" placeholder="e.g. 3" value={f('numBuildings')} onChange={v=>set('numBuildings',v)} type="number"/>
                <Field label="Number of Floors (above ground)" placeholder="e.g. 4" value={f('numFloors')} onChange={v=>set('numFloors',v)} type="number"/>
                <Field label="Number of Basements" placeholder="e.g. 3" value={f('numBasements')} onChange={v=>set('numBasements',v)} type="number"/>
                <Field label="Licensed Occupancy Capacity" placeholder="e.g. 35000" value={f('occupancyCapacity')} onChange={v=>set('occupancyCapacity',v)}/>
                <Field label="Average Daily Footfall" placeholder="e.g. 20000" value={f('dailyFootfall')} onChange={v=>set('dailyFootfall',v)}/>
                <div className="col-span-2"><Field label="Critical Areas" placeholder="e.g. Transformer Room, Generator Room, Server Room, Kitchen" value={f('criticalAreas')} onChange={v=>set('criticalAreas',v)}/></div>
                <div className="col-span-2"><Field label="High Risk Areas" placeholder="e.g. LPG Storage, Paint Shop, Chemical Storage, Fuel Tanks" value={f('highRiskAreas')} onChange={v=>set('highRiskAreas',v)}/></div>
                <div className="col-span-2"><Field label="Special Hazard Areas" placeholder="e.g. Battery Room, Switchgear Room, Gas Cylinder Bank" value={f('specialHazardAreas')} onChange={v=>set('specialHazardAreas',v)}/></div>
              </div>
            </div>
          )}

          {/* STEP 3 — Fire Safety Details */}
          {step===3 && (
            <div className="space-y-5">
              {/* NOC Details */}
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Fire NOC Details</div>
                <div className="grid grid-cols-2 gap-4">
                  <Select label="Fire NOC Status" value={f('nocStatus')} onChange={v=>set('nocStatus',v)} options={['Valid','Expiring (within 90 days)','Expired','Application Pending','Not Applied','Not Required']} required/>
                  <Field label="NOC Number" placeholder="e.g. KFB/NOC/2024/BGK/04521" value={f('nocNumber')} onChange={v=>set('nocNumber',v)}/>
                  <Field label="NOC Issue Date" value={f('nocIssue')} onChange={v=>set('nocIssue',v)} type="date"/>
                  <Field label="NOC Expiry Date" value={f('nocExpiry')} onChange={v=>set('nocExpiry',v)} type="date"/>
                  <div className="col-span-2"><Field label="Issuing Authority" placeholder="e.g. Karnataka Fire & Emergency Services, Bengaluru Urban" value={f('nocAuthority')} onChange={v=>set('nocAuthority',v)}/></div>
                </div>
              </div>

              {/* Fire Systems */}
              <div className="border-t border-slate-100 pt-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Fire Safety Systems Installed</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {FIRE_SYSTEMS.map(s=>(
                    <label key={s} className={`flex items-center gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${systems.includes(s)?'bg-amber-50 border-amber-300':'border-slate-200 hover:bg-slate-50'}`}>
                      <input type="checkbox" checked={systems.includes(s)} onChange={e=>{setSystems(p=>e.target.checked?[...p,s]:p.filter(x=>x!==s))}} className="w-3.5 h-3.5 accent-amber-500"/>
                      <span className="text-xs text-slate-700">{s}</span>
                    </label>
                  ))}
                </div>
                {systems.length > 0 && (
                  <div className="mt-3 bg-green-50 border border-green-200 rounded-lg p-2.5 text-xs text-green-800">
                    ✓ {systems.length} fire safety system{systems.length>1?'s':''} selected
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4 — Documents */}
          {step===4 && (
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-800">
                <strong>Document Vault:</strong> Upload all required documents. Documents are encrypted and stored securely. Expiry dates are tracked automatically.
              </div>
              {DOCS_LIST.map(doc=>(
                <div key={doc.name} className={`flex items-center gap-3 p-3 rounded-xl border ${docs[doc.name]?'bg-green-50 border-green-200':'border-slate-200'}`}>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${docs[doc.name]?'bg-green-100':'bg-slate-100'}`}>
                    <FileText size={16} className={docs[doc.name]?'text-green-600':'text-slate-400'}/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-800">{doc.name} {doc.req&&<span className="text-red-500 text-xs">*</span>}</div>
                    <div className="text-xs text-slate-400">Format: {doc.fmt}</div>
                  </div>
                  {docs[doc.name] ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-green-600 font-medium">{docs[doc.name]}</span>
                      <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Uploaded</span>
                    </div>
                  ) : (
                    <label className="btn btn-outline text-xs py-1 px-3 cursor-pointer">
                      <Upload size={12} className="inline mr-1"/>Upload
                      <input type="file" className="hidden" onChange={e=>{ if(e.target.files?.[0]) setDocs(p=>({...p,[doc.name]:e.target.files![0].name})) }}/>
                    </label>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* STEP 5 — Review */}
          {step===5 && (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800">
                Please review all details before submitting. You will receive an email confirmation with the Organisation ID.
              </div>
              {[
                {label:'Organisation Name', val:f('orgName')},
                {label:'Organisation Type', val:f('orgType')},
                {label:'Industry', val:f('industry')},
                {label:'GST Number', val:f('gst')},
                {label:'PAN Number', val:f('pan')},
                {label:'State', val:f('regState')},
                {label:'City', val:f('regCity')},
                {label:'Emergency Contact', val:f('emergencyPhone')},
                {label:'Building Name', val:f('buildingName')},
                {label:'Building Type', val:f('buildingType')},
                {label:'NBC Occupancy Group', val:f('nbcGroup')},
                {label:'Building Height', val:f('buildingHeight')?f('buildingHeight')+' m':'—'},
                {label:'Floors / Basements', val:(f('numFloors')||'—')+' F + '+(f('numBasements')||'—')+' B'},
                {label:'Built-Up Area', val:f('builtupArea')?f('builtupArea')+' sq ft':'—'},
                {label:'NOC Status', val:f('nocStatus')},
                {label:'Fire Systems', val:systems.length?systems.slice(0,3).join(', ')+(systems.length>3?` +${systems.length-3} more`:''):'None selected'},
                {label:'Documents Uploaded', val:`${Object.keys(docs).length} of ${DOCS_LIST.length}`},
              ].map(r=>(
                <div key={r.label} className="flex justify-between py-2 border-b border-slate-100 last:border-0">
                  <span className="text-xs text-slate-500">{r.label}</span>
                  <span className="text-xs font-medium text-slate-800 text-right max-w-[60%]">{r.val||'—'}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div className="border-t border-slate-100 px-6 py-4 flex justify-between items-center shrink-0">
          <button onClick={()=>step>0?setStep(s=>s-1):onClose()} className="btn btn-outline text-sm flex items-center gap-1.5">
            <ChevronLeft size={14}/>{step===0?'Cancel':'Back'}
          </button>
          <div className="flex items-center gap-1.5">
            {STEPS.map((_,i)=><div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${i===step?'bg-amber-400':i<step?'bg-green-400':'bg-slate-200'}`}/>)}
          </div>
          {step < STEPS.length-1 ? (
            <button onClick={()=>setStep(s=>s+1)} className="btn btn-primary text-sm flex items-center gap-1.5">
              Next<ChevronRight size={14}/>
            </button>
          ) : (
            <button onClick={()=>setSubmitted(true)} className="btn btn-primary text-sm flex items-center gap-1.5">
              <Check size={14}/>Register Organisation
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
