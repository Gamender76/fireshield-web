'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'

const EVENTS: Record<string, { label:string, type:string }[]> = {
  '2026-06-19': [{ label:'Pre-audit site visit — Phoenix Pune', type:'SITE_VISIT' }],
  '2026-06-20': [{ label:'Audit execution — Phoenix Marketcity Bengaluru', type:'EXECUTION' }],
  '2026-06-23': [{ label:'Finding review — Mall of Asia', type:'REVIEW' }],
  '2026-06-24': [{ label:'Report submission — AUD-202606-1096', type:'SUBMISSION' }],
  '2026-06-25': [{ label:'NOC Renewal Audit — Palladium Mumbai', type:'EXECUTION' }],
  '2026-06-27': [{ label:'Evidence collection — Citadel Indore', type:'SITE_VISIT' }],
  '2026-06-30': [{ label:'Quarterly report submission', type:'SUBMISSION' }],
  '2026-07-01': [{ label:'New audit briefing — Apollo Chennai', type:'REVIEW' }],
  '2026-07-05': [{ label:'Annual Audit — Infosys Mysuru', type:'EXECUTION' }],
  '2026-07-08': [{ label:'CAPA verification — Phoenix Bengaluru', type:'REVIEW' }],
}

const TYPE_COLOR: Record<string,string> = {
  EXECUTION:'bg-amber-400 text-slate-900', SITE_VISIT:'bg-blue-500 text-white',
  REVIEW:'bg-purple-500 text-white', SUBMISSION:'bg-green-500 text-white'
}

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

export default function CalendarPage() {
  const today = new Date(2026, 5, 19) // June 19 2026
  const [current, setCurrent] = useState({ year:2026, month:5 })
  const [selected, setSelected] = useState<string|null>('2026-06-19')

  const firstDay = new Date(current.year, current.month, 1).getDay()
  const daysInMonth = new Date(current.year, current.month+1, 0).getDate()
  const cells: (number|null)[] = [...Array(firstDay).fill(null), ...Array.from({length:daysInMonth},(_,i)=>i+1)]

  const fmt = (d: number) => `${current.year}-${String(current.month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`
  const selectedEvents = selected ? (EVENTS[selected] ?? []) : []

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">Audit Calendar</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Priya Nair · Scheduled audits, visits, and submissions</p>
        </div>
        <div className="flex gap-2 text-xs">
          {Object.entries(TYPE_COLOR).map(([type, cls]) => (
            <span key={type} className={`px-2 py-1 rounded-full font-medium ${cls}`}>{type.replace('_',' ')}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <button onClick={()=>setCurrent(c=>({...c,month:c.month===0?11:c.month-1,year:c.month===0?c.year-1:c.year}))}
              className="p-1.5 hover:bg-slate-100 rounded-lg"><ChevronLeft size={16}/></button>
            <h2 className="font-semibold text-[var(--text)]">{MONTHS[current.month]} {current.year}</h2>
            <button onClick={()=>setCurrent(c=>({...c,month:c.month===11?0:c.month+1,year:c.month===11?c.year+1:c.year}))}
              className="p-1.5 hover:bg-slate-100 rounded-lg"><ChevronRight size={16}/></button>
          </div>

          <div className="grid grid-cols-7 mb-2">
            {DAYS.map(d=><div key={d} className="text-center text-xs font-semibold text-[var(--text-muted)] py-2">{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((day, i) => {
              if (!day) return <div key={i}/>
              const key = fmt(day)
              const events = EVENTS[key] ?? []
              const isToday = key === '2026-06-19'
              const isSelected = key === selected
              return (
                <div key={i} onClick={()=>setSelected(key)}
                  className={clsx('min-h-[72px] p-1 rounded-lg cursor-pointer border transition-colors',
                    isSelected ? 'border-amber-400 bg-amber-50' : 'border-transparent hover:bg-slate-50',
                  )}>
                  <div className={clsx('w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium mb-1',
                    isToday ? 'bg-amber-400 text-slate-900' : 'text-[var(--text)]'
                  )}>{day}</div>
                  <div className="space-y-0.5">
                    {events.slice(0,2).map((ev,ei)=>(
                      <div key={ei} className={clsx('text-[9px] px-1 py-0.5 rounded truncate font-medium', TYPE_COLOR[ev.type])}>
                        {ev.label.split('—')[0].trim()}
                      </div>
                    ))}
                    {events.length > 2 && <div className="text-[9px] text-[var(--text-muted)] pl-1">+{events.length-2} more</div>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Day detail */}
        <div className="card">
          <h3 className="font-semibold text-[var(--text)] mb-4">
            {selected ? new Date(selected+'T00:00').toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'}) : 'Select a date'}
          </h3>
          {selectedEvents.length === 0 ? (
            <div className="text-center py-8 text-[var(--text-muted)]">
              <div className="text-3xl mb-2">📅</div>
              <div className="text-sm">No events scheduled</div>
            </div>
          ) : (
            <div className="space-y-3">
              {selectedEvents.map((ev,i) => (
                <div key={i} className="border border-[var(--border)] rounded-xl p-3">
                  <div className={clsx('text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex mb-2', TYPE_COLOR[ev.type])}>
                    {ev.type.replace('_',' ')}
                  </div>
                  <div className="text-sm font-medium text-[var(--text)]">{ev.label}</div>
                  <div className="flex gap-2 mt-3">
                    <button className="btn btn-primary text-xs flex-1 py-1.5">Open</button>
                    <button className="btn btn-ghost text-xs px-3 py-1.5">Reschedule</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[var(--border)]">
            <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-3">Upcoming</div>
            <div className="space-y-2">
              {Object.entries(EVENTS).filter(([k])=>k>='2026-06-19').slice(0,5).map(([date,evs])=>(
                <div key={date} className="flex gap-3 items-start">
                  <div className="text-xs text-[var(--text-muted)] w-16 shrink-0 mt-0.5">
                    {new Date(date+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'})}
                  </div>
                  <div className="flex-1">
                    {evs.map((ev,i)=>(
                      <div key={i} className="text-xs text-[var(--text)] truncate">{ev.label}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
