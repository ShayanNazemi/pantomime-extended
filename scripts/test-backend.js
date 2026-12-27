#!/usr/bin/env node
// Checks the rules the backend enforces, against the running local game:
// who may join, add AI cards and rate cards, and that phrases are saved.
// Cleans up the ratings it makes, so they don't influence real games.
const { execFileSync } = require("child_process")
const { randomUUID } = require("crypto")
const fs = require("fs")
const path = require("path")

const GRAPHQL = process.env.GRAPHQL_URL || "http://localhost:8080/v1/graphql"
const ADMIN_SECRET = fs
  .readFileSync(path.join(__dirname, "../actions-server/.env"), "utf8")
  .match(/^HASURA_GRAPHQL_ADMIN_SECRET=(.*)$/m)[1]

let failed = 0
function check(name, passed, detail) {
  console.log(`${passed ? "ok  " : "FAIL"} ${name}`)
  if (!passed) {
    failed++
    console.log("    ", JSON.stringify(detail))
  }
}

async function send(headers, query) {
  const response = await fetch(GRAPHQL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify({ query }),
  })
  return response.json()
}
const admin = (query) => send({ "X-Hasura-Admin-Secret": ADMIN_SECRET }, query)

// The first two players of a ready-made game, logged in the way the app does it.
async function openGame(stage) {
  const output = execFileSync(
    process.execPath,
    [path.join(__dirname, "test-game.js"), stage],
    { encoding: "utf8" }
  )
  const links = [...output.matchAll(/game\/(\w+)\/lobby\?client_uuid=(\S+)/g)]
  const code = links[0][1]
  const { data } = await admin(
    `{ games(where: { join_code: { _eq: "${code}" } }) { id cards { id word is_ai } } }`
  )
  const game = data.games[0]
  const [host, player] = await Promise.all(
    links.slice(0, 2).map(async ([, , uuid]) => {
      const joined = await send(
        {},
        `mutation { joinGame(gameId: "${game.id}", clientUuid: "${uuid}") { jwt_token } }`
      )
      const token = joined.data.joinGame.jwt_token
      return (query) => send({ Authorization: `Bearer ${token}` }, query)
    })
  )
  return {
    ...game,
    host,
    player,
    aiCard: game.cards.find((card) => card.is_ai),
    playerCard: game.cards.find((card) => !card.is_ai),
  }
}

const rate = (card, stars) => `mutation {
  insert_ai_card_ratings_one(
    object: { card_id: "${card.id}", stars: ${stars} }
    on_conflict: { constraint: ai_card_ratings_card_id_key, update_columns: [stars] }
  ) { card_id stars }
}`
const ratePhrase = (card, stars) => `mutation {
  update_player_phrases(where: { card_id: { _eq: "${card.id}" } }, _set: { stars: ${stars} }) { affected_rows }
}`
const phrasesOf = async (game) =>
  (
    await admin(
      `{ player_phrases(where: { card: { game_id: { _eq: "${game.id}" } } }) { card_id word stars } }`
    )
  ).data.player_phrases
const ratingOf = async (card) =>
  (
    await admin(
      `{ ai_card_ratings(where: { card_id: { _eq: "${card.id}" } }) { word stars } }`
    )
  ).data.ai_card_ratings

async function main() {
  const [ended, playing, lobby, finished] = await Promise.all(
    ["end", "round1", "lobby", "finished"].map(openGame)
  )
  const { host, player, aiCard, playerCard } = ended
  const orphanIds = []

  try {
    let result = await host(rate(aiCard, 5))
    let saved = await ratingOf(aiCard)
    check(
      "the host's rating is saved, with the word",
      saved.length === 1 &&
        saved[0].stars === 5 &&
        saved[0].word === aiCard.word,
      { result, saved }
    )

    result = await host(rate(aiCard, 1))
    saved = await ratingOf(aiCard)
    check(
      "rating again replaces the old rating",
      saved.length === 1 && saved[0].stars === 1,
      { result, saved }
    )

    result = await host(
      `{ ai_card_ratings(where: { card: { game_id: { _eq: "${ended.id}" } } }) { stars } }`
    )
    check(
      "the host sees the saved rating after a reload",
      result.data?.ai_card_ratings[0]?.stars === 1,
      result
    )

    result = await player(rate(aiCard, 5))
    check(
      "another player can't rate or change a rating",
      (await ratingOf(aiCard))[0].stars === 1,
      result
    )

    for (const stars of [0, 6]) {
      result = await host(rate(aiCard, stars))
      check(`${stars} stars is refused`, Boolean(result.errors), result)
    }

    result = await host(rate(playerCard, 5))
    check("players' own cards can't be rated", Boolean(result.errors), result)

    result = await playing.host(rate(playing.aiCard, 5))
    check("no rating before the game has ended", Boolean(result.errors), result)

    result = await playing.host(rate(aiCard, 5))
    check(
      "the host of another game can't rate",
      (await ratingOf(aiCard))[0].stars === 1,
      result
    )

    result = await host(`mutation {
      insert_ai_card_ratings_one(object: { card_id: "${aiCard.id}", stars: 5, word: "x" }) { stars }
    }`)
    check("the rated word can't be made up", Boolean(result.errors), result)

    // The pool of players' phrases
    const [rejected, ...kept] = finished.cards.filter((card) => !card.is_ai)
    await admin(
      `mutation { update_cards_by_pk(pk_columns: { id: "${rejected.id}" }, _set: { is_allowed: false }) { id } }`
    )
    const before = await phrasesOf(finished)
    result = await finished.host(
      `mutation { update_games_by_pk(pk_columns: { id: "${finished.id}" }, _set: { state: ended }) { id } }`
    )
    const phrases = await phrasesOf(finished)
    const words = (list) => JSON.stringify(list.map(({ word }) => word).sort())
    check(
      "ending a game saves its players' phrases, without AI or rejected cards",
      before.length === 0 && words(phrases) === words(kept),
      { result, before, phrases }
    )

    const starsOf = async (card) =>
      (await phrasesOf(ended)).find((phrase) => phrase.card_id === card.id)
        ?.stars
    result = await host(ratePhrase(playerCard, 4))
    check(
      "the host can rate a player's phrase",
      (await starsOf(playerCard)) === 4,
      result
    )
    result = await player(ratePhrase(playerCard, 1))
    check("another player can't", (await starsOf(playerCard)) === 4, result)
    result = await playing.host(ratePhrase(playerCard, 1))
    check(
      "the host of another game can't",
      (await starsOf(playerCard)) === 4,
      result
    )
    for (const stars of [0, 6, null]) {
      result = await host(ratePhrase(playerCard, stars))
      check(`a phrase can't get ${stars} stars`, Boolean(result.errors), result)
    }
    result = await host(
      `mutation { update_player_phrases(where: {}, _set: { word: "x" }) { affected_rows } }`
    )
    check("the host can't rewrite a phrase", Boolean(result.errors), result)
    result = await host(`{ player_phrases { word } }`)
    check("the pool can't be read by players", Boolean(result.errors), result)

    result = await admin(
      `{ player_phrases(where: { card_id: { _eq: "${kept[0].id}" } }) { id } }`
    )
    orphanIds.push(result.data.player_phrases[0].id)
    await admin(`mutation { delete_cards_by_pk(id: "${kept[0].id}") { id } }`)
    result = await admin(
      `{ player_phrases_by_pk(id: "${orphanIds[0]}") { word card_id } }`
    )
    check(
      "a phrase stays in the pool when its card is deleted",
      result.data.player_phrases_by_pk?.word === kept[0].word,
      result
    )

    const rename = (card) =>
      `mutation { update_cards_by_pk(pk_columns: { id: "${card.id}" }, _set: { word: "x" }) { id } }`
    result = await host(rename(aiCard))
    check(
      "the host can't rewrite an AI card",
      result.data?.update_cards_by_pk === null,
      result
    )
    result = await host(
      `mutation { update_cards_by_pk(pk_columns: { id: "${playerCard.id}" }, _set: { is_allowed: true }) { id } }`
    )
    check(
      "the host can still screen players' cards",
      Boolean(result.data?.update_cards_by_pk),
      result
    )

    result = await send({}, `{ players { id client_uuid } }`)
    check("strangers can't list players", Boolean(result.errors), result)
    const join = (game) =>
      `mutation { joinGame(gameId: "${
        game.id
      }", clientUuid: "${randomUUID()}") { id } }`
    result = await send({}, join(playing))
    check("no new players after the start", Boolean(result.errors), result)
    result = await send({}, join(lobby))
    check(
      "new players can join the lobby",
      Boolean(result.data?.joinGame),
      result
    )

    const addAiCards = `mutation { addAiCards(gameId: "${lobby.id}") { added } }`
    result = await lobby.player(addAiCards)
    check("only the host can add AI cards", Boolean(result.errors), result)
    result = await playing.host(
      `mutation { addAiCards(gameId: "${playing.id}") { added } }`
    )
    check(
      "no AI cards after the game has started",
      Boolean(result.errors),
      result
    )
  } finally {
    await admin(`mutation {
      delete_player_phrases(where: { _or: [
        { card: { game_id: { _in: ["${ended.id}", "${finished.id}"] } } }
        { id: { _in: ${JSON.stringify(orphanIds)} } }
      ] }) { affected_rows }
      delete_ai_card_ratings(where: { card: { game_id: { _in: ["${
        ended.id
      }", "${playing.id}"] } } }) { affected_rows }
    }`)
  }

  console.log(failed ? `\n${failed} failed` : "\nAll passed")
  process.exitCode = failed ? 1 : 0
}

main().catch((error) => {
  console.error(
    error.cause?.code === "ECONNREFUSED" || /isn't running/.test(error.stderr)
      ? "The game isn't running. Start it with: APP_PORT=3100 docker compose up -d"
      : error.message
  )
  process.exitCode = 1
})
