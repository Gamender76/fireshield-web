'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/lib/context/AuthContext'
import { clsx } from 'clsx'

type NavItem = { label: string; href: string; icon: string; roles: string[]; section?: string }

const NAV: NavItem[] = [
  // Admin
  { label:'Overview',         href:'/admin',           icon:'▣',  roles:['admin'],              section:'Main'       },
  { label:'Organisations',    href:'/admin/orgs',      icon:'🏛', roles:['admin']                                    },
  { label:'Facilities',       href:'/admin/facilities',icon:'🏢', roles:['admin','orgadmin'],    section:'Management' },
  { label:'Users',            href:'/admin/users',     icon:'👥', roles:['admin']                                    },
  { label:'Audit Engine',     href:'/admin/audits',    icon:'🔍', roles:['admin'],               section:'Operations' },
  { label:'Compliance Map',   href:'/admin/compliance',icon:'📋', roles:['admin']                                    },
  { label:'Reports',          href:'/admin/reports',   icon:'📊', roles:['admin'],               section:'Reporting'  },
  { label:'Regulation Engine', href:'/admin/regulations',icon:'📖', roles:['admin'],               section:'System'     },
  { label:'Platform Settings',href:'/admin/settings',  icon:'⚙️', roles:['admin']                                     },

  // OrgAdmin
  { label:'Dashboard',        href:'/org',             icon:'▣',  roles:['orgadmin'],            section:'Main'       },
  { label:'My Facilities',    href:'/org/facilities',  icon:'🏢', roles:['orgadmin'],            section:'Organisation'},
  { label:'Team',             href:'/org/team',        icon:'👥', roles:['orgadmin']                                  },
  { label:'Audits',           href:'/org/audits',      icon:'🔍', roles:['orgadmin']                                  },
  { label:'Documents',        href:'/org/docs',        icon:'📁', roles:['orgadmin'],            section:'Compliance' },
  { label:'NOC Readiness',    href:'/org/noc',         icon:'📋', roles:['orgadmin']                                  },
  { label:'Apply for NOC',    href:'/org/noc/apply',   icon:'📝', roles:['orgadmin']                                  },
  { label:'Reports',          href:'/org/reports',     icon:'📊', roles:['orgadmin']                                  },

  // Manager
  { label:'Dashboard',        href:'/manager',         icon:'▣',  roles:['manager'],             section:'Main'       },
  { label:'Facility Detail',  href:'/manager/facility',icon:'🏢', roles:['manager'],             section:'Facility'   },
  { label:'Digital Twin',     href:'/manager/twin',    icon:'🗺', roles:['manager']                                   },
  { label:'Audits',           href:'/manager/audits',  icon:'🔍', roles:['manager'],             section:'Operations' },
  { label:'Findings & CAPA',  href:'/manager/capa',    icon:'⚠️', roles:['manager']                                   },
  { label:'Equipment',        href:'/manager/equipment',icon:'🔧',roles:['manager'],             section:'Assets'     },
  { label:'Documents',        href:'/manager/docs',    icon:'📁', roles:['manager']                                   },
  { label:'NOC Readiness',    href:'/manager/noc',     icon:'📋', roles:['manager']                                   },
  { label:'Reports',          href:'/manager/reports', icon:'📊', roles:['manager']                                   },

  // Auditor
  { label:'Dashboard',        href:'/auditor',         icon:'▣',  roles:['auditor'],             section:'Main'       },
  { label:'Execute Audit',    href:'/auditor/execute', icon:'✅', roles:['auditor'],             section:'Audit'      },
  { label:'My Audits',        href:'/auditor/audits',  icon:'🔍', roles:['auditor']                                   },
  { label:'Findings',         href:'/auditor/findings',icon:'⚠️', roles:['auditor']                                   },
  { label:'Calendar',         href:'/auditor/calendar',icon:'📅', roles:['auditor'],             section:'Schedule'   },
  { label:'Reports',          href:'/auditor/reports', icon:'📊', roles:['auditor']                                   },

  // Govt
  { label:'Dashboard',        href:'/govt',            icon:'▣',  roles:['govt'],                section:'Main'       },
  { label:'Buildings',        href:'/govt/buildings',  icon:'🏢', roles:['govt'],                section:'Jurisdiction'},
  { label:'NOC Tracker',      href:'/govt/noc',        icon:'📋', roles:['govt']                                      },
  { label:'Submissions',      href:'/govt/submissions',icon:'📤', roles:['govt']                                      },
  { label:'Critical Findings',href:'/govt/findings',   icon:'🚨', roles:['govt']                                      },
  { label:'Analytics',        href:'/govt/analytics',  icon:'📊', roles:['govt'],                section:'Intelligence'},
]

export default function SideNav() {
  const { user } = useAuth()
  const pathname = usePathname()
  if (!user) return null

  const items = NAV.filter(n => n.roles.includes(user.role))

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-56 bg-[var(--sidebar-bg)] flex flex-col overflow-y-auto z-40">
      <nav className="flex-1 px-2 py-3">
        {items.map((item, idx) => {
          const active = pathname === item.href || (item.href !== '/admin' && item.href !== '/org' && item.href !== '/manager' && item.href !== '/auditor' && item.href !== '/govt' && pathname.startsWith(item.href))
          const showSection = item.section && (idx === 0 || items[idx - 1]?.section !== item.section)
          return (
            <div key={item.href}>
              {showSection && (
                <div className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-600 px-3 pt-4 pb-1 first:pt-2">
                  {item.section}
                </div>
              )}
              <Link
                href={item.href}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                  active
                    ? 'bg-amber-400/15 text-amber-400 border-l-2 border-amber-400 pl-[10px]'
                    : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 border-l-2 border-transparent pl-[10px]'
                )}
              >
                <span className="text-sm leading-none w-4 text-center shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </Link>
            </div>
          )
        })}
      </nav>
      <div className="px-3 py-4 border-t border-slate-700/50">
        <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Powered by</div>
        <div className="text-xs text-amber-400 font-semibold">FireShield AI™</div>
        <div className="text-[10px] text-slate-600 mt-0.5">NBC 2016 · BIS · PESO · State Rules</div>
      </div>
    </aside>
  )
}
