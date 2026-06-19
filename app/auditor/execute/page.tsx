'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import Badge from '@/components/ui/Badge'
import { NBC_CHECKLIST, SECTIONS } from '@/lib/data/auditChecklist'
import { useState, useMemo } from 'react'
import { ChevronDown, ChevronRight, AlertTriangle, Camera, MessageSquare, CheckCircle2, XCircle, MinusCircle } from 'lucide-react'
import { useToast } from '@/components/ui/Toast'
import { clsx } from 'clsx'

type Answer = 'YES' | 'NO' | 'NA' | null
type Answers = Record<string, Answer>
type Notes = Record<string, string>

const AUDIT = {
  no: 'AUD-202606-1089',
  facility: 'Phoenix Marketcity Bengaluru',
  type: 'Fire Safety Audit',
  auditor: 'Priya Nair',
  date: '20 Jun 2026',
  totalItems: NBC_CHECKLIST.length,
}

export default function ExecuteAuditPage() {
  const [answers, setAnswers] = useState<Answers>({})
  const [notes, setNotes] = useState<Notes>({})
  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    Object.fromEntries(SECTIONS.map((s, i) => [s, i === 0]))
  )
  const [activeNote, setActiveNote] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const { toast } = useToast()
  const [filterSection, setFilterSection] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')

  const answered = Object.values(answers).filter(Boolean).length
  const yesCount = Object.values(answers).filter(a => a === 'YES').length
  const noCount = Object.values(answers).filter(a => a === 'NO').length
  const progress = Math.round((answered / AUDIT.totalItems) * 100)

  const score = useMemo(() => {
    let earned = 0, max = 0
    NBC_CHECKLIST.forEach(item => {
      const a = answers[item.id]
      if (a === 'YES') { earned += item.weight; max += item.weight }
      else if (a === 'NO') { max += item.weight }
      else if (a === 'NA') { /* excluded */ }
    })
    return max > 0 ? Math.round((earned / max) * 100) : 0
  }, [answers])

  const findings = NBC_CHECKLIST.filter(i => answers[i.id] === 'NO')

  const setAnswer = (id: string, val: Answer) =>
    setAnswers(prev => ({ ...prev, [id]: prev[id] === val ? null : val }))

  const toggleSection = (s: string) =>
    setOpenSections(prev => ({ ...prev, [s]: !prev[s] }))

  const filteredItems = NBC_CHECKLIST.filter(item => {
    if (filterSection !== 'All' && item.section !== filterSection) return false
    if (filterStatus === 'Unanswered' && answers[item.id]) return false
    if (filterStatus === 'Findings' && answers[item.id] !== 'NO') return false
    if (filterStatus === 'Critical' && !item.critical) return false
    return true
  })

  if (submitted) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto text-center py-20">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-green-600" size={40} />
          </div>
          <h1 className="text-2xl font-bold text-[var(--text)] mb-2">Audit Submitted</h1>
          <p className="text-[var(--text-muted)] mb-6">{AUDIT.no} · {AUDIT.facility}</p>
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="card text-center">
              <div className="text-3xl font-bold text-[var(--text)]">{score}%</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">Overall Score</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-green-600">{yesCount}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">Compliant</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-red-600">{noCount}</div>
              <div className="text-xs text-[var(--text-muted)] mt-1">Findings</div>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setSubmitted(false)} className="btn btn-outline">Back to Audit</button>
            <button className="btn btn-primary">Download Report PDF</button>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      {/* Sticky header */}
      <div className="sticky top-14 z-30 bg-[var(--bg)] border-b border-[var(--border)] -mx-6 px-6 py-3 mb-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="font-semibold text-[var(--text)]">{AUDIT.facility}</div>
            <div className="text-xs text-[var(--text-muted)]">{AUDIT.no} · {AUDIT.type} · {AUDIT.date}</div>
          </div>

          {/* Progress bar */}
          <div className="flex-1 max-w-xs">
            <div className="flex justify-between text-xs text-[var(--text-muted)] mb-1">
              <span>{answered}/{AUDIT.totalItems} answered</span>
              <span className="font-semibold">{progress}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full">
              <div className="h-2 rounded-full bg-amber-400 transition-all" style={{ width:`${progress}%` }} />
            </div>
          </div>

          {/* Live score */}
          <div className="text-center shrink-0">
            <div className={clsx('text-2xl font-bold', score>=85?'text-green-600':score>=70?'text-amber-600':'text-red-600')}>{score}%</div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest">Live Score</div>
          </div>

          <div className="flex gap-2 shrink-0">
            <button className="btn btn-outline text-sm">Save Draft</button>
            <button onClick={() => { setSubmitted(true); toast('success', 'Audit Submitted', 'Report sent for government review. You will be notified once approved.') }} disabled={answered < 10} className="btn btn-primary text-sm">Submit Audit</button>
          </div>
        </div>

        {/* Tally */}
        <div className="flex gap-4 mt-2 text-xs">
          <span className="text-green-600 font-medium">✓ {yesCount} Compliant</span>
          <span className="text-red-600 font-medium">✗ {noCount} Findings</span>
          <span className="text-slate-400">{AUDIT.totalItems - answered} Remaining</span>
          {findings.filter(f => f.critical).length > 0 && (
            <span className="text-red-700 font-semibold flex items-center gap-1">
              <AlertTriangle size={11} /> {findings.filter(f => f.critical).length} Critical
            </span>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <select value={filterSection} onChange={e => setFilterSection(e.target.value)}
          className="border border-[var(--border)] rounded-lg px-3 py-1.5 text-sm bg-transparent focus:outline-none">
          <option value="All">All Sections</option>
          {SECTIONS.map(s => <option key={s}>{s}</option>)}
        </select>
        {['All','Unanswered','Findings','Critical'].map(f => (
          <button key={f} onClick={() => setFilterStatus(f)}
            className={clsx('px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors',
              filterStatus === f ? 'bg-amber-400 border-amber-400 text-slate-900' : 'border-[var(--border)] text-[var(--text-muted)] hover:bg-slate-50'
            )}>{f}</button>
        ))}
      </div>

      {/* Checklist by section */}
      <div className="space-y-3">
        {SECTIONS.filter(s => filterSection === 'All' || s === filterSection).map(section => {
          const items = filteredItems.filter(i => i.section === section)
          if (items.length === 0) return null
          const sectionAnswered = NBC_CHECKLIST.filter(i => i.section === section && answers[i.id]).length
          const sectionTotal = NBC_CHECKLIST.filter(i => i.section === section).length
          const sectionFindings = NBC_CHECKLIST.filter(i => i.section === section && answers[i.id] === 'NO').length
          const isOpen = openSections[section]

          return (
            <div key={section} className="card p-0 overflow-hidden">
              {/* Section header */}
              <button
                onClick={() => toggleSection(section)}
                className="w-full flex items-center gap-3 px-5 py-4 hover:bg-slate-50 text-left"
              >
                {isOpen ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
                <span className="font-semibold text-[var(--text)] flex-1">{section}</span>
                <div className="flex items-center gap-3 text-xs">
                  {sectionFindings > 0 && (
                    <span className="flex items-center gap-1 text-red-600 font-medium">
                      <XCircle size={12} /> {sectionFindings} findings
                    </span>
                  )}
                  <span className="text-[var(--text-muted)]">{sectionAnswered}/{sectionTotal}</span>
                  <div className="w-20 h-1.5 bg-slate-100 rounded-full">
                    <div className="h-1.5 rounded-full bg-amber-400" style={{ width:`${(sectionAnswered/sectionTotal)*100}%` }} />
                  </div>
                </div>
              </button>

              {/* Items */}
              {isOpen && (
                <div className="divide-y divide-[var(--border)]">
                  {items.map((item, idx) => {
                    const ans = answers[item.id]
                    const hasNote = !!notes[item.id]
                    return (
                      <div key={item.id} className={clsx('px-5 py-4',
                        ans === 'NO' && 'bg-red-50',
                        ans === 'YES' && 'bg-green-50/40',
                      )}>
                        <div className="flex items-start gap-3">
                          {/* Item number */}
                          <span className="text-xs text-[var(--text-muted)] mt-1 w-6 shrink-0 font-mono">{idx+1}</span>

                          {/* Requirement */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start gap-2 mb-1">
                              {item.critical && <span className="text-[10px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5">CRITICAL</span>}
                              <span className="text-sm text-[var(--text)] leading-relaxed">{item.requirement}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                              <span className="font-mono">{item.clause}</span>
                              <span>Weight: {item.weight}</span>
                              {item.guidance && <span className="text-blue-500 italic truncate max-w-xs">💡 {item.guidance}</span>}
                            </div>

                            {/* Note */}
                            {(activeNote === item.id || hasNote) && (
                              <textarea
                                value={notes[item.id] ?? ''}
                                onChange={e => setNotes(prev => ({ ...prev, [item.id]: e.target.value }))}
                                onBlur={() => !notes[item.id] && setActiveNote(null)}
                                placeholder="Add observation or evidence reference…"
                                rows={2}
                                className="mt-2 w-full border border-[var(--border)] rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:border-amber-400"
                              />
                            )}
                          </div>

                          {/* Answer buttons */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => setActiveNote(activeNote === item.id ? null : item.id)}
                              className={clsx('p-1.5 rounded-lg transition-colors',
                                hasNote ? 'text-blue-600 bg-blue-50' : 'text-slate-300 hover:text-slate-500 hover:bg-slate-50'
                              )}
                            ><MessageSquare size={14} /></button>
                            <button className="p-1.5 rounded-lg text-slate-300 hover:text-slate-500 hover:bg-slate-50">
                              <Camera size={14} />
                            </button>

                            <div className="flex rounded-lg border border-[var(--border)] overflow-hidden ml-1">
                              {(['YES','NO','NA'] as Answer[]).map(opt => (
                                <button
                                  key={opt!}
                                  onClick={() => setAnswer(item.id, opt)}
                                  className={clsx('px-3 py-1.5 text-xs font-semibold transition-colors border-r border-[var(--border)] last:border-0',
                                    ans === opt && opt === 'YES' && 'bg-green-500 text-white',
                                    ans === opt && opt === 'NO' && 'bg-red-500 text-white',
                                    ans === opt && opt === 'NA' && 'bg-slate-400 text-white',
                                    ans !== opt && 'bg-white text-[var(--text-muted)] hover:bg-slate-50',
                                  )}
                                >{opt}</button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Findings summary */}
      {findings.length > 0 && (
        <div className="mt-6 card border-l-4 border-l-red-500">
          <h3 className="font-semibold text-red-700 mb-3 flex items-center gap-2">
            <AlertTriangle size={16} /> {findings.length} Findings to be Raised as CAPAs
          </h3>
          <div className="space-y-2">
            {findings.map(f => (
              <div key={f.id} className="flex items-start gap-3 text-sm">
                <span className="font-mono text-[10px] text-red-600 bg-red-100 px-1.5 py-0.5 rounded mt-0.5">{f.clause}</span>
                <span className="text-[var(--text)]">{f.requirement}</span>
                {f.critical && <Badge label="CRITICAL" size="sm" />}
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
