// Shared TMDB helper. In production, leave VITE_TMDB_TOKEN unset and set TMDB_TOKEN on the
// server: requests then go through /api/tmdb. For `npm run dev`, put VITE_TMDB_TOKEN in .env.
const TOKEN = import.meta.env.VITE_TMDB_TOKEN

export const hasToken = Boolean(TOKEN) || !import.meta.env.DEV

export const tmdbFetch = (path, signal) => {
  const request = TOKEN
    ? fetch(`https://api.themoviedb.org/3${path}`, {
        signal,
        headers: { accept: 'application/json', Authorization: `Bearer ${TOKEN}` },
      })
    : fetch(`/api/tmdb?path=${encodeURIComponent(path)}`, { signal })
  return request.then((res) => {
    if (!res.ok) throw new Error(`TMDB request failed: ${res.status}`)
    return res.json()
  })
}

export const img = (path, size = 'w500') =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null

export const year = (date) => (date ? date.slice(0, 4) : '')
export const runtimeText = (min) => (min ? `${Math.floor(min / 60)}h ${min % 60}m` : '')
