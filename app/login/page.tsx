'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/context/AuthContext'
import { demoUsers } from '@/lib/data/mockData'
import type { User } from '@/types'
import { Shield, BarChart2, FileCheck, Bell, ChevronRight, Flame, X, Phone, Mail, UserX } from 'lucide-react'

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
  { icon: Shield, title: 'NBC 2016 Compliance Engine', desc: 'Automated 53-point checklist mapped to NBC 2016, BIS, PESO, and state fire safety requirements.' },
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
  const [showNotFound, setShowNotFound] = useState(false)
  const [showEmailForm, setShowEmailForm] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const { login, loginWithCredentials } = useAuth()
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

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    const user = loginWithCredentials(email, password)
    if (user) {
      setLoading(true)
      setSelected(user)
      setTimeout(() => router.push(ROLE_REDIRECT[user.role] ?? '/admin'), 700)
    } else {
      setLoginError('Invalid credentials. Use Password@123 with a demo email.')
    }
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
            End-to-end fire audit management built on NBC 2016, BIS, PESO, and State Fire Service requirements — designed for enterprise property portfolios.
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
            <span>NBC 2016</span><span>·</span><span>BIS Standards</span><span>·</span><span>PESO</span><span>·</span><span>State Rules</span>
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
            <span className="text-xs text-slate-500">or sign in with email</span>
            <div className="flex-1 h-px bg-slate-700/60" />
          </div>

          {/* Email login toggle */}
          {!showEmailForm ? (
            <button onClick={() => setShowEmailForm(true)}
              className="w-full flex items-center justify-center gap-3 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-white py-3 rounded-xl text-sm font-medium transition-colors">
              <Mail size={15} />
              Sign in with Email & Password
            </button>
          ) : (
            <form onSubmit={handleEmailLogin} className="space-y-3">
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Email (e.g. platformadmin@ey.com)"
                className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-amber-400 transition-colors placeholder:text-slate-500"
                required
              />
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Password (Password@123)"
                className="w-full bg-slate-800 border border-slate-700 text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-amber-400 transition-colors placeholder:text-slate-500"
                required
              />
              {loginError && <p className="text-red-400 text-xs px-1">{loginError}</p>}
              <div className="flex gap-2">
                <button type="submit" disabled={loading}
                  className="flex-1 bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold text-sm py-3 rounded-xl transition-colors disabled:opacity-60">
                  {loading ? 'Signing in…' : 'Sign In'}
                </button>
                <button type="button" onClick={() => { setShowEmailForm(false); setLoginError('') }}
                  className="px-4 border border-slate-700 text-slate-400 hover:text-white rounded-xl transition-colors text-sm">
                  Cancel
                </button>
              </div>
              <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3 text-[11px] text-slate-400 space-y-1">
                <div className="text-slate-500 font-medium mb-1">Demo credentials (password: Password@123)</div>
                {[['platformadmin@ey.com','Platform Admin'],['orgadmin@phoenix.com','Org Admin'],['safetymanager@phoenix.com','Safety Manager'],['auditor@phoenix.com','Auditor']].map(([e,l]) => (
                  <button key={e} type="button" onClick={() => { setEmail(e); setPassword('Password@123') }}
                    className="flex items-center gap-2 w-full text-left hover:text-amber-400 transition-colors">
                    <span className="text-amber-400/60">→</span><span className="font-mono">{e}</span><span className="text-slate-600">({l})</span>
                  </button>
                ))}
              </div>
            </form>
          )}

          {/* Not registered link */}
          <div className="text-center mt-6">
            <button onClick={() => setShowNotFound(true)}
              className="text-xs text-slate-500 hover:text-slate-400 underline underline-offset-2 transition-colors">
              Not registered? Contact support
            </button>
          </div>

          <p className="text-xs text-slate-600 text-center mt-6 leading-relaxed">
            Demo environment — all data is synthetic.<br />
            FireShield AI™ · v2.4.1 · Applicable Fire Safety Codes &amp; Standards
          </p>
        </div>
      </div>

      {/* Account Not Found Dialog */}
      {showNotFound && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-5 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center justify-center">
                  <UserX size={18} className="text-red-400" />
                </div>
                <div>
                  <div className="text-white font-bold text-base">Account Not Found</div>
                  <div className="text-slate-400 text-xs mt-0.5">FireShield AI™ Enterprise Platform</div>
                </div>
              </div>
              <button onClick={() => setShowNotFound(false)} className="text-slate-400 hover:text-white transition-colors mt-0.5">
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5">
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                Your account is not yet registered on <strong>FireShield AI</strong>. For access and onboarding assistance, please contact:
              </p>

              {/* Contact card */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center font-bold text-amber-700 text-sm">KU</div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">Kartikey Upadhyay</div>
                    <div className="text-xs text-slate-500">Technology Consultant · EY India</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <a href="tel:7678677191" className="flex items-center gap-2.5 text-sm text-slate-700 hover:text-amber-600 transition-colors">
                    <div className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center">
                      <Phone size={13} className="text-green-600" />
                    </div>
                    <span>+91 76786 77191</span>
                  </a>
                  <a href="mailto:kartikey.upadhyay@in.ey.com" className="flex items-center gap-2.5 text-sm text-slate-700 hover:text-amber-600 transition-colors">
                    <div className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Mail size={13} className="text-blue-600" />
                    </div>
                    <span>kartikey.upadhyay@in.ey.com</span>
                  </a>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <a href="mailto:kartikey.upadhyay@in.ey.com?subject=FireShield AI Access Request"
                  className="flex-1 bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors">
                  <Mail size={14} />
                  Contact Support
                </a>
                <button onClick={() => setShowNotFound(false)}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium text-sm py-2.5 rounded-xl transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
