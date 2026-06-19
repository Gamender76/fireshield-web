'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { mockFacilities } from '@/lib/data/mockData'
import { useState } from 'react'

const PHOENIX = mockFacilities.filter(f => f.org === 'Phoenix Group')

export default function OrgFacilitiesPage() {
  const [selected, setSelected] = useState<typeof PHOENIX[0]|null>(null)

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[var(--text)]">My Facilities</h1>
          <p className="text-sm text-[var(--text-muted)] mt-0.5">Phoenix Group · {PHOENIX.length} facilities</p>
        </div>
        <button className="btn btn-primary text-sm">+ Add Facility</button>
      </div>

      <div className="flex gap-4">
        <div className="grid grid-cols-1 gap-4 flex-1">
          {PHOENIX.map(f => (
            <div key={f.id} onClick={() => setSelected(f === selected ? null : f)}
              className={`card cursor-pointer transition-all hover:shadow-md ${selected?.id === f.id ? 'border-amber-400 ring-1 ring-amber-400' : ''}`}>
              <div className="flex items-start gap-4">
                <ScoreRing score={f.fri} size={64} strokeWidth={7} label="FRI" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-[var(--text)]">{f.name}</div>
                      <div className="text-sm text-[var(--text-muted)]">{f.city}, {f.state} · {f.type}</div>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <Badge label={f.noc==='Valid'?'VALID':f.noc==='Expiring'?'EXPIRING':'EXPIRED'} size="sm" />
                      <Badge label={f.risk} size="sm" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-3 text-xs">
                    <div><span className="text-[var(--text-muted)]">Area: </span><span className="font-medium">{f.area}</span></div>
                    <div><span className="text-[var(--text-muted)]">Floors: </span><span className="font-medium">{f.floors}F+{f.basements}B</span></div>
                    <div><span className="text-[var(--text-muted)]">Occupancy: </span><span className="font-medium">{f.occupancy.toLocaleString()}</span></div>
                    <div><span className="text-[var(--text-muted)]">NOC Exp: </span><span className="font-medium">{f.nocExpiry}</span></div>
                    <div><span className="text-[var(--text-muted)]">Last Audit: </span><span className="font-medium">{f.lastAudit}</span></div>
                    <div><span className="text-[var(--text-muted)]">Due: </span><span className="font-medium text-orange-600">{f.due}</span></div>
                  </div>
                </div>
              </div>

              {selected?.id === f.id && (
                <div className="mt-4 pt-4 border-t border-[var(--border)] grid grid-cols-2 gap-3">
                  {[
                    { label:'Safety Head', value: f.head },
                    { label:'HSE Coordinator', value: f.coordinator },
                    { label:'Compliance Score', value: `${f.compliance}%` },
                    { label:'Latitude / Longitude', value: `${f.lat}, ${f.lng}` },
                  ].map(item => (
                    <div key={item.label}>
                      <div className="text-xs text-[var(--text-muted)]">{item.label}</div>
                      <div className="text-sm font-medium text-[var(--text)]">{item.value}</div>
                    </div>
                  ))}
                  <div className="col-span-2 flex gap-2 mt-2">
                    <button className="btn btn-primary text-xs flex-1">View Dashboard</button>
                    <button className="btn btn-outline text-xs flex-1">Schedule Audit</button>
                    <button className="btn btn-outline text-xs flex-1">View Documents</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
