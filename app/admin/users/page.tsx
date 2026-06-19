'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { allUsers } from '@/lib/data/mockData'
import { useState, useMemo } from 'react'
import { Search, Plus, Download, UserCheck, UserX, Shield } from 'lucide-react'

const ROLE_STYLE: Record<string, string> = {
  admin:'bg-purple-100 text-purple-700', orgadmin:'bg-emerald-100 text-emerald-700',
  manager:'bg-blue-100 text-blue-700',   auditor:'bg-indigo-100 text-indigo-700',
  govt:'bg-red-100 text-red-700',
}
const ROLE_LABEL: Record<string, string> = {
  admin:'Platform Admin', orgadmin:'Org Admin', manager:'Safety Manager', auditor:'Auditor', govt:'Govt Officer'
}

export default function UsersPage() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [addModal, setAddModal] = useState(false)

  const filtered = useMemo(() => allUsers.filter(u =>
    (roleFilter === 'ALL' || u.role === roleFilter) &&
    (statusFilter === 'ALL' || u.status === statusFilter) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.org.toLowerCase().includes(search.toLowerCase()))
  ), [search, roleFilter, statusFilter])

  const active = allUsers.filter(u => u.status === 'ACTIVE').length
  const inactive = allUsers.filter(u => u.status === 'INACTIVE').length
  const onLeave = allUsers.filter(u => u.status === 'ON_LEAVE').length

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">User Management</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">{allUsers.length} users across all organisations · 5 roles</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-outline text-sm flex items-center gap-1"><Download size={14} /> Export</button>
          <button onClick={() => setAddModal(true)} className="btn btn-primary text-sm flex items-center gap-1"><Plus size={14} /> Invite User</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"><UserCheck size={20} className="text-green-600" /></div>
          <div><div className="text-xl font-bold text-[var(--text)]">{active}</div><div className="text-xs text-[var(--text-muted)]">Active</div></div>
        </div>
        <div className="card flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center"><Shield size={20} className="text-amber-600" /></div>
          <div><div className="text-xl font-bold text-[var(--text)]">{onLeave}</div><div className="text-xs text-[var(--text-muted)]">On Leave</div></div>
        </div>
        <div className="card flex items-center gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center"><UserX size={20} className="text-red-500" /></div>
          <div><div className="text-xl font-bold text-[var(--text)]">{inactive}</div><div className="text-xs text-[var(--text-muted)]">Inactive</div></div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap items-center">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users, orgs…"
            className="border border-[var(--border)] rounded-lg pl-8 pr-3 py-2 text-sm bg-transparent focus:outline-none focus:border-amber-400 w-52" />
        </div>
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Roles</option>
          <option value="admin">Platform Admin</option><option value="orgadmin">Org Admin</option>
          <option value="manager">Safety Manager</option><option value="auditor">Auditor</option>
          <option value="govt">Govt Officer</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-2 text-sm bg-transparent">
          <option value="ALL">All Statuses</option>
          <option>ACTIVE</option><option>INACTIVE</option><option>ON_LEAVE</option>
        </select>
        <span className="text-sm text-[var(--text-muted)] ml-auto">{filtered.length} users</span>
      </div>

      <div className="card p-0 overflow-hidden">
        <table className="data-table">
          <thead>
            <tr><th>User</th><th>Role</th><th>Organisation</th><th>Facility / Scope</th><th>Department</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td>
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${ROLE_STYLE[u.role]?.replace('text-','bg-').split(' ')[0] ?? 'bg-slate-300'}`}>
                      {u.name.split(' ').map((n: string) => n[0]).join('').slice(0,2)}
                    </div>
                    <div>
                      <div className="font-medium text-sm text-[var(--text)]">{u.name}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${ROLE_STYLE[u.role] ?? ''}`}>
                    {ROLE_LABEL[u.role] ?? u.role}
                  </span>
                </td>
                <td className="text-sm">{u.org}</td>
                <td className="text-sm text-[var(--text-muted)]">{u.facility}</td>
                <td className="text-xs text-[var(--text-muted)]">{u.dept}</td>
                <td><Badge label={u.status} size="sm" /></td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost text-xs px-2 py-1">Edit</button>
                    <button className="btn btn-outline text-xs px-2 py-1">Permissions</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {addModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg text-slate-800">Invite User</h3>
              <button onClick={() => setAddModal(false)} className="text-slate-400 text-xl">×</button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">First Name</label>
                  <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">Last Name</label>
                  <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Email Address</label>
                <input type="email" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Role</label>
                <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                  <option>Safety Manager</option><option>Auditor</option>
                  <option>Org Admin</option><option>Platform Admin</option><option>Govt Officer</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Organisation</label>
                <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm">
                  <option>Phoenix Group</option><option>Apollo Hospitals Group</option>
                  <option>Infosys Limited</option><option>TCS Limited</option>
                  <option>DLF Limited</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button className="btn btn-primary flex-1">Send Invite</button>
              <button onClick={() => setAddModal(false)} className="btn btn-outline flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
