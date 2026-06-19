'use client'
import { useState, useRef, useEffect } from 'react'
import { MessageSquare, X, Send, Sparkles, ChevronDown } from 'lucide-react'

interface Message { role: 'user' | 'assistant'; text: string; time: string }

const SUGGESTIONS = [
  'What is my facility compliance score?',
  'Show me overdue CAPAs',
  'When does my NOC expire?',
  'Summarise last audit findings',
]

const BOT_RESPONSES: Record<string, string> = {
  'compliance': 'Your facility **Prestige Tech Tower** has a compliance score of **84%** against NBC 2016 standards. The weakest section is **G — Building Services** at 63%. I recommend prioritising the smoke ventilation and emergency power backup findings.',
  'capa': 'You have **14 open corrective actions** across 2 facilities. **3 are overdue** — the most critical is the Server Room smoke detector offline issue (due 10 Jun 2026). Do you want me to generate a CAPA status report?',
  'noc': 'Your NOC for **Prestige Tech Tower** is valid until **14 March 2027** (268 days remaining). However, **Koramangala Business Hub** NOC expired on 31 May 2026 — 19 days ago. Immediate renewal is required to avoid regulatory penalties.',
  'audit': 'The last audit (**A-2026-014**) at Prestige Tech Tower on 14 Jun 2026 scored **84%** with **3 findings**: 1 in Building Services (smoke ventilation fault), 1 documentation issue (emergency drill records missing), and 1 equipment issue (exit sign lamp). All 3 CAPAs have been raised.',
  'default': 'I can help you with compliance scores, CAPA tracking, NOC status, audit findings, and equipment health. Try asking me about a specific area or use one of the quick suggestions above.',
}

function getBotResponse(msg: string): string {
  const lower = msg.toLowerCase()
  if (lower.includes('capa') || lower.includes('corrective') || lower.includes('overdue') || lower.includes('finding')) return BOT_RESPONSES.capa
  if (lower.includes('noc') || lower.includes('certificate') || lower.includes('expire')) return BOT_RESPONSES.noc
  if (lower.includes('compliance') || lower.includes('score') || lower.includes('nbc')) return BOT_RESPONSES.compliance
  if (lower.includes('audit') || lower.includes('last') || lower.includes('summar')) return BOT_RESPONSES.audit
  return BOT_RESPONSES.default
}

function formatTime() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}

function renderText(text: string) {
  return text.split('**').map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="text-[var(--text)]">{part}</strong> : <span key={i}>{part}</span>
  )
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: 'Hi! I\'m your FireShield AI assistant. I can answer questions about compliance, audits, CAPAs, and NOC status. How can I help?', time: formatTime() }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const send = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { role: 'user', text: text.trim(), time: formatTime() }
    setMessages(m => [...m, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(m => [...m, { role: 'assistant', text: getBotResponse(text), time: formatTime() }])
    }, 900 + Math.random() * 600)
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-amber-400 text-black shadow-lg flex items-center justify-center hover:bg-amber-300 transition-colors"
        title="FireShield AI Assistant"
      >
        {open ? <X size={20} /> : <MessageSquare size={20} />}
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold">1</span>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-80 bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-2xl flex flex-col" style={{ height: 460 }}>
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)] rounded-t-2xl bg-amber-400">
            <Sparkles size={16} className="text-black" />
            <div>
              <div className="text-sm font-bold text-black">FireShield AI</div>
              <div className="text-xs text-black/70">Compliance Assistant</div>
            </div>
            <button onClick={() => setOpen(false)} className="ml-auto text-black/70 hover:text-black"><X size={16} /></button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${m.role === 'user' ? 'bg-amber-400 text-black' : 'bg-[var(--bg)] text-[var(--text-muted)] border border-[var(--border)]'}`}>
                  {m.role === 'assistant' ? renderText(m.text) : m.text}
                </div>
                <span className="text-[10px] text-[var(--text-muted)] mt-0.5 px-1">{m.time}</span>
              </div>
            ))}
            {typing && (
              <div className="flex items-start">
                <div className="bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-xs flex gap-1">
                  <span className="w-1.5 h-1.5 bg-[var(--text-muted)] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-[var(--text-muted)] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-[var(--text-muted)] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions (only show if ≤1 message) */}
          {messages.length <= 1 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map(s => (
                <button key={s} onClick={() => send(s)}
                  className="text-[10px] border border-[var(--border)] text-[var(--text-muted)] rounded-full px-2 py-1 hover:border-amber-400 hover:text-amber-400 transition-colors">
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex gap-2 p-3 border-t border-[var(--border)]">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send(input)}
              placeholder="Ask about compliance, CAPAs…"
              className="flex-1 bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-400 placeholder:text-[var(--text-muted)]"
            />
            <button onClick={() => send(input)} disabled={!input.trim() || typing}
              className="w-8 h-8 rounded-lg bg-amber-400 text-black flex items-center justify-center hover:bg-amber-300 disabled:opacity-50 transition-colors">
              <Send size={13} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
