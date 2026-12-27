#!/usr/bin/env node
// Creates a ready-made game at any stage, for testing on this computer.
// It writes straight to the local database with the admin secret, so it is not
// a way for players to skip ahead. Needs Node 18+ and `docker compose up`.
const fs = require("fs")
const path = require("path")
const { randomUUID } = require("crypto")

const STAGES = {
  lobby: "Everyone has joined; the host can change settings and start",
  cards: "Everyone is writing their cards",
  waiting: "All cards are in; the host can assign teams (adds real AI cards)",
  teams: "Teams are set; the host can start the game",
  round1: "Round 1, the host's turn",
  round2: "Round 2, the host's turn",
  round3: "Round 3, the host's turn",
  "last-card":
    "One card left in the last round; the host can also end the game early",
  finished: "All cards guessed; the host can end the game",
  end: "Final stats page, with the AI cards revealed",
}

const PLAYERS = ["میزبان", "نگار", "کاوه", "مینا"]
const CARDS_PER_PLAYER = 2
const PLAYER_WORDS = [
  "زرافه",
  "آسانسور",
  "چتر",
  "بستنی",
  "پیک موتوری",
  "عروسی",
  "دندانپزشک",
  "توپ",
]
const AI_WORDS = ["صف نانوایی", "گم کردن کلید", "کهکشان راه شیری"]

const GRAPHQL = process.env.GRAPHQL_URL || "http://localhost:8080/v1/graphql"
const APP = (process.env.APP_URL || "http://localhost:3100").replace(/\/$/, "")
const ADMIN_SECRET = fs
  .readFileSync(path.join(__dirname, "../actions-server/.env"), "utf8")
  .match(/^HASURA_GRAPHQL_ADMIN_SECRET=(.*)$/m)[1]

async function admin(query, variables) {
  const response = await fetch(GRAPHQL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Hasura-Admin-Secret": ADMIN_SECRET,
    },
    body: JSON.stringify({ query, variables }),
  })
  const { data, errors } = await response.json()
  if (errors) {
    throw new Error(errors.map((error) => error.message).join("; "))
  }
  return data
}

async function createGame(stage) {
  const at = (other) =>
    Object.keys(STAGES).indexOf(stage) >= Object.keys(STAGES).indexOf(other)

  const { insert_games_one: game } = await admin(
    `mutation($ai: Int!, $cards: Int!) {
      insert_games_one(object: { num_ai_cards: $ai, num_entries_per_player: $cards }) { id }
    }`,
    { ai: AI_WORDS.length, cards: CARDS_PER_PLAYER }
  )
  const { games_by_pk } = await admin(
    `query($id: uuid!) {
      games_by_pk(id: $id) { join_code rounds(order_by: { order_sequence: asc }) { id } }
    }`,
    { id: game.id }
  )

  // Players alternate between the teams; the host is first on the red team.
  const players = PLAYERS.map((username, index) => ({
    id: randomUUID(),
    client_uuid: randomUUID(),
    game_id: game.id,
    username,
    team: at("teams") ? (index % 2 ? "blue" : "red") : null,
    team_sequence: at("teams") ? Math.floor(index / 2) : null,
  }))
  await admin(
    `mutation($players: [players_insert_input!]!) {
      insert_players(objects: $players) { affected_rows }
    }`,
    { players }
  )

  const cards = []
  if (at("waiting")) {
    PLAYER_WORDS.forEach((word, index) =>
      cards.push({
        id: randomUUID(),
        game_id: game.id,
        player_id: players[index % players.length].id,
        word,
      })
    )
  }
  if (at("teams")) {
    AI_WORDS.forEach((word) =>
      cards.push({
        id: randomUUID(),
        game_id: game.id,
        word,
        is_ai: true,
        is_allowed: true,
      })
    )
  }
  if (cards.length) {
    await admin(
      `mutation($cards: [cards_insert_input!]!) {
        insert_cards(objects: $cards) { affected_rows }
      }`,
      { cards }
    )
  }

  if (at("round1")) {
    const finishedRounds = { round1: 0, round2: 1, round3: 2, "last-card": 3 }
    const now = new Date().toISOString()
    const turns = []
    games_by_pk.rounds
      .slice(0, finishedRounds[stage] ?? 3)
      .forEach((round, roundIndex) => {
        const played = cards.map((card) => card.id)
        if (stage === "last-card" && roundIndex === 2) {
          played.pop()
        }
        // Shared out unevenly, so the scores aren't a tie.
        const shares = [
          played.slice(0, 5),
          played.slice(5, 7),
          played.slice(7, 9),
          played.slice(9),
        ]
        shares.forEach((completed_card_ids, index) =>
          turns.push({
            game_id: game.id,
            player_id: players[index].id,
            round_id: round.id,
            completed_card_ids,
            started_at: now,
            review_started_at: now,
            ended_at: now,
          })
        )
      })
    const current = { round1: 0, round2: 1 }[stage] ?? 2
    turns.push({
      game_id: game.id,
      player_id: players[0].id,
      round_id: games_by_pk.rounds[current].id,
    })
    // One at a time: turns are played in the order they are inserted.
    for (const turn of turns) {
      await admin(
        `mutation($turn: turns_insert_input!) { insert_turns_one(object: $turn) { id } }`,
        { turn }
      )
    }
  }

  const state = at("end")
    ? "ended"
    : at("round1")
    ? "active_play"
    : at("teams")
    ? "team_assignment"
    : at("cards")
    ? "card_submission"
    : "lobby"
  await admin(
    `mutation($id: uuid!, $host: uuid!, $state: game_state_enum!) {
      update_games_by_pk(pk_columns: { id: $id }, _set: { host_id: $host, state: $state }) { id }
    }`,
    { id: game.id, host: players[0].id, state }
  )

  return players.map(
    (player) =>
      `${APP}/game/${games_by_pk.join_code}/lobby?client_uuid=${player.client_uuid}`
  )
}

async function main() {
  const wanted = process.argv[2]
  if (wanted !== "all" && !STAGES[wanted]) {
    console.log("Usage: node scripts/test-game.js <stage>\n")
    Object.entries({
      ...STAGES,
      all: "One game for every stage",
    }).forEach(([name, description]) =>
      console.log(`  ${name.padEnd(10)} ${description}`)
    )
    process.exitCode = wanted ? 1 : 0
    return
  }

  for (const stage of wanted === "all" ? Object.keys(STAGES) : [wanted]) {
    const [host, ...others] = await createGame(stage)
    console.log(`\n${stage}: ${STAGES[stage]}`)
    console.log(`  Host      ${host}`)
    if (wanted !== "all") {
      others.forEach((link, index) =>
        console.log(`  Player ${index + 2}  ${link}`)
      )
    }
  }
  if (wanted !== "all") {
    console.log(
      "\nTo be several players at once, open each link in a separate browser or profile."
    )
  }
}

main().catch((error) => {
  console.error(
    error.cause?.code === "ECONNREFUSED"
      ? "The game isn't running. Start it with: APP_PORT=3100 docker compose up -d"
      : error.message
  )
  process.exitCode = 1
})
