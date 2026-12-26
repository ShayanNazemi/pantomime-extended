import "cross-fetch/polyfill"
import { takeAiRequest } from "./dailyLimit"
import { FALLBACK_WORDS } from "./fallbackWords"
import { buildPrompt, NO_EXAMPLES } from "./prompt"
import { sampleSize } from "./random"
import { RatedWords } from "./ratings"
import { parseWords, selectPlayable } from "./words"

// Any OpenAI-compatible "chat completions" API works here (Gemini, Groq,
// OpenRouter, a local Ollama...). The defaults are Gemini's free tier.
const DEFAULT_BASE_URL =
  "https://generativelanguage.googleapis.com/v1beta/openai"
const DEFAULT_MODEL = "gemini-3.5-flash-lite"

// Hasura gives up on an action after 30 seconds.
const TIMEOUT_MS = 15 * 1000

export type WordSource = "ai" | "mixed" | "fallback"

async function askModel(prompt: string): Promise<string> {
  const baseUrl = (process.env.AI_BASE_URL || DEFAULT_BASE_URL).replace(
    /\/$/,
    ""
  )
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL || DEFAULT_MODEL,
        messages: [{ role: "user", content: prompt }],
      }),
      signal: controller.signal,
    })
    if (!response.ok) {
      const body = await response.text()
      throw new Error(`AI API ${response.status}: ${body.slice(0, 300)}`)
    }
    const data = await response.json()
    return String(data?.choices?.[0]?.message?.content ?? "")
  } finally {
    clearTimeout(timeout)
  }
}

type WordRequest = {
  count: number
  taken: string[]
  startingLetter?: string | null
  rated?: RatedWords
}

// Rated words that shouldn't come back: the good examples the AI is shown
// (models like to copy examples), and everything rated 1 star.
const alreadyRated = (rated?: RatedWords) =>
  rated ? [...rated.examples.good, ...rated.disliked] : []

/** One request to the AI, with every step kept so it can be inspected. */
export async function askForWords(options: WordRequest) {
  const { count, startingLetter, rated } = options
  const taken = [...options.taken, ...alreadyRated(rated)]
  // Ask for spares: some get filtered out, and picking at random from a
  // longer list avoids the model's most predictable answers.
  const prompt = buildPrompt(
    Math.max(20, count * 2),
    startingLetter,
    rated?.examples || NO_EXAMPLES
  )
  const reply = await askModel(prompt)
  const candidates = parseWords(reply)
  const playable = selectPlayable(candidates, taken, startingLetter)
  return {
    prompt,
    reply,
    candidates,
    playable,
    words: sampleSize(playable, count),
  }
}

export async function generateWords(
  options: WordRequest
): Promise<{ words: string[]; source: WordSource }> {
  const { count, taken, startingLetter } = options
  let words: string[] = []

  if (!process.env.AI_API_KEY) {
    console.warn("AI_API_KEY is not set; using the built-in word list")
  } else if (!takeAiRequest()) {
    console.warn("AI_DAILY_LIMIT reached; using the built-in word list")
  } else {
    try {
      words = (await askForWords(options)).words
    } catch (e) {
      console.error("Could not get words from the AI:", e)
    }
  }

  const fromAi = words.length
  if (fromAi < count) {
    const spares = selectPlayable(
      FALLBACK_WORDS,
      [...taken, ...alreadyRated(options.rated), ...words],
      startingLetter
    )
    words = [...words, ...sampleSize(spares, count - fromAi)]
  }

  const source =
    fromAi === 0 ? "fallback" : fromAi < words.length ? "mixed" : "ai"
  return { words, source }
}
