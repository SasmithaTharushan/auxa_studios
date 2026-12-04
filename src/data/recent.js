// What each account opened lately, newest first. The video players are embeds,
// so the app knows what was opened but not how far it was watched.
const MAX = 12

const key = (email) => `auxa_recent_${email || 'none'}`

export const loadRecent = (email) => {
  try {
    const list = JSON.parse(localStorage.getItem(key(email)))
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

export const saveRecent = (email, list) => {
  try {
    localStorage.setItem(key(email), JSON.stringify(list))
  } catch {
    /* storage unavailable */
  }
}

export const addRecent = (email, entry) =>
  saveRecent(email, [entry, ...loadRecent(email).filter((e) => e.to !== entry.to)].slice(0, MAX))
