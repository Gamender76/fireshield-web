'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { useState } from 'react'
import { Plus, Search, Mail, Phone, X, CheckCircle2 } from 'lucide-react'

const FACILITIES = [
  { id:'F001', name:'Phoenix Marketcity Bengaluru', buildings:['Main Mall','Food Court Tower','Multiplex Block'] },
  { id:'F011', name:'Mall of Asia Bengaluru',       buildings:['East Wing','West Wing','Parking Tower'] },
  { id:'F012', name:'Phoenix Marketcity Pune',      buildings:['Main Block','Anchor Store','Entertainment Zone'] },
  { id:'F013', name:'Palladium Mumbai',             buildings:['High Street','Luxury Wing','Office Block'] },
  { id:'F014', name:'Citadel Indore',               buildings:['Retail Block','Cinema Tower','Food Hall'] },
]

const QUALIFICATIONS = ['Fire Safety Officer','Lead Auditor ISO 45001','NBC Compliance Auditor','NEBOSH IGC','Fire Safety Auditor','NFPA Certified Inspector','Diploma in Fire Engineering']

type TeamMember = {
  id: string; name: string; role: string; facility: string; email: string;
  phone: string; status: string; cert: string; certExpiry: string; joined: string;
  employeeId?: string; mobile?: string; experience?: string; facilities?: string[];
}

const INITIAL_TEAM: TeamMember[] = [
  { id:'T01', name:'Arjun Sharma',   role:'manager', facility:'Phoenix Marketcity Bengaluru', email:'arjun.sharma@phoenix.com',   phone:'+91 98450 11234', status:'ACTIVE',   cert:'Fire Safety Officer',   certExpiry:'Mar 2027', joined:'Jan 2022' },
  { id:'T02', name:'Kavitha Nair',   role:'manager', facility:'Mall of Asia Bengaluru',       email:'kavitha.nair@phoenix.com',   phone:'+91 98450 22345', status:'ACTIVE',   cert:'Fire Safety Officer',   certExpiry:'Jun 2027', joined:'Mar 2022' },
  { id:'T03', name:'Meera Pillai',   role:'manager', facility:'Phoenix Marketcity Pune',      email:'meera.pillai@phoenix.com',   phone:'+91 98450 33456', status:'ACTIVE',   cert:'Fire Safety Officer',   certExpiry:'Jan 2027', joined:'Jun 2021' },
  { id:'T04', name:'Sanjay Reddy',   role:'manager', facility:'Palladium Mumbai',             email:'sanjay.reddy@phoenix.com',   phone:'+91 98450 44567', status:'ACTIVE',   cert:'NEBOSH IGC',            certExpiry:'Dec 2026', joined:'Sep 2022' },
  { id:'T05', name:'Rohit Verma',    role:'manager', facility:'Citadel Indore',               email:'rohit.verma@phoenix.com',    phone:'+91 98450 55678', status:'ACTIVE',   cert:'Fire Safety Officer',   certExpiry:'Sep 2026', joined:'Nov 2021' },
  { id:'T06', name:'Priya Nair',     role:'auditor', facility:'All Phoenix Facilities',       email:'priya.nair@auditcorp.in',    phone:'+91 97240 11122', status:'ACTIVE',   cert:'Lead Auditor ISO 45001',certExpiry:'Aug 2027', joined:'Jan 2023' },
  { id:'T07', name:'Mohammed Irfan', role:'auditor', facility:'Phoenix Marketcity Bengaluru', email:'irfan.m@auditcorp.in',       phone:'+91 97240 22233', status:'ACTIVE',   cert:'NBC Compliance Auditor',certExpiry:'Apr 2027', joined:'Apr 2023' },
  { id:'T08', name:'Deepa Rajan',    role:'auditor', facility:'Phoenix Marketcity Pune',      email:'deepa.rajan@auditcorp.in',   phone:'+91 97240 33344', status:'ACTIVE',   cert:'Fire Safety Auditor',   certExpiry:'Nov 2026', joined:'Jul 2023' },
  { id:'T09', name:'Amol Patil',     role:'auditor', facility:'Palladium Mumbai',             email:'amol.patil@auditcorp.in',    phone:'+91 97240 44455', status:'ON_LEAVE', cert:'Fire Safety Auditor',   certExpiry:'Feb 2027', joined:'Oct 2023' },
  { id:'T10', name:'Sumit Gupta',    role:'auditor', facility:'Citadel Indore',               email:'sumit.gupta@auditcorp.in',   phone:'+91 97240 55566', status:'ACTIVE',   cert:'NBC Compliance Auditor',certExpiry:'Jul 2027', joined:'Jan 2024' },
]

const ROLE_STYLE: Record<string,string> = { manager:'bg-blue-100 text-blue-700', auditor:'bg-indigo-100 text-indigo-700' }
const ROLE_LABEL: Record<string,string> = { manager:'Safety Manager', auditor:'Auditor' }

const BLANK_FORM = {
  firstName:'', lastName:'', employeeId:'', email:'', mobile:'',
  role:'manager', qualification:'Fire Safety Officer', experience:'',
  facilities:[] as string[], buildings:[] as string[], floors:[] as string[],
}

function CreateUserModal({ onClose, onAdd }: { onClose:()=>void; onAdd:(m:TeamMember)=>void }) {
  const [form, setForm] = useState(BLANK_FORM)
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  const [errors, setErrors] = useState<Record<string,string>>({})

  const set = (k: string, v: string | string[]) => setForm(f => ({ ...f, [k]: v }))

  const toggleFacility = (id: string) => {
    const next = form.facilities.includes(id)
      ? form.facilities.filter(x => x !== id)
      : [...form.facilities, id]
    set('facilities', next)
    set('buildings', [])
    set('floors', [])
  }

  const toggleBuilding = (b: string) => {
    const next = form.buildings.includes(b)
      ? form.buildings.filter(x => x !== b)
      : [...form.buildings, b]
    set('buildings', next)
  }

  const availableBuildings = FACILITIES
    .filter(f => form.facilities.includes(f.id))
    .flatMap(f => f.buildings)

  const validate1 = () => {
    const e: Record<string,string> = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!form.employeeId.trim()) e.employeeId = 'Required'
    if (!form.email.trim() || !form.email.includes('@')) e.email = 'Valid email required'
    if (!form.mobile.trim()) e.mobile = 'Required'
    if (!form.experience.trim()) e.experience = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validate2 = () => {
    const e: Record<string,string> = {}
    if (form.facilities.length === 0) e.facilities = 'Select at least one facility'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (step === 1 && validate1()) setStep(2)
    else if (step === 2 && validate2()) setStep(3)
  }

  const handleSubmit = () => {
    const facNames = FACILITIES.filter(f => form.facilities.includes(f.id)).map(f => f.name)
    const newMember: TeamMember = {
      id: `T${Date.now()}`,
      name: `${form.firstName} ${form.lastName}`,
      role: form.role,
      facility: facNames.length > 1 ? `${facNames.length} Facilities` : facNames[0] ?? '',
      email: form.email,
      phone: form.mobile,
      status: 'ACTIVE',
      cert: form.qualification,
      certExpiry: 'TBD',
      joined: new Date().toLocaleDateString('en-IN', { month:'short', year:'numeric' }),
      employeeId: form.employeeId,
      mobile: form.mobile,
      experience: form.experience,
      facilities: facNames,
    }
    onAdd(newMember)
    setDone(true)
  }

  if (done) return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center">
        <CheckCircle2 size={48} className="text-green-500 mx-auto mb-3" />
        <h3 className="font-bold text-lg text-slate-800 mb-1">User Created!</h3>
        <p className="text-sm text-slate-500 mb-2"><strong>{form.firstName} {form.lastName}</strong> has been added as {ROLE_LABEL[form.role]}.</p>
        <p className="text-xs text-slate-400 mb-5">An invitation email would be sent to {form.email} in production.</p>
        <button onClick={onClose} className="btn btn-primary w-full">Done</button>
      </div>
    </div>
  )

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-lg text-slate-800">Add Team Member</h3>
            <p className="text-xs text-slate-400">Step {step} of 3</p>
          </div>
          <button onClick={onClose}><X size={18} className="text-slate-400" /></button>
        </div>

        {/* Progress */}
        <div className="px-5 pt-4 flex gap-2">
          {['Personal Details','Facility Assignment','Review & Confirm'].map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1 rounded-full ${i + 1 <= step ? 'bg-amber-400' : 'bg-slate-200'}`} />
              <div className={`text-[10px] mt-1 ${i + 1 === step ? 'text-amber-600 font-semibold' : 'text-slate-400'}`}>{s}</div>
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-3">
          {step === 1 && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Field label="First Name" error={errors.firstName}>
                  <input value={form.firstName} onChange={e => set('firstName', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
                </Field>
                <Field label="Last Name" error={errors.lastName}>
                  <input value={form.lastName} onChange={e => set('lastName', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
                </Field>
              </div>
              <Field label="Employee ID" error={errors.employeeId}>
                <input value={form.employeeId} onChange={e => set('employeeId', e.target.value)} placeholder="EMP-0001" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
              </Field>
              <Field label="Email Address" error={errors.email}>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="name@company.com" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
              </Field>
              <Field label="Mobile Number" error={errors.mobile}>
                <input value={form.mobile} onChange={e => set('mobile', e.target.value)} placeholder="+91 98xxx xxxxx" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
              </Field>
              <Field label="Role">
                <select value={form.role} onChange={e => set('role', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400">
                  <option value="manager">Safety Manager</option>
                  <option value="auditor">Auditor</option>
                </select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Qualification">
                  <select value={form.qualification} onChange={e => set('qualification', e.target.value)} className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400">
                    {QUALIFICATIONS.map(q => <option key={q}>{q}</option>)}
                  </select>
                </Field>
                <Field label="Experience (years)" error={errors.experience}>
                  <input value={form.experience} onChange={e => set('experience', e.target.value)} placeholder="e.g. 5" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
                </Field>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="mb-1">
                <div className="text-xs font-semibold text-slate-600 mb-2">Assigned Facilities <span className="text-red-500">*</span></div>
                {errors.facilities && <div className="text-xs text-red-500 mb-2">{errors.facilities}</div>}
                <div className="space-y-2">
                  {FACILITIES.map(f => (
                    <label key={f.id} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${form.facilities.includes(f.id) ? 'border-amber-400 bg-amber-50' : 'border-slate-200 hover:border-slate-300'}`}>
                      <input type="checkbox" checked={form.facilities.includes(f.id)} onChange={() => toggleFacility(f.id)} className="accent-amber-500" />
                      <span className="text-sm font-medium text-slate-700">{f.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {availableBuildings.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-slate-600 mb-2">Assigned Buildings <span className="text-slate-400">(optional)</span></div>
                  <div className="flex flex-wrap gap-2">
                    {availableBuildings.map(b => (
                      <label key={b} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${form.buildings.includes(b) ? 'border-amber-400 bg-amber-50 text-amber-700 font-medium' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                        <input type="checkbox" checked={form.buildings.includes(b)} onChange={() => toggleBuilding(b)} className="accent-amber-500 scale-90" />
                        {b}
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="text-xs font-semibold text-slate-600 mb-2">Assigned Floors <span className="text-slate-400">(optional — leave blank for all floors)</span></div>
                <input value={form.floors.join(', ')} onChange={e => set('floors', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                  placeholder="e.g. G, 1, 2, 3  (comma-separated)" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
              </div>
            </>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Personal Details</div>
                {[
                  ['Name', `${form.firstName} ${form.lastName}`],
                  ['Employee ID', form.employeeId],
                  ['Email', form.email],
                  ['Mobile', form.mobile],
                  ['Role', ROLE_LABEL[form.role]],
                  ['Qualification', form.qualification],
                  ['Experience', `${form.experience} years`],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between text-sm">
                    <span className="text-slate-400">{l}</span>
                    <span className="font-medium text-slate-700">{v}</span>
                  </div>
                ))}
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Facility Assignment</div>
                <div className="space-y-1">
                  {FACILITIES.filter(f => form.facilities.includes(f.id)).map(f => (
                    <div key={f.id} className="text-sm">
                      <span className="font-medium text-slate-700">{f.name}</span>
                      {form.buildings.some(b => f.buildings.includes(b)) && (
                        <div className="text-xs text-slate-400 mt-0.5 pl-2">
                          {form.buildings.filter(b => f.buildings.includes(b)).join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                  {form.floors.length > 0 && (
                    <div className="text-xs text-slate-400 mt-1">Floors: {form.floors.join(', ')}</div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t border-slate-100">
          {step > 1 && <button onClick={() => setStep(s => s - 1)} className="btn btn-outline flex-1">Back</button>}
          {step < 3
            ? <button onClick={handleNext} className="btn btn-primary flex-1">Next</button>
            : <button onClick={handleSubmit} className="btn btn-primary flex-1">Create User & Send Invite</button>
          }
        </div>
      </div>
    </div>
  )
}

function Field({ label, error, children }: { label:string; error?:string; children:React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-semibold text-slate-600 block mb-1">{label}</label>
      {children}
      {error && <div className="text-xs text-red-500 mt-0.5">{error}</div>}
    </div>
  )
}

export default function OrgTeamPage() {
  const [team, setTeam] = useState<TeamMember[]>(INITIAL_TEAM)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [addModal, setAddModal] = useState(false)
  const [selected, setSelected] = useState<TeamMember|null>(null)

  const filtered = team.filter(m =>
    (roleFilter === 'ALL' || m.role === roleFilter) &&
    m.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Team — Phoenix Group</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">{team.length} members · {team.filter(m=>m.role==='manager').length} Safety Managers · {team.filter(m=>m.role==='auditor').length} Auditors</p>
        </div>
        <button onClick={() => setAddModal(true)} className="btn btn-primary text-sm flex items-center gap-1.5"><Plus size={14}/> Add Member</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label:'Safety Managers', count: team.filter(m=>m.role==='manager').length, color:'text-blue-600', bg:'bg-blue-50' },
          { label:'Auditors',        count: team.filter(m=>m.role==='auditor').length,  color:'text-indigo-600', bg:'bg-indigo-50' },
          { label:'Active Now',      count: team.filter(m=>m.status==='ACTIVE').length, color:'text-green-600', bg:'bg-green-50' },
        ].map(s => (
          <div key={s.label} className={`card text-center ${s.bg}`}>
            <div className={`text-3xl font-bold ${s.color}`}>{s.count}</div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search members…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-48"/>
        </div>
        {['ALL','manager','auditor'].map(r => (
          <button key={r} onClick={()=>setRoleFilter(r)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${roleFilter===r?'bg-amber-400 border-amber-400 text-slate-900':'border-[var(--border)] text-[var(--text-muted)] hover:bg-slate-50'}`}>
            {r==='ALL'?'All':ROLE_LABEL[r]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(m => (
          <div key={m.id} onClick={()=>setSelected(m===selected?null:m)}
            className={`card cursor-pointer hover:shadow-md transition-all ${selected?.id===m.id?'border-amber-400 ring-1 ring-amber-400':''}`}>
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0 ${m.role==='manager'?'bg-blue-600':'bg-indigo-600'}`}>
                {m.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-[var(--text)]">{m.name}</div>
                <span className={`text-xs font-medium px-1.5 py-0.5 rounded-full ${ROLE_STYLE[m.role]}`}>{ROLE_LABEL[m.role]}</span>
                <div className="text-xs text-[var(--text-muted)] mt-1 truncate">{m.facility}</div>
              </div>
              <Badge label={m.status} size="sm"/>
            </div>
            {selected?.id===m.id && (
              <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-2 text-sm">
                <div className="flex items-center gap-2 text-[var(--text-muted)]"><Mail size={12}/>{m.email}</div>
                <div className="flex items-center gap-2 text-[var(--text-muted)]"><Phone size={12}/>{m.phone}</div>
                <div><span className="text-[var(--text-muted)] text-xs">Certification: </span><span className="font-medium text-xs">{m.cert}</span></div>
                <div><span className="text-[var(--text-muted)] text-xs">Cert Expiry: </span><span className="text-xs">{m.certExpiry}</span></div>
                <div><span className="text-[var(--text-muted)] text-xs">Joined: </span><span className="text-xs">{m.joined}</span></div>
                <div className="flex gap-2 mt-3">
                  <button className="btn btn-outline text-xs flex-1">Edit</button>
                  <button className="btn btn-ghost text-xs flex-1">Message</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {addModal && (
        <CreateUserModal
          onClose={() => setAddModal(false)}
          onAdd={m => { setTeam(t => [...t, m]); setAddModal(false) }}
        />
      )}
    </DashboardLayout>
  )
}
