import { Request, Response } from "express"
import { generateWords, WordSource } from "../ai/generateWords"
import { fetchRatedWords } from "../ai/ratings"
import { graphQLClient } from "../graphQLClient"

type Result = { added: number; source: WordSource }

// One run per game at a time, so a double click can't add the cards twice.
const inProgress = new Map<string, Promise<Result>>()

// The host may not know the words either, so they are written with the admin
// role and never returned to the caller.
function adminClient() {
  return graphQLClient({
    adminSecret: process.env.HASURA_GRAPHQL_ADMIN_SECRET,
  })
}

async function fetchGame(gameId: string) {
  const { data } = await adminClient().GameForAiCards({ id: gameId })
  return data?.games_by_pk
}

async function addAiCards(gameId: string): Promise<Result> {
  const game = await fetchGame(gameId)
  const existing = game?.cards.filter((card) => card.is_ai).length || 0
  const count = (game?.num_ai_cards || 0) - existing
  if (!game || count <= 0) {
    return { added: 0, source: "ai" }
  }

  const { words, source } = await generateWords({
    count,
    taken: game.cards.map((card) => card.word),
    startingLetter: game.starting_letter,
    rated: await fetchRatedWords(adminClient()),
  })

  if (words.length) {
    await adminClient().InsertAiCards({
      cards: words.map((word) => ({
        game_id: gameId,
        word,
        is_ai: true,
        is_allowed: true,
      })),
    })
  }
  console.log(`Added ${words.length} cards (${source}) to game ${gameId}`)
  return { added: words.length, source }
}

// Request Handler
const handler = async (req: Request, res: Response) => {
  const { gameId } = req.body.input
  const playerId = req.body.session_variables?.["x-hasura-user-id"]

  try {
    const game = await fetchGame(gameId)
    if (!game || !playerId || game.host_id !== playerId) {
      return res.status(403).json({ message: "only the host can add AI cards" })
    }
    if (!["lobby", "card_submission"].includes(game.state)) {
      return res.status(400).json({ message: "the game has already started" })
    }

    let run = inProgress.get(gameId)
    if (!run) {
      run = addAiCards(gameId).finally(() => inProgress.delete(gameId))
      inProgress.set(gameId, run)
    }
    return res.status(200).json(await run)
  } catch (e) {
    console.error(e)
    return res.status(500).json({ message: "could not add AI cards" })
  }
}

module.exports = handler
