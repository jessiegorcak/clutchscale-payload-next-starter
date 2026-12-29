import { sql } from '@payloadcms/db-postgres'
import { getPayloadSafe, isDatabaseConfigured } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export async function GET() {
  let database: 'ready' | 'unconfigured' | 'error' = 'unconfigured'
  if (isDatabaseConfigured()) {
    const payload = await getPayloadSafe()
    try {
      if (!payload) throw new Error('no payload')
      await payload.db.drizzle.execute(sql`select 1`)
      database = 'ready'
    } catch {
      database = 'error'
    }
  }
  const ok = database !== 'error'
  return Response.json(
    {
      ok,
      status: ok ? 'healthy' : 'degraded',
      stack: 'payload-cms-nextjs-postgres',
      database,
      timestamp: new Date().toISOString(),
    },
    { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } },
  )
}
