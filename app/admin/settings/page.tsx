'use client'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { useState } from 'react'
import { Settings, Bell, Shield, Database, Mail, Globe, Save, Check } from 'lucide-react'

const TABS = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'integrations', label: 'Integrations', icon: Globe },
  { id: 'data', label: 'Data & Storage', icon: Database },
]

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange} className={`relative inline-flex w-10 h-5 rounded-full transition-colors ${checked ? 'bg-amber-400' : 'bg-[var(--border)]'}`}>
      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
    </button>
  )
}

export default function AdminSettingsPage() {
  const [tab, setTab] = useState('general')
  const [saved, setSaved] = useState(false)
  const [notifs, setNotifs] = useState({ email: true, sms: false, push: true, weeklyDigest: true, auditReminder: true, nocExpiry: true, capaOverdue: true })
  const [security, setSecurity] = useState({ mfa: true, sso: false, auditLog: true, sessionTimeout: '8' })
  const [general, setGeneral] = useState({ platformName: 'FireShield AI', timezone: 'Asia/Kolkata', dateFormat: 'DD MMM YYYY', language: 'English (India)', supportEmail: 'support@fireshield.ai' })

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text)]">Platform Settings</h1>
            <p className="text-sm text-[var(--text-muted)] mt-0.5">Configure platform-wide defaults, notifications, and integrations</p>
          </div>
          <button onClick={handleSave} className={`btn ${saved ? 'btn-outline' : 'btn-primary'} text-sm flex items-center gap-2`}>
            {saved ? <><Check size={14} />Saved</> : <><Save size={14} />Save Changes</>}
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar nav */}
          <div className="w-48 shrink-0">
            <div className="space-y-1">
              {TABS.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${tab === t.id ? 'bg-amber-400/10 text-amber-400' : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]'}`}>
                  <t.icon size={15} />{t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            {tab === 'general' && (
              <div className="card space-y-5">
                <h2 className="font-semibold text-[var(--text)]">General Settings</h2>
                <div className="grid grid-cols-2 gap-5">
                  {[
                    { label: 'Platform Name', key: 'platformName', type: 'text' },
                    { label: 'Support Email', key: 'supportEmail', type: 'email' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="text-xs text-[var(--text-muted)] block mb-1">{f.label}</label>
                      <input type={f.type} value={(general as any)[f.key]}
                        onChange={e => setGeneral(g => ({ ...g, [f.key]: e.target.value }))}
                        className="w-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400" />
                    </div>
                  ))}
                  <div>
                    <label className="text-xs text-[var(--text-muted)] block mb-1">Timezone</label>
                    <select value={general.timezone} onChange={e => setGeneral(g => ({ ...g, timezone: e.target.value }))}
                      className="w-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none">
                      <option>Asia/Kolkata</option><option>UTC</option><option>Asia/Dubai</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-[var(--text-muted)] block mb-1">Date Format</label>
                    <select value={general.dateFormat} onChange={e => setGeneral(g => ({ ...g, dateFormat: e.target.value }))}
                      className="w-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none">
                      <option>DD MMM YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-[var(--text-muted)] block mb-1">Language</label>
                    <select value={general.language} onChange={e => setGeneral(g => ({ ...g, language: e.target.value }))}
                      className="w-full border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none">
                      <option>English (India)</option><option>Hindi</option><option>Kannada</option>
                    </select>
                  </div>
                </div>
                <div className="pt-4 border-t border-[var(--border)]">
                  <h3 className="text-sm font-semibold text-[var(--text)] mb-3">Audit Configuration</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {[
                      { label: 'Default Audit Frequency', value: 'Quarterly' },
                      { label: 'Passing Score Threshold', value: '70%' },
                      { label: 'CAPA Default SLA', value: '30 days' },
                      { label: 'NOC Expiry Warning (days)', value: '90 days' },
                    ].map(s => (
                      <div key={s.label} className="flex justify-between items-center py-2 border-b border-[var(--border)]">
                        <span className="text-[var(--text-muted)]">{s.label}</span>
                        <span className="font-medium text-[var(--text)] bg-[var(--bg)] border border-[var(--border)] px-2 py-0.5 rounded text-xs">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'notifications' && (
              <div className="card space-y-5">
                <h2 className="font-semibold text-[var(--text)]">Notification Preferences</h2>
                <div className="space-y-4">
                  <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Channels</h3>
                  {[
                    { key: 'email', label: 'Email Notifications', desc: 'Send alerts and reports via email' },
                    { key: 'sms', label: 'SMS Alerts', desc: 'Critical alerts via SMS (additional charges may apply)' },
                    { key: 'push', label: 'In-App Notifications', desc: 'Browser push notifications for real-time alerts' },
                  ].map(n => (
                    <div key={n.key} className="flex items-center justify-between py-3 border-b border-[var(--border)]">
                      <div>
                        <div className="text-sm font-medium text-[var(--text)]">{n.label}</div>
                        <div className="text-xs text-[var(--text-muted)]">{n.desc}</div>
                      </div>
                      <Toggle checked={(notifs as any)[n.key]} onChange={() => setNotifs(p => ({ ...p, [n.key]: !(p as any)[n.key] }))} />
                    </div>
                  ))}
                  <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pt-2">Alert Types</h3>
                  {[
                    { key: 'weeklyDigest', label: 'Weekly Summary Digest', desc: 'Platform-wide summary every Monday morning' },
                    { key: 'auditReminder', label: 'Upcoming Audit Reminders', desc: '7 days before scheduled audit' },
                    { key: 'nocExpiry', label: 'NOC Expiry Warnings', desc: '90, 30, and 7 days before expiry' },
                    { key: 'capaOverdue', label: 'Overdue CAPA Alerts', desc: 'Daily alert for overdue corrective actions' },
                  ].map(n => (
                    <div key={n.key} className="flex items-center justify-between py-3 border-b border-[var(--border)]">
                      <div>
                        <div className="text-sm font-medium text-[var(--text)]">{n.label}</div>
                        <div className="text-xs text-[var(--text-muted)]">{n.desc}</div>
                      </div>
                      <Toggle checked={(notifs as any)[n.key]} onChange={() => setNotifs(p => ({ ...p, [n.key]: !(p as any)[n.key] }))} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'security' && (
              <div className="card space-y-5">
                <h2 className="font-semibold text-[var(--text)]">Security Settings</h2>
                <div className="space-y-4">
                  {[
                    { key: 'mfa', label: 'Multi-Factor Authentication', desc: 'Require MFA for all admin and auditor accounts' },
                    { key: 'sso', label: 'Single Sign-On (SSO)', desc: 'Enable Azure AD / Google Workspace SSO' },
                    { key: 'auditLog', label: 'Audit Trail', desc: 'Log all user actions and data access events' },
                  ].map(s => (
                    <div key={s.key} className="flex items-center justify-between py-3 border-b border-[var(--border)]">
                      <div>
                        <div className="text-sm font-medium text-[var(--text)]">{s.label}</div>
                        <div className="text-xs text-[var(--text-muted)]">{s.desc}</div>
                      </div>
                      <Toggle checked={(security as any)[s.key]} onChange={() => setSecurity(p => ({ ...p, [s.key]: !(p as any)[s.key] }))} />
                    </div>
                  ))}
                  <div className="py-3">
                    <label className="text-sm font-medium text-[var(--text)] block mb-1">Session Timeout</label>
                    <div className="text-xs text-[var(--text-muted)] mb-2">Auto-logout after this many hours of inactivity</div>
                    <select value={security.sessionTimeout} onChange={e => setSecurity(s => ({ ...s, sessionTimeout: e.target.value }))}
                      className="border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] rounded-lg px-3 py-2 text-sm focus:outline-none w-40">
                      {['1', '2', '4', '8', '12', '24'].map(v => <option key={v} value={v}>{v} hour{v !== '1' ? 's' : ''}</option>)}
                    </select>
                  </div>
                  <div className="bg-amber-400/10 border border-amber-400/20 rounded-lg p-4 mt-2">
                    <div className="text-sm font-semibold text-amber-400 mb-1">Password Policy</div>
                    <ul className="text-xs text-[var(--text-muted)] space-y-1">
                      <li>• Minimum 10 characters with uppercase, number, and special character</li>
                      <li>• Password rotation every 90 days</li>
                      <li>• Last 5 passwords cannot be reused</li>
                      <li>• Account locked after 5 failed attempts</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {tab === 'integrations' && (
              <div className="card space-y-4">
                <h2 className="font-semibold text-[var(--text)]">Integrations</h2>
                {[
                  { name: 'Microsoft Azure AD', desc: 'SSO and user directory sync', status: 'Not Connected', color: 'gray' },
                  { name: 'Google Workspace', desc: 'SSO and calendar sync for audit scheduling', status: 'Not Connected', color: 'gray' },
                  { name: 'SendGrid', desc: 'Transactional email delivery for alerts and reports', status: 'Connected', color: 'green' },
                  { name: 'Twilio SMS', desc: 'SMS alerts for critical fire safety events', status: 'Not Connected', color: 'gray' },
                  { name: 'AWS S3', desc: 'Document vault storage and backup', status: 'Connected', color: 'green' },
                  { name: 'Razorpay', desc: 'Subscription billing and invoice management', status: 'Connected', color: 'green' },
                  { name: 'Power BI', desc: 'Advanced analytics and custom dashboards', status: 'Not Connected', color: 'gray' },
                ].map(i => (
                  <div key={i.name} className="flex items-center justify-between py-3 border-b border-[var(--border)]">
                    <div>
                      <div className="text-sm font-semibold text-[var(--text)]">{i.name}</div>
                      <div className="text-xs text-[var(--text-muted)]">{i.desc}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-medium ${i.color === 'green' ? 'text-green-400' : 'text-[var(--text-muted)]'}`}>{i.status}</span>
                      <button className={`btn text-xs py-1 ${i.status === 'Connected' ? 'btn-outline' : 'btn-primary'}`}>{i.status === 'Connected' ? 'Configure' : 'Connect'}</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'data' && (
              <div className="card space-y-5">
                <h2 className="font-semibold text-[var(--text)]">Data & Storage</h2>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Storage Used', value: '18.4 GB', sub: 'of 100 GB plan', color: 'blue' },
                    { label: 'Total Documents', value: '1,247', sub: 'Across all orgs', color: 'blue' },
                    { label: 'Last Backup', value: '19 Jun 2026', sub: '02:00 IST', color: 'green' },
                  ].map(s => (
                    <div key={s.label} className={`card border-l-4 ${s.color === 'green' ? 'border-green-500' : 'border-blue-500'}`}>
                      <div className="text-2xl font-bold text-[var(--text)]">{s.value}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{s.label}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{s.sub}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mb-1"><span>Storage usage</span><span>18.4 / 100 GB</span></div>
                  <div className="w-full bg-[var(--border)] rounded-full h-2">
                    <div className="h-2 rounded-full bg-blue-500" style={{ width: '18.4%' }} />
                  </div>
                </div>
                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-semibold text-[var(--text)]">Data Retention Policy</h3>
                  {[
                    { label: 'Audit Reports', value: '7 years (NBC requirement)' },
                    { label: 'User Activity Logs', value: '2 years' },
                    { label: 'Deleted Records', value: '30 days (soft delete)' },
                    { label: 'Backup Retention', value: '90 days (daily), 1 year (monthly)' },
                  ].map(p => (
                    <div key={p.label} className="flex justify-between py-2 border-b border-[var(--border)] text-sm">
                      <span className="text-[var(--text-muted)]">{p.label}</span>
                      <span className="text-[var(--text)]">{p.value}</span>
                    </div>
                  ))}
                </div>
                <button className="btn btn-outline text-sm text-red-400 border-red-500/30 hover:border-red-500">Request Data Export</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
