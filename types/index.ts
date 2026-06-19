export type Role = 'admin' | 'orgadmin' | 'manager' | 'auditor' | 'govt'

export interface User {
  id: string | number
  name: string
  role: Role
  email: string
  facility: string
  initials: string
  dept: string
  org: string
}

export interface Organization {
  id: string
  name: string
  industry: string
  gst: string
  pan?: string
  email?: string
  phone?: string
  city?: string
  state?: string
  facilities: number
  compliance: number
  risk: 'LOW' | 'MEDIUM' | 'HIGH'
}

export interface Facility {
  id: string
  name: string
  org: string
  type: string
  state: string
  city: string
  risk: 'LOW' | 'MEDIUM' | 'HIGH'
  compliance: number
  fri: number
  noc: 'Valid' | 'Expiring' | 'Expired'
  nocExpiry: string
  floors: number
  basements: number
  area: string
  occupancy: number
  lastAudit: string
  due: string
  lat?: string
  lng?: string
  head: string
  coordinator: string
}

export interface Audit {
  id: string
  no: string
  facility: string
  facilityId: string
  org: string
  type: string
  status: 'IN_PROGRESS' | 'SCHEDULED' | 'SUBMITTED' | 'APPROVED' | 'OVERDUE'
  date: string
  total: number
  done: number
  score: number
  auditor: string
  priority: 'HIGH' | 'NORMAL'
}

export interface CorrectiveAction {
  id: string
  no?: string
  title?: string
  finding?: string
  severity: 'CRITICAL' | 'MAJOR' | 'MINOR' | 'HIGH' | 'MEDIUM' | 'LOW'
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED' | 'VERIFIED'
  facility?: string
  facilityId?: string
  location?: string
  std?: string
  assignedTo?: string
  assigned?: string
  raised?: string
  dueDate?: string
  due?: string
  cost?: number
  category?: string
}

export interface NavItem {
  label: string
  href: string
  icon: string
  roles: Role[]
  children?: NavItem[]
  badge?: number | string
}
