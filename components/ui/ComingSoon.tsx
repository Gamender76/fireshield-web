'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'

export default function ComingSoon({ title, sub }: { title: string, sub?: string }) {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="text-6xl mb-4">🚧</div>
        <h1 className="text-xl font-bold text-[var(--text)] mb-2">{title}</h1>
        <p className="text-[var(--text-muted)] max-w-sm">{sub ?? 'This module is under active development and will be available shortly.'}</p>
        <div className="mt-6 flex gap-3">
          <button className="btn btn-outline text-sm" onClick={() => window.history.back()}>← Go Back</button>
          <button className="btn btn-primary text-sm">Request Early Access</button>
        </div>
      </div>
    </DashboardLayout>
  )
}
