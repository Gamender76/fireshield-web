'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { Building2, MapPin, AlertTriangle, CheckCircle, Clock, Flame, Droplets, Wind, Zap, Shield, FileText, ChevronRight, Eye, Activity } from 'lucide-react'
import ScoreRing from '@/components/ui/ScoreRing'
import Badge from '@/components/ui/Badge'

const FLOORS = [
  { id: 'B1', label: 'Basement 1', zones: ['Parking A', 'Parking B', 'Pump Room', 'Electrical Room'] },
  { id: 'GF', label: 'Ground Floor', zones: ['Main Lobby', 'Reception', 'Security Desk', 'Retail A', 'Retail B'] },
  { id: 'F1', label: 'Floor 1', zones: ['Office Wing A', 'Conference Hall', 'Pantry', 'Restrooms'] },
  { id: 'F2', label: 'Floor 2', zones: ['Office Wing B', 'Server Room', 'MD Office', 'Board Room'] },
  { id: 'F3', label: 'Floor 3', zones: ['Open Office', 'Training Room', 'HR Department', 'Finance Dept'] },
  { id: 'RF', label: 'Rooftop', zones: ['Terrace', 'AC Plant Room', 'Overhead Tank', 'Telecom Equipment'] },
]

const ZONE_STATUS: Record<string, 'OK' | 'WARNING' | 'FAULT' | 'CRITICAL'> = {
  'Parking A': 'OK', 'Parking B': 'WARNING', 'Pump Room': 'OK', 'Electrical Room': 'FAULT',
  'Main Lobby': 'OK', 'Reception': 'OK', 'Security Desk': 'OK', 'Retail A': 'OK', 'Retail B': 'WARNING',
  'Office Wing A': 'OK', 'Conference Hall': 'OK', 'Pantry': 'OK', 'Restrooms': 'OK',
  'Office Wing B': 'OK', 'Server Room': 'CRITICAL', 'MD Office': 'OK', 'Board Room': 'OK',
  'Open Office': 'OK', 'Training Room': 'OK', 'HR Department': 'OK', 'Finance Dept': 'WARNING',
  'Terrace': 'OK', 'AC Plant Room': 'OK', 'Overhead Tank': 'OK', 'Telecom Equipment': 'OK',
}

const SYSTEMS = [
  { name: 'Fire Detection & Alarm', icon: Flame, status: 'Operational', coverage: 94, color: 'text-green-400' },
  { name: 'Sprinkler System', icon: Droplets, status: 'Operational', coverage: 88, color: 'text-blue-400' },
  { name: 'Smoke Ventilation', icon: Wind, status: 'Partial Fault', coverage: 72, color: 'text-amber-400' },
  { name: 'Emergency Lighting', icon: Zap, status: 'Operational', coverage: 100, color: 'text-green-400' },
  { name: 'Access Control', icon: Shield, status: 'Operational', coverage: 96, color: 'text-green-400' },
  { name: 'CCTV Surveillance', icon: Eye, status: 'Operational', coverage: 91, color: 'text-green-400' },
]

const RECENT_ALERTS = [
  { time: '09:14', zone: 'Server Room', type: 'CRITICAL', msg: 'Temperature sensor above threshold — 42°C detected' },
  { time: '08:52', zone: 'Electrical Room', type: 'FAULT', msg: 'Smoke detector offline — last ping 6h ago' },
  { time: 'Yesterday', zone: 'Parking B', type: 'WARNING', msg: 'Exit sign lamp replacement overdue' },
  { time: 'Yesterday', zone: 'Retail B', type: 'WARNING', msg: 'Fire extinguisher inspection due in 7 days' },
  { time: '2d ago', zone: 'Finance Dept', type: 'WARNING', msg: 'Suppression system pressure low — 8.2 bar vs 10 bar spec' },
]

const statusColor: Record<string, string> = {
  OK: 'bg-green-500',
  WARNING: 'bg-amber-400',
  FAULT: 'bg-orange-500',
  CRITICAL: 'bg-red-500',
}

const statusBadge: Record<string, string> = {
  OK: 'green',
  WARNING: 'amber',
  FAULT: 'red',
  CRITICAL: 'red',
}

export default function FacilityDetailPage() {
  const [activeFloor, setActiveFloor] = useState('F2')
  const [selectedZone, setSelectedZone] = useState<string | null>('Server Room')

  const floor = FLOORS.find(f => f.id === activeFloor)!
  const zone = selectedZone
  const zoneStatus = zone ? ZONE_STATUS[zone] : null

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-[var(--text-muted)] mb-1">
              <span>Phoenix Group</span><ChevronRight size={14} /><span>Facilities</span><ChevronRight size={14} /><span className="text-[var(--text)]">Prestige Tech Tower</span>
            </div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Prestige Tech Tower</h1>
            <div className="flex items-center gap-3 mt-1 text-sm text-[var(--text-muted)]">
              <span className="flex items-center gap-1"><MapPin size={13} />Whitefield, Bengaluru</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Building2 size={13} />B+G+3 floors, 42,000 sq ft</span>
              <span>•</span>
              <span>Occupancy: 850 persons</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-outline text-sm">Download Report</button>
            <button className="btn btn-primary text-sm">Schedule Audit</button>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Fire Risk Index', value: '78', sub: 'Medium Risk', color: 'amber' },
            { label: 'Compliance Score', value: '84%', sub: 'NBC 2016', color: 'green' },
            { label: 'Open Findings', value: '3', sub: '1 critical', color: 'red' },
            { label: 'NOC Status', value: 'Valid', sub: 'Expires Mar 2027', color: 'green' },
          ].map(k => (
            <div key={k.label} className={`card border-l-4 ${k.color === 'green' ? 'border-green-500' : k.color === 'amber' ? 'border-amber-400' : 'border-red-500'}`}>
              <div className="text-2xl font-bold text-[var(--text)]">{k.value}</div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">{k.label}</div>
              <div className={`text-xs font-medium mt-1 ${k.color === 'green' ? 'text-green-400' : k.color === 'amber' ? 'text-amber-400' : 'text-red-400'}`}>{k.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Floor Plan Viewer */}
          <div className="col-span-2 card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[var(--text)]">Floor Plan — Zone Status</h2>
              <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                {['OK','WARNING','FAULT','CRITICAL'].map(s => (
                  <span key={s} className="flex items-center gap-1">
                    <span className={`w-2 h-2 rounded-full ${statusColor[s]}`} />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Floor selector */}
            <div className="flex gap-1 mb-4 border-b border-[var(--border)] pb-3">
              {FLOORS.map(f => (
                <button
                  key={f.id}
                  onClick={() => { setActiveFloor(f.id); setSelectedZone(null) }}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${activeFloor === f.id ? 'bg-amber-400 text-black' : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--border)]'}`}
                >
                  {f.id}
                </button>
              ))}
            </div>

            {/* Zone grid */}
            <div className="grid grid-cols-2 gap-3">
              {floor.zones.map(z => {
                const st = ZONE_STATUS[z]
                return (
                  <button
                    key={z}
                    onClick={() => setSelectedZone(z)}
                    className={`p-3 rounded-lg border text-left transition-all ${selectedZone === z ? 'border-amber-400 bg-amber-400/10' : 'border-[var(--border)] hover:border-[var(--text-muted)]'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[var(--text)]">{z}</span>
                      <span className={`w-2.5 h-2.5 rounded-full ${statusColor[st]}`} />
                    </div>
                    <div className={`text-xs mt-1 font-medium ${st === 'OK' ? 'text-green-400' : st === 'WARNING' ? 'text-amber-400' : st === 'FAULT' ? 'text-orange-400' : 'text-red-400'}`}>{st}</div>
                  </button>
                )
              })}
            </div>

            {/* Selected zone detail */}
            {selectedZone && zoneStatus && (
              <div className={`mt-4 p-4 rounded-lg border ${zoneStatus === 'CRITICAL' ? 'border-red-500 bg-red-500/10' : zoneStatus === 'FAULT' ? 'border-orange-500 bg-orange-500/10' : zoneStatus === 'WARNING' ? 'border-amber-400 bg-amber-400/10' : 'border-green-500 bg-green-500/10'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-[var(--text)]">{selectedZone}</span>
                  <Badge status={zoneStatus} />
                </div>
                <div className="grid grid-cols-3 gap-3 text-xs text-[var(--text-muted)]">
                  <div>Detectors: <span className="text-[var(--text)]">{zoneStatus === 'FAULT' ? 'Offline' : 'Online'}</span></div>
                  <div>Last Checked: <span className="text-[var(--text)]">{zoneStatus === 'FAULT' ? '6h ago' : '4 min ago'}</span></div>
                  <div>Suppression: <span className="text-[var(--text)]">{zoneStatus === 'CRITICAL' ? 'Low pressure' : 'Ready'}</span></div>
                </div>
                {(zoneStatus === 'CRITICAL' || zoneStatus === 'FAULT') && (
                  <div className="mt-3 flex gap-2">
                    <button className="btn btn-danger text-xs py-1">Raise Urgent Finding</button>
                    <button className="btn btn-outline text-xs py-1">Notify Team</button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right panel */}
          <div className="space-y-4">
            {/* Score Ring */}
            <div className="card flex flex-col items-center py-4">
              <ScoreRing score={84} size={96} />
              <div className="text-sm font-semibold text-[var(--text)] mt-2">Compliance Score</div>
              <div className="text-xs text-[var(--text-muted)]">NBC 2016 • Last audit 14 Jun 2026</div>
            </div>

            {/* Systems */}
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-3 text-sm">Fire Safety Systems</h3>
              <div className="space-y-3">
                {SYSTEMS.map(s => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <s.icon size={13} className={s.color} />
                        <span className="text-xs text-[var(--text)]">{s.name}</span>
                      </div>
                      <span className={`text-xs font-medium ${s.color}`}>{s.coverage}%</span>
                    </div>
                    <div className="w-full bg-[var(--border)] rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${s.coverage >= 90 ? 'bg-green-500' : s.coverage >= 75 ? 'bg-amber-400' : 'bg-red-500'}`} style={{ width: `${s.coverage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Alerts */}
            <div className="card">
              <h3 className="font-semibold text-[var(--text)] mb-3 text-sm flex items-center gap-2">
                <Activity size={14} className="text-amber-400" />Recent Alerts
              </h3>
              <div className="space-y-2">
                {RECENT_ALERTS.map((a, i) => (
                  <div key={i} className="flex gap-2 text-xs">
                    <span className="text-[var(--text-muted)] w-16 shrink-0">{a.time}</span>
                    <div>
                      <span className={`font-medium ${a.type === 'CRITICAL' ? 'text-red-400' : a.type === 'FAULT' ? 'text-orange-400' : 'text-amber-400'}`}>{a.zone}</span>
                      <div className="text-[var(--text-muted)]">{a.msg}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
