'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/context/AuthContext'
import { demoUsers } from '@/lib/data/mockData'
import type { User } from '@/types'
import { Shield, BarChart2, FileCheck, Bell, ChevronRight, Flame } from 'lucide-react'

const ROLE_INFO = {
  admin:    { label:'Platform Admin',    color:'bg-purple-600',  ring:'ring-purple-500',  desc:'Full platform control — orgs, users, audits' },
  orgadmin: { label:'Organisation Admin',color:'bg-emerald-600', ring:'ring-emerald-500', desc:'Phoenix Group — facilities, team, compliance' },
  manager:  { label:'Safety Manager',    color:'bg-blue-600',    ring:'ring-blue-500',    desc:'Prestige Tech Tower — FRI, CAPAs, NOC' },
  auditor:  { label:'Lead Auditor',      color:'bg-indigo-600',  ring:'ring-indigo-500',  desc:'Execute audits, NBC checklist, findings' },
  govt:     { label:'Govt Officer',      color:'bg-red-600',     ring:'ring-red-500',     desc:'Karnataka KSFE — NOC approvals, jurisdiction' },
}

const ROLE_REDIRECT: Record<string, string> = {
  admin:'/admin', orgadmin:'/org', manager:'/manager', auditor:'/auditor', govt:'/govt'
}

const FEATURES = [
  { icon: Shield, title: 'NBC 2016 Compliance Engine', desc: 'Automated 47-point fire safety checklist mapped to National Building Code clauses.' },
  { icon: BarChart2, title: 'Real-Time Risk Intelligence', desc: 'Live Fire Risk Index with zone-level heat maps and predictive CAPA prioritisation.' },
  { icon: FileCheck, title: 'Digital NOC Workflow', desc: 'End-to-end NOC application, government review, and multi-year tracker.' },
  { icon: Bell, title: 'Smart Alert System', desc: 'Proactive notifications for expiring certs, overdue CAPAs, and critical findings.' },
]

const STATS = [
  { value: '186', label: 'Buildings Audited' },
  { value: '98%', label: 'Client Retention' },
  { value: '2.4x', label: 'Faster NOC Closure' },
  { value: '₹12Cr', label: 'Penalties Avoided' },
]

export default function LoginPage() {
  const [selected, setSelected] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)
  const [featureIdx, setFeatureIdx] = useState(0)
  const { login } = useAuth()
  const router = useRouter()

  // Cycle features
  useEffect(() => {
    const id = setInterval(() => setFeatureIdx(i => (i + 1) % FEATURES.length), 3500)
    return () => clearInterval(id)
  }, [])

  const handleLogin = (user: User) => {
    setLoading(true)
    setSelected(user)
    setTimeout(() => {
      login(user)
      router.push(ROLE_REDIRECT[user.role] ?? '/admin')
    }, 700)
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#0a0f1e' }}>
      {/* LEFT — brand panel */}
      <div className="hidden lg:flex flex-col w-[45%] relative overflow-hidden p-12"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' }}>

        {/* Background grid */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(251,191,36,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,0.4) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

        {/* Logo */}
        <div className="relative flex items-center gap-3 mb-16">
          <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center shadow-lg shadow-amber-400/30">
            <Flame size={20} className="text-slate-900" />
          </div>
          <div>
            <div className="text-white text-xl font-black tracking-tight">FireShield AI™</div>
            <div className="text-amber-400 text-[10px] uppercase tracking-[0.2em] font-semibold">Enterprise Portal</div>
          </div>
        </div>

        {/* Headline */}
        <div className="relative flex-1">
          <h1 className="text-4xl font-black text-white leading-tight mb-4">
            India&apos;s first<br />
            <span className="text-amber-400">AI-powered</span><br />
            Fire Safety<br />
            Platform
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mb-10 max-w-sm">
            End-to-end fire audit management built on NBC 2016, IS Standards, and KSFE regulations — designed for enterprise property portfolios.
          </p>

          {/* Animated feature card */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-8 backdrop-blur-sm" style={{ minHeight: 120 }}>
            {FEATURES.map((f, i) => (
              <div key={i} className={`transition-all duration-500 ${i === featureIdx ? 'block' : 'hidden'}`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-amber-400/20 rounded-lg flex items-center justify-center">
                    <f.icon size={15} className="text-amber-400" />
                  </div>
                  <span className="text-white font-semibold text-sm">{f.title}</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
            {/* Dots */}
            <div className="flex gap-1.5 mt-4">
              {FEATURES.map((_, i) => (
                <button key={i} onClick={() => setFeatureIdx(i)}
                  className={`h-1 rounded-full transition-all ${i === featureIdx ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/20'}`} />
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            {STATS.map(s => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="text-2xl font-black text-amber-400">{s.value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative mt-12">
          <div className="flex items-center gap-2 text-[10px] text-slate-600 uppercase tracking-widest">
            <span>NBC 2016</span><span>·</span><span>IS Standards</span><span>·</span><span>PESO</span><span>·</span><span>KSFE</span>
          </div>
        </div>
      </div>

      {/* RIGHT — login panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center">
            <Flame size={20} className="text-slate-900" />
          </div>
          <div className="text-white text-xl font-black">FireShield AI™</div>
        </div>

        <div className="w-full max-w-lg">
          <h2 className="text-2xl font-bold text-white mb-1">Welcome back</h2>
          <p className="text-slate-400 text-sm mb-8">Select a demo role to explore the platform</p>

          {/* Role cards */}
          <div className="space-y-2 mb-8">
            {demoUsers.map(user => {
              const info = ROLE_INFO[user.role as keyof typeof ROLE_INFO]
              const isSelected = selected?.id === user.id
              return (
                <button key={user.id} onClick={() => handleLogin(user)} disabled={loading}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left ${
                    isSelected
                      ? 'border-amber-400 bg-amber-400/10 shadow-lg shadow-amber-400/10'
                      : 'border-slate-700/60 bg-slate-800/40 hover:border-slate-600 hover:bg-slate-800/70'
                  } disabled:opacity-60`}>
                  {/* Avatar */}
                  <div className={`w-10 h-10 rounded-xl ${info.color} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg`}>
                    {user.initials}
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold text-sm">{user.name}</span>
                      <span className="text-[10px] text-slate-500 bg-slate-700/50 px-1.5 py-0.5 rounded">{info.label}</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{info.desc}</div>
                  </div>
                  {/* Arrow / Spinner */}
                  <div className="shrink-0">
                    {isSelected
                      ? <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                      : <ChevronRight size={16} className="text-slate-500" />}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-slate-700/60" />
            <span className="text-xs text-slate-500">or sign in with SSO</span>
            <div className="flex-1 h-px bg-slate-700/60" />
          </div>

          {/* SSO button */}
          <button className="w-full flex items-center justify-center gap-3 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white py-3 rounded-xl text-sm font-medium transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google / Azure AD
          </button>

          <p className="text-xs text-slate-600 text-center mt-8 leading-relaxed">
            Demo environment — all data is synthetic.<br />
            FireShield AI™ · v2.4.1 · NBC 2016 Edition
          </p>
        </div>
      </div>
    </div>
  )
}
