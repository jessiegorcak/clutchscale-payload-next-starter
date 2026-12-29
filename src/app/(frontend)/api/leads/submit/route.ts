import { getPayloadSafe } from '@/lib/payload'

export const dynamic = 'force-dynamic'

const PROJECT_TYPES = ['general', 'signature-3d', 'saas', 'portal', 'cms', 'automation']
const BUDGETS = ['5-15k', '15-30k', '30-75k', '75k+']

/** POST /api/leads/submit — public lead capture (JSON or form-encoded). Payload's own REST lives at /api/leads. */
export async function POST(request: Request) {
  let body: Record<string, unknown> = {}
  const type = request.headers.get('content-type') || ''
  if (type.includes('application/json')) {
    body = (await request.json().catch(() => ({}))) as Record<string, unknown>
  } else {
    const form = await request.formData().catch(() => null)
    if (form) body = Object.fromEntries([...form.entries()].map(([k, v]) => [k, String(v)]))
  }
  if (body.website) return Response.json({ ok: true }, { status: 202 }) // honeypot

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim().toLowerCase()
  const message = String(body.message ?? '').trim()
  if (name.length < 2) return Response.json({ ok: false, error: 'Please enter your full name.' }, { status: 400 })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return Response.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 })
  if (message.length < 5)
    return Response.json({ ok: false, error: 'Please tell us a little about your project.' }, { status: 400 })

  const payload = await getPayloadSafe()
  if (!payload) {
    return Response.json(
      { ok: false, error: 'Database not configured. Set DATABASE_URL to a PostgreSQL connection string.' },
      { status: 503 },
    )
  }
  const projectType = PROJECT_TYPES.includes(String(body.projectType)) ? String(body.projectType) : 'general'
  const budget = BUDGETS.includes(String(body.budget)) ? String(body.budget) : undefined
  const lead = await payload.create({
    collection: 'leads',
    overrideAccess: false,
    data: {
      name,
      email,
      phone: body.phone ? String(body.phone).trim() : undefined,
      company: body.company ? String(body.company).trim() : undefined,
      projectType: projectType as 'general',
      budget: budget as '5-15k' | undefined,
      message,
      status: 'new',
      source: body.source ? String(body.source) : 'website',
    },
  })
  return Response.json({ ok: true, id: lead.id, status: lead.status }, { status: 201 })
}
