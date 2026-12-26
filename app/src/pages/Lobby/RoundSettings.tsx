import { Box, ListItem, ListItemText } from "@material-ui/core"
import RoundSettingsList from "components/RoundSettingsList"
import { CurrentGameContext } from "contexts/CurrentGame"
import { roundName } from "lib/rounds"
import * as React from "react"
import { useTranslation } from "react-i18next"

function RoundSettings() {
  const { t } = useTranslation()
  const currentGame = React.useContext(CurrentGameContext)

  return (
    <RoundSettingsList>
      {currentGame.rounds.map((round, index) => {
        return (
          <ListItem key={round.id}>
            <ListItemText>
              <Box pl={2}>
                {index + 1}. {roundName(t, round.value)}
              </Box>
            </ListItemText>
          </ListItem>
        )
      })}
    </RoundSettingsList>
  )
}

export default RoundSettings
