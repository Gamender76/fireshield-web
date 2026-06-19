'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { useState } from 'react'
import { Plus, Search, Mail, Phone, X } from 'lucide-react'

const TEAM = [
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

export default function OrgTeamPage() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [addModal, setAddModal] = useState(false)
  const [selected, setSelected] = useState<typeof TEAM[0]|null>(null)

  const filtered = TEAM.filter(m =>
    (roleFilter === 'ALL' || m.role === roleFilter) &&
    m.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Team — Phoenix Group</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">{TEAM.length} members · 5 Safety Managers · 5 Auditors</p>
        </div>
        <button onClick={() => setAddModal(true)} className="btn btn-primary text-sm flex items-center gap-1.5"><Plus size={14}/> Add Member</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label:'Safety Managers', count: TEAM.filter(m=>m.role==='manager').length, color:'text-blue-600', bg:'bg-blue-50' },
          { label:'Auditors',        count: TEAM.filter(m=>m.role==='auditor').length,  color:'text-indigo-600', bg:'bg-indigo-50' },
          { label:'Active Now',      count: TEAM.filter(m=>m.status==='ACTIVE').length, color:'text-green-600', bg:'bg-green-50' },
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-800">Add Team Member</h3>
              <button onClick={()=>setAddModal(false)}><X size={18} className="text-slate-400"/></button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-semibold text-slate-600 block mb-1">First Name</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"/></div>
                <div><label className="text-xs font-semibold text-slate-600 block mb-1">Last Name</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"/></div>
              </div>
              <div><label className="text-xs font-semibold text-slate-600 block mb-1">Email</label><input type="email" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"/></div>
              <div><label className="text-xs font-semibold text-slate-600 block mb-1">Role</label>
                <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm"><option>Safety Manager</option><option>Auditor</option></select>
              </div>
              <div><label className="text-xs font-semibold text-slate-600 block mb-1">Assigned Facility</label>
                <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                  <option>Phoenix Marketcity Bengaluru</option><option>Phoenix Marketcity Pune</option>
                  <option>Palladium Mumbai</option><option>Citadel Indore</option><option>Mall of Asia Bengaluru</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button className="btn btn-primary flex-1">Invite & Add</button>
              <button onClick={()=>setAddModal(false)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
