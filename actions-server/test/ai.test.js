// Fast checks of the AI card logic. No network, database or API key needed.
require("ts-node").register({ transpileOnly: true })
const assert = require("node:assert")
const { afterEach, test } = require("node:test")
const { takeAiRequest } = require("../src/ai/dailyLimit")
const { generateWords } = require("../src/ai/generateWords")
const { buildPrompt, NO_EXAMPLES } = require("../src/ai/prompt")
const { fetchRatedWords, sortRatings } = require("../src/ai/ratings")
const { parseWords, selectPlayable, wordKey } = require("../src/ai/words")

const realFetch = global.fetch
const realLog = { error: console.error, warn: console.warn }
afterEach(() => {
  global.fetch = realFetch
  Object.assign(console, realLog)
  delete process.env.AI_API_KEY
  delete process.env.AI_DAILY_LIMIT
})

// Pretends to be the AI. Returns the prompts it was sent.
function fakeAi(reply) {
  const prompts = []
  process.env.AI_API_KEY = "test"
  global.fetch = async (_, { body }) => {
    prompts.push(JSON.parse(body).messages[0].content)
    return reply instanceof Error
      ? Promise.reject(reply)
      : new Response(
          JSON.stringify({ choices: [{ message: { content: reply } }] })
        )
  }
  return prompts
}

test("with no ratings, nothing about examples is in the prompt", () => {
  for (const examples of [undefined, NO_EXAMPLES, sortRatings([]).examples]) {
    const prompt = buildPrompt(20, null, examples)
    assert.doesNotMatch(prompt, /Good examples|Bad examples|star/)
    assert.doesNotMatch(prompt, /\n\n\n/)
  }
})

test("5 stars become good examples and 1 star bad ones; 2 to 4 are ignored", () => {
  const { examples } = sortRatings([
    { word: "صف نانوایی", stars: 5 },
    { word: "سیستم عامل", stars: 1 },
    { word: "چتر", stars: 2 },
    { word: "فیل", stars: 3 },
    { word: "توپ", stars: 4 },
  ])
  const prompt = buildPrompt(20, null, examples)
  assert.match(prompt, /Good examples: .*: صف نانوایی\./)
  assert.match(prompt, /Bad examples: .*: سیستم عامل\./)
  // Only the example lines: the random topics may contain these letters.
  const lines = prompt.match(/^(Good|Bad) examples.*$/gm).join("\n")
  assert.doesNotMatch(lines, /چتر|فیل|توپ/)
})

test("only good ratings: no bad examples section, and the other way round", () => {
  const good = buildPrompt(20, null, { good: ["چتر"], bad: [] })
  assert.match(good, /Good examples/)
  assert.doesNotMatch(good, /Bad examples/)
  const bad = buildPrompt(20, null, { good: [], bad: ["چتر"] })
  assert.match(bad, /Bad examples/)
  assert.doesNotMatch(bad, /Good examples/)
})

test("when a word was rated twice, the newest rating counts", () => {
  const { examples } = sortRatings([
    { word: "كتاب", stars: 1 }, // newest, with an Arabic kaf
    { word: "کتاب", stars: 5 },
  ])
  assert.deepStrictEqual(examples, { good: [], bad: ["كتاب"] })
})

test("the prompt gets at most 15 examples of each kind", () => {
  const letters = Array.from("ابپتثجچحخدذرزژسشصضطظعغ")
  const rated = sortRatings(letters.map((l) => ({ word: `${l}ن`, stars: 1 })))
  assert.strictEqual(rated.examples.bad.length, 15)
  assert.strictEqual(rated.disliked.length, letters.length)
})

test("a game's prompt has the examples, and rated words aren't dealt again", async () => {
  const prompts = fakeAi('["صف نانوایی", "سیستم عامل", "کوه", "پل"]')
  const { words, source } = await generateWords({
    count: 2,
    taken: [],
    rated: sortRatings([
      { word: "صف نانوایی", stars: 5 },
      { word: "سیستم عامل", stars: 1 },
    ]),
  })
  assert.match(prompts[0], /Good examples.*صف نانوایی/)
  assert.match(prompts[0], /Bad examples.*سیستم عامل/)
  assert.deepStrictEqual(words.sort(), ["پل", "کوه"].sort())
  assert.strictEqual(source, "ai")
})

test("players' words are never sent to the AI", async () => {
  const prompts = fakeAi('["کوه", "پل"]')
  await generateWords({ count: 1, taken: ["راز خانوادگی"] })
  assert.doesNotMatch(prompts[0], /راز خانوادگی/)
})

test("if the AI fails, the built-in list is used, without 1-star words", async () => {
  console.error = () => {}
  fakeAi(new Error("down"))
  const { words, source } = await generateWords({
    count: 300, // more than the list has, so every allowed word comes up
    taken: [],
    rated: sortRatings([{ word: "پنگوئن", stars: 1 }]),
  })
  assert.strictEqual(source, "fallback")
  assert.ok(words.includes("زرافه"))
  assert.ok(!words.includes("پنگوئن"))
})

test("after the daily limit the AI isn't called, until the next day", async () => {
  console.warn = () => {}
  const prompts = fakeAi('["کوه", "پل"]')
  process.env.AI_DAILY_LIMIT = "0"
  const { source } = await generateWords({ count: 1, taken: [] })
  assert.strictEqual(source, "fallback")
  assert.strictEqual(prompts.length, 0)

  process.env.AI_DAILY_LIMIT = "2"
  const take = (date) => takeAiRequest(new Date(date))
  const today = ["2030-01-01", "2030-01-01", "2030-01-01"].map(take)
  assert.deepStrictEqual(today, [true, true, false])
  assert.strictEqual(take("2030-01-02"), true)
})

test("if ratings can't be read, the game goes on without them", async () => {
  console.error = () => {}
  const client = { AiCardRatings: () => Promise.reject(new Error("down")) }
  assert.strictEqual(await fetchRatedWords(client), undefined)
})

test("replies are read as JSON, inside a code block, or line by line", () => {
  assert.deepStrictEqual(parseWords('```json\n["کوه", "پل"]\n```'), [
    "کوه",
    "پل",
  ])
  assert.deepStrictEqual(parseWords("1. کوه\n- پل"), ["کوه", "پل"])
})

test("unusable, repeated and taken words are dropped", () => {
  const words = ["Batman", "کوه", "کوه", "سيب", "یک دو سه چهار پنج شش", "پل ۲"]
  assert.deepStrictEqual(selectPlayable(words, ["سیب"]), ["کوه"])
  assert.deepStrictEqual(selectPlayable(["آب", "پل"], [], "ا"), ["آب"])
  assert.strictEqual(wordKey("می‌خواهم"), wordKey("مي خواهم"))
})
