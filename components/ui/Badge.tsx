import { clsx } from 'clsx'

type Variant = 'green'|'red'|'amber'|'blue'|'purple'|'gray'

const MAP: Record<string, Variant> = {
  // status strings — case insensitive via toUpperCase
  LOW:'green', ACTIVE:'green', VALID:'green', APPROVED:'green', CLOSED:'green', VERIFIED:'green',
  HIGH:'red',  CRITICAL:'red', EXPIRED:'red', OVERDUE:'red', RETURNED:'red', FAULT:'red',
  MEDIUM:'amber', MAJOR:'amber', EXPIRING:'amber', 'IN PROGRESS':'amber', 'UNDER REVIEW':'amber', WARNING:'amber', GENERATING:'amber',
  SCHEDULED:'blue', SUBMITTED:'blue', MINOR:'blue', BLUE:'blue',
  OPEN:'purple', PURPLE:'purple',
  COMPLETED:'green', READY:'green',
}

interface BadgeProps {
  label?: string
  status?: string
  variant?: Variant
  size?: 'sm'|'md'
  className?: string
}

export default function Badge({ label, status, variant, size = 'md', className }: BadgeProps) {
  const text = label ?? status ?? ''
  const key = text.toUpperCase().replace(/_/g, ' ')
  const v = variant ?? MAP[key] ?? 'gray'
  return (
    <span className={clsx(
      'badge',
      `badge-${v}`,
      size === 'sm' && 'text-[10px] px-1.5 py-0.5',
      className
    )}>
      {text}
    </span>
  )
}
