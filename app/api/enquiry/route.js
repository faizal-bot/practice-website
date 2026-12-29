import { createHash } from 'node:crypto'
import { deliver, logFailure, readJson, reply } from '../../../lib/server.js'
import { validate } from '../../../lib/validation.js'

export const runtime = 'nodejs'

const DUPLICATE_WINDOW_MS = 10 * 60 * 1000
const FIELDS = ['name', 'whatsapp', 'product', 'timing']

// Identical enquiries that are in flight or recently delivered.
// Held in memory, so it covers one server instance.
const recent = new Map()

export async function POST(request) {
  const { input, error: rejected } = await readJson(request)
  if (rejected) return rejected

  const values = Object.fromEntries(FIELDS.map((key) => [key, typeof input?.[key] === 'string' ? input[key].trim() : '']))
  const errors = validate(values)
  if (Object.keys(errors).length) return reply(400, { ok: false, errors })

  const submissionId = createHash('sha256').update(JSON.stringify(values)).digest('hex').slice(0, 24)

  for (const [id, entry] of recent) if (Date.now() - entry.at > DUPLICATE_WINDOW_MS) recent.delete(id)

  let entry = recent.get(submissionId)
  if (!entry) {
    const payload = { submissionId, submittedAt: new Date().toISOString(), source: 'website-launch-verdict', ...values }
    entry = { at: Date.now(), result: deliver(payload) }
    recent.set(submissionId, entry)
  }

  try {
    await entry.result
    return reply(200, { ok: true, submissionId })
  } catch (error) {
    recent.delete(submissionId) // let the visitor try again
    logFailure('Enquiry delivery', error)
    return reply(502, { ok: false })
  }
}
