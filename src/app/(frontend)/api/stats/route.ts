import { getPayloadSafe, isDatabaseConfigured } from '@/lib/payload'
import { LEAD_STATUSES } from '@/collections/Leads'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const expected = process.env.MASTER_BRAIN_STATS_TOKEN
  if (expected && request.headers.get('authorization') !== `Bearer ${expected}`) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const byStatus = Object.fromEntries(LEAD_STATUSES.map((s) => [s, 0])) as Record<string, number>
  let total = 0
  let last24h = 0
  const payload = await getPayloadSafe()
  if (payload) {
    try {
      const all = await payload.find({ collection: 'leads', limit: 0, pagination: false, depth: 0, overrideAccess: true })
      const dayAgo = Date.now() - 86400000
      for (const lead of all.docs) {
        total += 1
        byStatus[lead.status ?? 'new'] = (byStatus[lead.status ?? 'new'] ?? 0) + 1
        if (new Date(lead.createdAt).getTime() >= dayAgo) last24h += 1
      }
    } catch {
      // Report zeros if the schema has not been pushed yet.
    }
  }
  return Response.json(
    {
      ok: true,
      stack: 'payload-cms-nextjs-postgres',
      databaseConfigured: isDatabaseConfigured(),
      leadsCount: total,
      leadsLast24h: last24h,
      leadsByStatus: byStatus,
      timestamp: new Date().toISOString(),
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
