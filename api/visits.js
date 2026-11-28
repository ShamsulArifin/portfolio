// Vercel serverless endpoint for a real, shared visitor count.
// Configure COUNTERAPI_WORKSPACE in Vercel (plus optional COUNTERAPI_NAME and
// COUNTERAPI_KEY for private counters). Without it, the site falls back to a
// browser-local count so nothing breaks in development.

const BASE = 'https://api.counterapi.dev/v2'

function valueFrom(payload) {
  if (!payload) return null
  if (typeof payload.value === 'number') return payload.value
  const data = payload.data || payload
  if (typeof data.up_count === 'number') return data.up_count - (data.down_count || 0)
  if (typeof data.count === 'number') return data.count
  return null
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  const workspace = process.env.COUNTERAPI_WORKSPACE
  const name = process.env.COUNTERAPI_NAME || 'visits'
  if (!workspace) {
    return res.status(200).json({ count: null, configured: false })
  }

  const key = process.env.COUNTERAPI_KEY
  const action = req.query?.visit === '1' ? '/up' : ''
  const url = `${BASE}/${encodeURIComponent(workspace)}/${encodeURIComponent(name)}${action}`

  try {
    const response = await fetch(url, {
      headers: key ? { Authorization: `Bearer ${key}` } : {},
    })
    const payload = await response.json()
    if (!response.ok && !payload?.data) {
      return res.status(200).json({
        count: null,
        configured: false,
        error: payload?.message || response.statusText,
      })
    }
    return res.status(200).json({ count: valueFrom(payload), configured: true })
  } catch (error) {
    return res.status(200).json({ count: null, configured: false, error: String(error) })
  }
}
