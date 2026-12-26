// Anyone can start games once the site is public, so cap the AI requests per
// day to protect the key's quota. After that, games use the built-in words.
const DEFAULT_LIMIT = 300

let day = ""
let used = 0

/** Counts one AI request. False when today's requests are used up. */
export function takeAiRequest(now = new Date()): boolean {
  const today = now.toISOString().slice(0, 10)
  if (today !== day) {
    day = today
    used = 0
  }
  const limit = Number(process.env.AI_DAILY_LIMIT || DEFAULT_LIMIT)
  if (used >= limit) {
    return false
  }
  used++
  return true
}
