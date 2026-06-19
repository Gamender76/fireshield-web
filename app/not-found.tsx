'use client'
import Link from 'next/link'
import { Flame, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: '#0f172a' }}>
      <div className="text-center max-w-md px-6">
        <div className="w-16 h-16 bg-amber-400/10 border border-amber-400/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Flame size={28} className="text-amber-400" />
        </div>
        <div className="text-7xl font-black text-slate-700 mb-2">404</div>
        <h1 className="text-xl font-bold text-white mb-2">Page not found</h1>
        <p className="text-slate-400 text-sm mb-8">
          The page you're looking for doesn't exist or you don't have permission to view it.
        </p>
        <Link href="/login"
          className="inline-flex items-center gap-2 bg-amber-400 text-slate-900 font-semibold px-6 py-3 rounded-xl hover:bg-amber-300 transition-colors text-sm">
          <ArrowLeft size={16} />
          Back to FireShield
        </Link>
      </div>
    </div>
  )
}
