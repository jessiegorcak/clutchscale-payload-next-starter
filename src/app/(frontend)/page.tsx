import Link from 'next/link'
import React from 'react'

import { LeadsForm } from '@/components/LeadsForm'
import { getPayloadSafe, isDatabaseConfigured } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayloadSafe()
  let posts: { id: number | string; title: string; slug: string; excerpt?: string | null }[] = []
  if (payload) {
    try {
      const res = await payload.find({ collection: 'posts', limit: 3, sort: '-publishedAt', depth: 0 })
      posts = res.docs.map((p) => ({ id: p.id, title: p.title, slug: p.slug, excerpt: p.excerpt }))
    } catch {
      posts = []
    }
  }

  return (
    <div className="cs-page">
      <header className="cs-header">
        <Link href="/" className="cs-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/clutchscale-mark.svg" alt="ClutchScale" width={36} height={36} />
          <span>ClutchScale</span>
        </Link>
        <nav>
          <a href="#insights">Insights</a>
          <a href="#contact">Contact</a>
          <Link className="cs-btn-ghost" href="/admin">
            CMS Admin
          </Link>
        </nav>
      </header>

      <section className="cs-hero">
        <div>
          <p className="cs-kicker">Payload CMS 3 · Next.js · PostgreSQL</p>
          <h1>
            Engineered to <span>lock in scale.</span>
          </h1>
          <p className="cs-lead">
            A code-first, client-editable CMS living inside your Next.js app: posts with drafts, media, site settings,
            a leads pipeline and Master Brain health endpoints.
          </p>
          <div className="cs-features">
            {[
              ['Payload Admin', 'Edit content at /admin'],
              ['PostgreSQL', 'Drizzle-powered adapter'],
              ['Leads Pipeline', 'Capture & qualify inquiries'],
            ].map(([t, s]) => (
              <div key={t} className="cs-card cs-feature">
                <strong>{t}</strong>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="cs-card cs-hero-art">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/clutchscale-lockup.svg" alt="ClutchScale" />
          <dl>
            <div>
              <dt>Health</dt>
              <dd>
                <Link href="/api/health">/api/health</Link>
              </dd>
            </div>
            <div>
              <dt>Stats</dt>
              <dd>
                <Link href="/api/stats">/api/stats</Link>
              </dd>
            </div>
            <div>
              <dt>REST API</dt>
              <dd>/api/posts</dd>
            </div>
            <div>
              <dt>Admin</dt>
              <dd>
                <Link href="/admin">/admin</Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="insights" className="cs-section">
        <h2>Latest Insights</h2>
        {posts.length === 0 ? (
          <p className="cs-muted">
            No published posts yet. Create one in <Link href="/admin/collections/posts">Payload admin → Posts</Link>.
          </p>
        ) : (
          <div className="cs-features">
            {posts.map((p) => (
              <article key={p.id} className="cs-card cs-feature">
                <strong>{p.title}</strong>
                <span>{p.excerpt}</span>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="contact" className="cs-section cs-contact">
        <div>
          <h2>Capture &amp; Qualify Leads Automatically</h2>
          <p className="cs-muted">
            Every submission creates a <code>lead</code> in Payload, where your team manages status, notes and follow-ups.
          </p>
        </div>
        <LeadsForm databaseConfigured={isDatabaseConfigured()} />
      </section>

      <footer className="cs-footer">© {new Date().getFullYear()} ClutchScale · clutchscale.com</footer>
    </div>
  )
}
