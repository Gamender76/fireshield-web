'use client'
import TopNav from './TopNav'
import SideNav from './SideNav'
import AIAssistant from '@/components/ui/AIAssistant'
import { useAuth } from '@/lib/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) router.replace('/login')
  }, [user, router])

  if (!user) return null

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <TopNav />
      <SideNav />
      <main className="ml-56 pt-14 min-h-screen">
        <div className="p-6 page-enter">
          {children}
        </div>
      </main>
      <AIAssistant />
    </div>
  )
}
