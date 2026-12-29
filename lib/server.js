// Shared by the API routes. Server only.
const TIMEOUT_MS = 10_000
const MAX_BODY = 10_000

export const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

// Only this site's own pages may post here. No CORS headers are sent,
// so browsers also block other sites from reading the response.
function isSameOrigin(request) {
  const origin = request.headers.get('origin')
  if (!origin) return true
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  return URL.canParse(origin) && new URL(origin).host === host
}

/** Returns { input } for a valid request, or { error } holding the response to send back. */
export async function readJson(request) {
  if (!isSameOrigin(request)) return { error: reply(403, { ok: false }) }
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY) return { error: reply(413, { ok: false }) }
    return { input: JSON.parse(raw) }
  } catch {
    return { error: reply(400, { ok: false }) }
  }
}

export async function deliver(payload) {
  const url = process.env.WEBHOOK_URL?.trim()
  if (!url) throw new Error('WEBHOOK_URL is not set')

  const headers = { 'Content-Type': 'application/json', Accept: 'application/json' }
  if (process.env.WEBHOOK_SECRET) headers['X-Webhook-Secret'] = process.env.WEBHOOK_SECRET

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: 'no-store',
  })
  if (!response.ok) throw new Error(`Webhook answered ${response.status}`)
  // Some providers label JSON replies as HTML, so judge by the content.
  const text = (await response.text()).trim()
  // A web page in reply usually means a wrong URL or a login screen.
  if (text.startsWith('<')) throw new Error('Webhook answered with a web page')

  let body = null
  try {
    body = JSON.parse(text)
  } catch {
    // Plain-text replies such as "Accepted" are fine.
  }
  if (body?.success === false || body?.ok === false || ['error', 'failed', 'failure'].includes(body?.status)) {
    throw new Error('Webhook reported a failure')
  }
}

// Log the reason only: never a URL, secret or visitor details.
export const logFailure = (what, error) => console.error(`${what} failed:`, error.name === 'TimeoutError' ? 'timed out' : error.message)
