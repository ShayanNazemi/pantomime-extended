const MAX_WORD_LENGTH = 40
const MAX_WORDS_PER_CARD = 5
const PERSIAN_ONLY = /^[\u0621-\u063A\u0641-\u065F\u0670-\u06D3\u200c\s]+$/

/**
 * Key for comparing words, so that spelling variants count as the same card:
 * Arabic/Persian ye and kaf, alef variants, diacritics, spaces, half-spaces.
 * Keep in sync with app/src/lib/cards.ts.
 */
export function wordKey(word: string) {
  return word
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[يىئ]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[آأإٱ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/[ةۀ]/g, "ه")
    .replace(/[\s\u200c\u200d\u200e\u200f.,،؛:!؟?"'«»()\-_]/g, "")
}

/** Reads the model's reply: a JSON array, or failing that one word per line. */
export function parseWords(reply: string): string[] {
  const start = reply.indexOf("[")
  const end = reply.lastIndexOf("]")
  if (start !== -1 && end > start) {
    try {
      const parsed = JSON.parse(reply.slice(start, end + 1))
      if (Array.isArray(parsed)) {
        return parsed.filter((word): word is string => typeof word === "string")
      }
    } catch (_) {
      // fall through to reading it line by line
    }
  }
  return reply.split("\n").map((line) => line.replace(/^[\s\-*•\d۰-۹.)]+/, ""))
}

/** Keeps the playable words, dropping anything already taken. */
export function selectPlayable(
  candidates: string[],
  taken: string[],
  startingLetter?: string | null
): string[] {
  const seen = new Set(taken.map(wordKey))
  const letterKey = startingLetter ? wordKey(startingLetter) : ""
  const playable: string[] = []

  for (const candidate of candidates) {
    const word = candidate
      .replace(/["'«».,،]/g, "")
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/\s+/g, " ")
      .trim()
    const key = wordKey(word)
    if (
      key.length >= 2 &&
      word.length <= MAX_WORD_LENGTH &&
      word.split(" ").length <= MAX_WORDS_PER_CARD &&
      PERSIAN_ONLY.test(word) &&
      key.startsWith(letterKey) &&
      !seen.has(key)
    ) {
      seen.add(key)
      playable.push(word)
    }
  }
  return playable
}
