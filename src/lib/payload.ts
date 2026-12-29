import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

export function isDatabaseConfigured(): boolean {
  return /^postgres(ql)?:\/\//.test(process.env.DATABASE_URL || '')
}

let cached: Promise<Payload> | null = null

/** Returns a Payload instance, or null when no database is configured / reachable. */
export async function getPayloadSafe(): Promise<Payload | null> {
  if (!isDatabaseConfigured()) return null
  try {
    if (!cached) cached = getPayload({ config })
    return await cached
  } catch {
    cached = null
    return null
  }
}
