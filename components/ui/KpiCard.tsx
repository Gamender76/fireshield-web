import { clsx } from 'clsx'
import type { ReactNode } from 'react'

interface KpiCardProps {
  label: string
  value: string | number | ReactNode
  sub?: string
  trend?: { dir: 'up'|'down'|'flat', val: string }
  accent?: 'green'|'red'|'amber'|'blue'|'purple'
  icon?: React.ReactNode
}

const ACCENT_MAP = {
  green:  'border-l-green-500  bg-green-50',
  red:    'border-l-red-500    bg-red-50',
  amber:  'border-l-amber-400  bg-amber-50',
  blue:   'border-l-blue-500   bg-blue-50',
  purple: 'border-l-purple-500 bg-purple-50',
}

export default function KpiCard({ label, value, sub, trend, accent, icon }: KpiCardProps) {
  return (
    <div className={clsx(
      'card border-l-4 flex items-start gap-4',
      accent ? ACCENT_MAP[accent] : 'border-l-slate-200'
    )}>
      {icon && (
        <div className="shrink-0 w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-lg">
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="text-xs text-[var(--text-muted)] uppercase tracking-widest font-medium mb-1">{label}</div>
        <div className="text-2xl font-bold text-[var(--text)] leading-none">{value}</div>
        {sub && <div className="text-xs text-[var(--text-muted)] mt-1">{sub}</div>}
        {trend && (
          <div className={clsx('text-xs mt-1.5 font-medium',
            trend.dir === 'up' ? 'text-green-600' : trend.dir === 'down' ? 'text-red-600' : 'text-slate-400'
          )}>
            {trend.dir === 'up' ? '▲' : trend.dir === 'down' ? '▼' : '→'} {trend.val}
          </div>
        )}
      </div>
    </div>
  )
}
