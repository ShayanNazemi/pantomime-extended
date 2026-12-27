import { Box, Grid, Typography } from "@material-ui/core"
import PlayerChip from "components/PlayerChip"
import { CurrentGameContext } from "contexts/CurrentGame"
import { CurrentPlayerContext } from "contexts/CurrentPlayer"
import { useTitleStyle } from "index"
import { playerScore, teamScore } from "lib/score"
import { Team, TeamColor } from "lib/team"
import { filter, orderBy } from "lodash"
import * as React from "react"
import { useTranslation } from "react-i18next"
import { muted } from "theme"

/** How many cards each player got their team to guess, team by team. */
function PlayerScores() {
  const { t } = useTranslation()
  const titleClasses = useTitleStyle()
  const { players, turns } = React.useContext(CurrentGameContext)
  const currentPlayer = React.useContext(CurrentPlayerContext)

  const teams = orderBy(
    [Team.Red, Team.Blue].map((team) => ({
      team,
      score: teamScore(team, turns, players),
      players: orderBy(
        filter(players, { team }).map((player) => ({
          ...player,
          score: playerScore(player.id, turns),
        })),
        "score",
        "desc"
      ),
    })),
    "score",
    "desc"
  )

  return (
    <>
      <Typography variant="h5" className={titleClasses.title}>
        {t("end.players.heading", "Everyone's score")}
      </Typography>
      {t(
        "end.players.description",
        "How many cards each player got their team to guess:"
      )}
      <Grid container spacing={2} style={{ paddingTop: 8 }}>
        {teams.map(({ team, score, players }) => (
          <Grid item xs={12} sm={6} key={team}>
            <Box
              display="flex"
              justifyContent="space-between"
              pb={0.5}
              style={{
                color: TeamColor[team],
                borderBottom: `1px solid ${TeamColor[team]}`,
              }}
            >
              <Typography variant="h6">
                {t(`teams.teamName.${team}`, `Team ${team}`)}
              </Typography>
              <Typography variant="h6">{score}</Typography>
            </Box>
            {players.map((player) => (
              <Box
                key={player.id}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                pt={1}
              >
                <Box display="flex" alignItems="center" style={{ gap: 8 }}>
                  <PlayerChip team={team}>{player.username}</PlayerChip>
                  {player.id === currentPlayer.id && (
                    <span style={{ color: muted }}>
                      {t("end.players.you", "(you)")}
                    </span>
                  )}
                </Box>
                <span>{player.score}</span>
              </Box>
            ))}
          </Grid>
        ))}
      </Grid>
    </>
  )
}

export default PlayerScores
