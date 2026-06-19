'use client'
import { useAuth } from '@/lib/context/AuthContext'
import { useRouter } from 'next/navigation'
import { Bell, Search, ChevronDown, LogOut, Building2, FileText, Users, ClipboardCheck } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const ROLE_COLORS: Record<string, string> = {
  admin:'bg-purple-500', orgadmin:'bg-emerald-600', manager:'bg-blue-600', auditor:'bg-indigo-500', govt:'bg-red-600'
}
const ROLE_LABELS: Record<string, string> = {
  admin:'Platform Admin', orgadmin:'Org Admin', manager:'Safety Manager', auditor:'Auditor', govt:'Govt Officer'
}

const SEARCH_INDEX = [
  { label:'Prestige Tech Tower', sub:'Phoenix Group · Whitefield', icon:Building2, href:'/manager/facility', type:'Facility' },
  { label:'Koramangala Business Hub', sub:'Phoenix Group · Koramangala', icon:Building2, href:'/manager/facility', type:'Facility' },
  { label:'Manyata Embassy Park', sub:'TechPark Corp · Bengaluru', icon:Building2, href:'/govt/buildings', type:'Facility' },
  { label:'A-2026-014 — Prestige Tech Tower', sub:'Audit · 14 Jun 2026 · Score 84%', icon:ClipboardCheck, href:'/auditor/execute', type:'Audit' },
  { label:'A-2026-013 — UB City Mall', sub:'Audit · 10 Jun 2026 · Urgent', icon:ClipboardCheck, href:'/auditor/execute', type:'Audit' },
  { label:'CA-2026-047 — Exit door chained', sub:'CAPA · Critical · Overdue', icon:FileText, href:'/manager/capa', type:'CAPA' },
  { label:'Priya Nair', sub:'Lead Auditor · FireShield', icon:Users, href:'/admin/users', type:'User' },
  { label:'Vikram Mehta', sub:'Org Admin · Phoenix Group', icon:Users, href:'/admin/users', type:'User' },
  { label:'NOC Readiness — Prestige Tech Tower', sub:'Score 88% · Valid until Mar 2027', icon:FileText, href:'/manager/noc', type:'Report' },
  { label:'Compliance Map', sub:'Platform-wide NBC compliance overview', icon:ClipboardCheck, href:'/admin/compliance', type:'Page' },
]

const TYPE_COLOR: Record<string, string> = {
  Facility: 'text-blue-400', Audit: 'text-amber-400', CAPA: 'text-red-400', User: 'text-purple-400', Report: 'text-green-400', Page: 'text-slate-400'
}

export default function TopNav() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  const handleLogout = () => { logout(); router.push('/login') }

  const results = search.length >= 2
    ? SEARCH_INDEX.filter(r => r.label.toLowerCase().includes(search.toLowerCase()) || r.sub.toLowerCase().includes(search.toLowerCase())).slice(0, 6)
    : []

  // Close search on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => { if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-[var(--sidebar-bg)] border-b border-slate-700/60 flex items-center px-4 gap-4 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2 w-56 shrink-0">
        <div className="w-7 h-7 bg-amber-400 rounded flex items-center justify-center shadow shadow-amber-400/30">
          <span className="text-[#0f172a] font-black text-xs">FS</span>
        </div>
        <div className="leading-tight">
          <div className="text-white text-sm font-bold tracking-tight">FireShield AI™</div>
          <div className="text-slate-500 text-[9px] uppercase tracking-widest">Enterprise</div>
        </div>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md relative" ref={searchRef}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setSearchOpen(true) }}
            onFocus={() => setSearchOpen(true)}
            placeholder="Search facilities, audits, findings… (⌘K)"
            className="w-full bg-slate-800/60 border border-slate-700/50 rounded-lg pl-8 pr-4 py-1.5 text-sm text-slate-300 placeholder-slate-500 focus:outline-none focus:border-amber-400/60 focus:bg-slate-800"
          />
        </div>
        {/* Dropdown */}
        {searchOpen && results.length > 0 && (
          <div className="absolute top-full mt-1.5 left-0 right-0 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">
            {results.map((r, i) => (
              <button key={i} onClick={() => { router.push(r.href); setSearch(''); setSearchOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-700/60 text-left transition-colors">
                <div className="w-7 h-7 bg-slate-700/60 rounded-lg flex items-center justify-center shrink-0">
                  <r.icon size={13} className="text-slate-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-slate-200 truncate">{r.label}</div>
                  <div className="text-xs text-slate-500 truncate">{r.sub}</div>
                </div>
                <span className={`text-[10px] font-semibold shrink-0 ${TYPE_COLOR[r.type]}`}>{r.type}</span>
              </button>
            ))}
          </div>
        )}
        {searchOpen && search.length >= 2 && results.length === 0 && (
          <div className="absolute top-full mt-1.5 left-0 right-0 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl px-4 py-3 z-50">
            <div className="text-sm text-slate-500">No results for &ldquo;{search}&rdquo;</div>
          </div>
        )}
      </div>

      <div className="flex-1" />

      {/* Org context */}
      {user && (
        <div className="hidden lg:flex items-center gap-2 text-sm">
          <span className="text-slate-500 text-xs">Org:</span>
          <span className="text-slate-300 text-xs font-medium">{user.org}</span>
        </div>
      )}

      {/* Notifications */}
      <div className="relative">
        <button onClick={() => { setNotifOpen(!notifOpen); setMenuOpen(false) }}
          className="relative p-2 rounded-lg hover:bg-slate-700/60 text-slate-400 hover:text-white transition-colors">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
        {notifOpen && (
          <div className="absolute right-0 top-full mt-1 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-700/60">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Notifications</span>
              <button className="text-xs text-amber-400 hover:text-amber-300">Mark all read</button>
            </div>
            {[
              { msg:'Audit AUD-202606-1089 pending review', time:'2m ago', dot:'bg-amber-400', unread:true },
              { msg:'NOC expiring: Koramangala Hub (31 May)', time:'1h ago', dot:'bg-red-500', unread:true },
              { msg:'CA-2026-047 overdue — Exit door chained', time:'3h ago', dot:'bg-red-500', unread:false },
              { msg:'Infosys Mysuru audit approved by KSFE', time:'6h ago', dot:'bg-green-500', unread:false },
            ].map((n, i) => (
              <div key={i} className={`flex items-start gap-3 px-4 py-3 border-b border-slate-700/30 last:border-0 hover:bg-slate-700/30 cursor-pointer transition-colors ${n.unread ? 'bg-slate-700/20' : ''}`}>
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.dot}`} />
                <div className="flex-1">
                  <div className="text-sm text-slate-300">{n.msg}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{n.time}</div>
                </div>
                {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-2" />}
              </div>
            ))}
            <div className="px-4 py-2 border-t border-slate-700/60">
              <button className="text-xs text-slate-400 hover:text-slate-300 w-full text-center">View all notifications</button>
            </div>
          </div>
        )}
      </div>

      {/* User menu */}
      {user && (
        <div className="relative">
          <button onClick={() => { setMenuOpen(!menuOpen); setNotifOpen(false) }}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-700/60 transition-colors">
            <div className={`w-7 h-7 rounded-full ${ROLE_COLORS[user.role] ?? 'bg-slate-600'} flex items-center justify-center text-white text-xs font-bold shadow`}>
              {user.initials}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-sm text-white font-medium leading-tight">{user.name}</div>
              <div className="text-[10px] text-slate-400">{ROLE_LABELS[user.role]}</div>
            </div>
            <ChevronDown size={12} className={`text-slate-400 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-1 z-50">
              <div className="px-3 py-2.5 border-b border-slate-700/50">
                <div className="text-sm text-white font-semibold">{user.name}</div>
                <div className="text-xs text-slate-400">{user.email}</div>
                <div className="text-[10px] text-amber-400 mt-0.5 font-medium">{user.dept}</div>
              </div>
              {[
                { label:'Profile Settings', href:'#' },
                { label:'Preferences', href:'#' },
                { label:'Keyboard Shortcuts', href:'#' },
              ].map(item => (
                <button key={item.label} className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/50 transition-colors">
                  {item.label}
                </button>
              ))}
              <div className="border-t border-slate-700/50 mt-1 pt-1" />
              <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-slate-700/50 flex items-center gap-2 transition-colors">
                <LogOut size={12} /> Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
