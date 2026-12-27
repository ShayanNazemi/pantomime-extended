import { Box, Typography } from "@material-ui/core"
import { CurrentGameContext } from "contexts/CurrentGame"
import { CurrentPlayerContext, PlayerRole } from "contexts/CurrentPlayer"
import { useAiCardRatingsQuery, useRateAiCardMutation } from "generated/graphql"
import { useTitleStyle } from "index"
import { filter } from "lodash"
import RateCards, { CardChip } from "pages/EndGame/RateCards"
import * as React from "react"
import { useTranslation } from "react-i18next"

/** Reveals the AI's cards. The host can rate them, which steers future games. */
function AiCards() {
  const { t } = useTranslation()
  const titleClasses = useTitleStyle()
  const currentGame = React.useContext(CurrentGameContext)
  const currentPlayer = React.useContext(CurrentPlayerContext)
  const isHost = currentPlayer.role === PlayerRole.Host

  const { data } = useAiCardRatingsQuery({
    variables: { gameId: currentGame.id },
    fetchPolicy: "network-only",
    skip: !isHost,
  })
  const [rateAiCard] = useRateAiCardMutation()

  const aiCards = filter(currentGame.cards, "is_ai")

  return (
    <>
      <Typography variant="h5" className={titleClasses.title}>
        {t("end.aiCards.heading", "The mystery cards, revealed!")}
      </Typography>
      {t("end.aiCards.description", "The AI slipped these into the hat:")}
      {isHost ? (
        <>
          <RateCards
            cards={aiCards}
            saved={data?.ai_card_ratings || []}
            onRate={(cardId, stars) =>
              rateAiCard({ variables: { cardId, stars } })
            }
          />
          <Typography variant="body2" color="textSecondary">
            {t(
              "end.aiCards.rateHelper",
              "As the host, rate them so the AI writes better cards next time."
            )}
          </Typography>
        </>
      ) : (
        <Box display="flex" flexWrap="wrap" pt={1} style={{ gap: 8 }}>
          {aiCards.map((card) => (
            <CardChip key={card.id} word={card.word} />
          ))}
        </Box>
      )}
    </>
  )
}

export default AiCards
