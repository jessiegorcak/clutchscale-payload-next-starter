'use client'

import Link from 'next/link'
import React, { useState } from 'react'

export function LeadsForm({ databaseConfigured }: { databaseConfigured: boolean }) {
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    try {
      const res = await fetch('/api/leads/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: 'website' }),
      })
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (!res.ok || !json.ok) throw new Error(json.error || 'Could not submit your inquiry.')
      setDone(true)
      form.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit your inquiry.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="cs-card cs-form">
      <div>
        <h3>Start Your Project</h3>
        <p className="cs-muted">
          Saved to the Payload <code>leads</code> collection in PostgreSQL{' '}
          {!databaseConfigured && <span className="cs-warn">(database not configured)</span>}
        </p>
      </div>
      {done && (
        <div className="cs-alert cs-alert-ok">
          Inquiry received! Review it in the <Link href="/admin/collections/leads">Payload admin</Link>.
        </div>
      )}
      {error && <div className="cs-alert cs-alert-err">{error}</div>}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="cs-hidden" aria-hidden="true" />
      <div className="cs-grid-2">
        <label>
          Full Name *
          <input name="name" required placeholder="Alex Rivera" />
        </label>
        <label>
          Work Email *
          <input name="email" type="email" required placeholder="alex@company.com" />
        </label>
      </div>
      <div className="cs-grid-2">
        <label>
          Company
          <input name="company" placeholder="Apex Group" />
        </label>
        <label>
          Phone
          <input name="phone" placeholder="+1 (604) 555-0199" />
        </label>
      </div>
      <div className="cs-grid-2">
        <label>
          Project Type
          <select name="projectType" defaultValue="cms">
            <option value="signature-3d">Signature 3D Website</option>
            <option value="saas">Full-Stack SaaS App</option>
            <option value="portal">Client Portal &amp; Dashboard</option>
            <option value="cms">Content / CMS Website</option>
            <option value="automation">AI + HighLevel Automation</option>
          </select>
        </label>
        <label>
          Target Budget
          <select name="budget" defaultValue="15-30k">
            <option value="5-15k">$5k - $15k</option>
            <option value="15-30k">$15k - $30k</option>
            <option value="30-75k">$30k - $75k</option>
            <option value="75k+">$75k+</option>
          </select>
        </label>
      </div>
      <label>
        Project Goals *
        <textarea name="message" required rows={3} placeholder="Tell us about your launch timeline, integrations, and goals..." />
      </label>
      <button type="submit" disabled={busy}>
        {busy ? 'Submitting...' : 'Submit Inquiry →'}
      </button>
    </form>
  )
}
