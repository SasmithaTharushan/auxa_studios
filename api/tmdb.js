// Calls TMDB from the server so the access token never reaches the browser.
// Only the read-only movie routes this app uses are allowed through.
const ALLOWED = /^\/(trending\/movie\/(day|week)|genre\/movie\/list|discover\/movie|search\/movie|movie\/(now_playing|popular|top_rated|upcoming|\d+(\/watch\/providers)?))$/

export function resolveTmdbPath(path) {
  if (typeof path !== 'string' || !path.startsWith('/') || path.length > 500) return null
  const url = new URL(`https://api.themoviedb.org/3${path}`)
  if (url.hostname !== 'api.themoviedb.org' || !url.pathname.startsWith('/3/')) return null
  return ALLOWED.test(url.pathname.slice(2)) ? url : null
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Use GET' })
  const url = resolveTmdbPath(req.query?.path)
  if (!url) return res.status(400).json({ error: 'That path is not allowed' })
  const token = process.env.TMDB_TOKEN
  if (!token) return res.status(503).json({ error: 'TMDB_TOKEN is not set on the server' })

  try {
    const upstream = await fetch(url, { headers: { accept: 'application/json', Authorization: `Bearer ${token}` } })
    if (upstream.ok) res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600')
    return res.status(upstream.status).json(await upstream.json())
  } catch {
    return res.status(502).json({ error: 'TMDB could not be reached' })
  }
}
