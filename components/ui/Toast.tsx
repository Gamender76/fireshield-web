'use client'
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react'
import { clsx } from 'clsx'

type ToastType = 'success' | 'error' | 'warning' | 'info'
interface Toast { id: number; type: ToastType; title: string; message?: string }

interface ToastCtx { toast: (type: ToastType, title: string, message?: string) => void }
const ToastContext = createContext<ToastCtx>({ toast: () => {} })
export const useToast = () => useContext(ToastContext)

const ICONS = { success: CheckCircle, error: XCircle, warning: AlertTriangle, info: Info }
const STYLES = {
  success: 'border-green-500 bg-green-50',
  error:   'border-red-500   bg-red-50',
  warning: 'border-amber-400 bg-amber-50',
  info:    'border-blue-500  bg-blue-50',
}
const ICON_COLORS = { success: 'text-green-600', error: 'text-red-600', warning: 'text-amber-600', info: 'text-blue-600' }

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback((type: ToastType, title: string, message?: string) => {
    const id = Date.now()
    setToasts(t => [...t, { id, type, title, message }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000)
  }, [])

  const dismiss = (id: number) => setToasts(t => t.filter(x => x.id !== id))

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-20 right-20 z-[100] flex flex-col gap-2 pointer-events-none" style={{ maxWidth: 340 }}>
        {toasts.map(t => {
          const Icon = ICONS[t.type]
          return (
            <div key={t.id} className={clsx('flex items-start gap-3 border-l-4 rounded-lg shadow-lg px-4 py-3 pointer-events-auto animate-in', STYLES[t.type])}
              style={{ animation: 'toastIn 250ms ease both' }}>
              <Icon size={16} className={clsx('mt-0.5 shrink-0', ICON_COLORS[t.type])} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-slate-800">{t.title}</div>
                {t.message && <div className="text-xs text-slate-600 mt-0.5">{t.message}</div>}
              </div>
              <button onClick={() => dismiss(t.id)} className="text-slate-400 hover:text-slate-600 shrink-0"><X size={13} /></button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
