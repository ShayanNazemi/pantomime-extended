import { CurrentGameSubscription } from "generated/graphql"
import { Team } from "lib/team"
import { filter, flatMap } from "lodash"

export function teamScore(
  team: Team,
  turns: CurrentGameSubscription["games"][0]["turns"],
  players: CurrentGameSubscription["games"][0]["players"]
) {
  const teamPlayerIds = filter(players, (player) => player.team === team).map(
    (player) => player.id
  )
  const teamTurns = filter(turns, (turn) =>
    teamPlayerIds.includes(turn.player_id)
  )
  return flatMap(teamTurns, (turn) => turn.completed_card_ids).length
}

/** The cards this player got their team to guess, across all rounds. */
export function playerScore(
  playerId: string,
  turns: CurrentGameSubscription["games"][0]["turns"]
) {
  return flatMap(
    filter(turns, (turn) => turn.player_id === playerId),
    (turn) => turn.completed_card_ids
  ).length
}

/** The team with more than half of all the points, so it can't be caught. */
export function unbeatableTeam(
  game: Pick<
    CurrentGameSubscription["games"][0],
    "cards" | "rounds" | "turns" | "players"
  >
) {
  const totalPoints = game.cards.length * game.rounds.length
  return [Team.Red, Team.Blue].find(
    (team) => teamScore(team, game.turns, game.players) * 2 > totalPoints
  )
}
