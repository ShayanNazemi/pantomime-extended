import { Box, Button, Collapse, Typography } from "@material-ui/core"
import { CurrentGameContext } from "contexts/CurrentGame"
import {
  usePlayerPhrasesQuery,
  useRatePlayerPhraseMutation,
} from "generated/graphql"
import { useTitleStyle } from "index"
import { reject } from "lodash"
import RateCards from "pages/EndGame/RateCards"
import * as React from "react"
import { useTranslation } from "react-i18next"

/** Lets the host rate the players' cards, for the pool of phrases to reuse. */
function PlayerCards() {
  const { t } = useTranslation()
  const titleClasses = useTitleStyle()
  const currentGame = React.useContext(CurrentGameContext)
  const [open, setOpen] = React.useState(false)

  const { data } = usePlayerPhrasesQuery({
    variables: { gameId: currentGame.id },
    fetchPolicy: "network-only",
  })
  const [ratePlayerPhrase] = useRatePlayerPhraseMutation()

  const cards = reject(currentGame.cards, "is_ai")

  return (
    <>
      <Typography variant="h5" className={titleClasses.title}>
        {t("end.playerCards.heading", "The players' cards")}
      </Typography>
      {t(
        "end.playerCards.description",
        "Rate them so the good ones can be used again in future games. (Only you, the host, see this)"
      )}
      <Box pt={1}>
        <Button
          variant="outlined"
          size="small"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open
            ? t("end.playerCards.hide", "Hide the cards")
            : t("end.playerCards.show", "Rate {{ count }} cards", {
                count: cards.length,
              })}
        </Button>
      </Box>
      <Collapse in={open} mountOnEnter>
        <RateCards
          cards={cards}
          saved={data?.player_phrases || []}
          onRate={async (cardId, stars) => {
            const result = await ratePlayerPhrase({
              variables: { cardId, stars },
            })
            if (!result.data?.update_player_phrases?.affected_rows) {
              throw new Error("not saved")
            }
          }}
        />
      </Collapse>
    </>
  )
}

export default PlayerCards
