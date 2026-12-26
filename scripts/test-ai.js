#!/usr/bin/env node
// Runs the AI prompt on its own and shows every step. Uses the same code and
// key as the game, and changes nothing in the database. If the game is running,
// the saved ratings are read and used, just as in a real game.
const path = require("path")

const SERVER = path.join(__dirname, "../actions-server")

const splitWords = (words) =>
  words
    .split(/[,،]/)
    .map((word) => word.trim())
    .filter(Boolean)

const USAGE = `Usage: node scripts/test-ai.js [number of cards] [options]

  --letter ک          every card must start with this letter
  --taken "سیب،چتر"    words players already wrote; the AI's matches are dropped
  --good "..."         pretend these were rated 5 stars (instead of saved ratings)
  --bad "..."          pretend these were rated 1 star (instead of saved ratings)
  --prompt            only print the prompt; doesn't call the AI

Example: node scripts/test-ai.js 10 --letter م`

function parseArgs(args) {
  const options = { count: 5, taken: [], promptOnly: false }
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--letter" && args[i + 1]) {
      options.startingLetter = args[++i]
    } else if (args[i] === "--taken" && args[i + 1]) {
      options.taken = splitWords(args[++i])
    } else if (args[i] === "--good" && args[i + 1]) {
      options.good = splitWords(args[++i])
    } else if (args[i] === "--bad" && args[i + 1]) {
      options.bad = splitWords(args[++i])
    } else if (args[i] === "--prompt") {
      options.promptOnly = true
    } else if (/^\d+$/.test(args[i]) && args[i] >= 1 && args[i] <= 30) {
      options.count = Number(args[i])
    } else {
      return null // unknown option, --help, or outside the game's 1 to 30
    }
  }
  return options
}

const heading = (text) => console.log(`\n=== ${text} ===`)
const list = (words) => words.forEach((word) => console.log(`  ${word}`))

async function loadRatings(options) {
  const { fetchRatedWords, sortRatings } = require(`${SERVER}/src/ai/ratings`)
  if (options.good || options.bad) {
    const rate = (stars) => (word) => ({ word, stars })
    return sortRatings([
      ...(options.good || []).map(rate(5)),
      ...(options.bad || []).map(rate(1)),
    ])
  }

  const url = process.env.GRAPHQL_URL || "http://localhost:8080/v1/graphql"
  const running = await fetch(url.replace("/v1/graphql", "/healthz")).then(
    (response) => response.ok,
    () => false
  )
  if (!running) {
    console.log("(The game isn't running, so saved ratings are left out.)\n")
    return undefined
  }
  const { graphQLClient } = require(`${SERVER}/src/graphQLClient`)
  const adminSecret = process.env.HASURA_GRAPHQL_ADMIN_SECRET
  return fetchRatedWords(graphQLClient({ adminSecret }, url))
}

async function main() {
  const options = parseArgs(process.argv.slice(2))
  if (!options) {
    console.log(USAGE)
    return
  }

  try {
    require(`${SERVER}/node_modules/ts-node`).register({
      dir: SERVER,
      transpileOnly: true,
    })
  } catch (_) {
    throw new Error("First run: cd actions-server && npx yarn install")
  }
  require(`${SERVER}/node_modules/dotenv`).config({
    path: `${SERVER}/.env.local`,
  })
  require(`${SERVER}/node_modules/dotenv`).config({ path: `${SERVER}/.env` })
  const { askForWords } = require(`${SERVER}/src/ai/generateWords`)
  const { buildPrompt } = require(`${SERVER}/src/ai/prompt`)

  options.rated = await loadRatings(options)

  if (options.promptOnly) {
    console.log(
      buildPrompt(
        Math.max(20, options.count * 2),
        options.startingLetter,
        options.rated?.examples
      )
    )
    return
  }
  if (!process.env.AI_API_KEY) {
    throw new Error("AI_API_KEY is empty in actions-server/.env.local")
  }

  const started = Date.now()
  const result = await askForWords(options)
  const seconds = ((Date.now() - started) / 1000).toFixed(1)

  heading("Prompt")
  console.log(result.prompt)
  heading(`AI's reply (${seconds}s)`)
  console.log(result.reply)

  const kept = new Set(result.playable)
  const dropped = result.candidates.filter(
    (word) => word.trim() && !kept.has(word.trim())
  )
  if (dropped.length) {
    heading(`Changed or dropped by the game's rules (${dropped.length})`)
    list(dropped)
  }

  heading(
    `Cards that would go in the hat (${result.words.length} of ${options.count})`
  )
  list(result.words)
  if (result.words.length < options.count) {
    console.log("  In a game, the built-in list would fill the rest.")
  }
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
