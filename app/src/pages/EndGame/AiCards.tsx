import { Box, Chip, Typography } from "@material-ui/core"
import StarRating from "components/StarRating"
import { CurrentGameContext } from "contexts/CurrentGame"
import { CurrentPlayerContext, PlayerRole } from "contexts/CurrentPlayer"
import { NotificationContext } from "contexts/Notification"
import { useAiCardRatingsQuery, useRateAiCardMutation } from "generated/graphql"
import { useTitleStyle } from "index"
import { filter, isEmpty } from "lodash"
import * as React from "react"
import { useTranslation } from "react-i18next"
import { palette } from "theme"

/** Reveals the AI's cards. The host can rate them, which steers future games. */
function AiCards() {
  const { t } = useTranslation()
  const titleClasses = useTitleStyle()
  const currentGame = React.useContext(CurrentGameContext)
  const currentPlayer = React.useContext(CurrentPlayerContext)
  const notification = React.useContext(NotificationContext)
  const isHost = currentPlayer.role === PlayerRole.Host

  const { data } = useAiCardRatingsQuery({
    variables: { gameId: currentGame.id },
    fetchPolicy: "network-only",
    skip: !isHost,
  })
  const [rateAiCard] = useRateAiCardMutation()
  // Ratings given on this page, shown before the server confirms them.
  const [newRatings, setNewRatings] = React.useState<Record<string, number>>({})

  const aiCards = filter(currentGame.cards, "is_ai")
  if (isEmpty(aiCards)) {
    return null
  }

  const savedStars = (cardId: string) =>
    data?.ai_card_ratings.find((rating) => rating.card_id === cardId)?.stars ||
    0

  const rate = async (cardId: string, stars: number) => {
    const previous = newRatings[cardId] ?? savedStars(cardId)
    setNewRatings((ratings) => ({ ...ratings, [cardId]: stars }))
    try {
      await rateAiCard({ variables: { cardId, stars } })
    } catch (_) {
      setNewRatings((ratings) => ({ ...ratings, [cardId]: previous }))
      notification.send(
        t("end.aiCards.rateFailed", "Couldn't save the rating. Try again.")
      )
    }
  }

  const chip = (word: string) => (
    <Chip
      label={word}
      style={{ backgroundColor: palette.ivory, color: palette.ink }}
    />
  )

  return (
    <>
      <Typography variant="h5" className={titleClasses.title}>
        {t("end.aiCards.heading", "The mystery cards, revealed!")}
      </Typography>
      {t("end.aiCards.description", "The AI slipped these into the hat:")}
      {isHost ? (
        <>
          <Box pt={1}>
            {aiCards.map((card) => (
              <Box
                key={card.id}
                display="flex"
                flexWrap="wrap"
                alignItems="center"
                justifyContent="space-between"
                py={0.5}
              >
                {chip(card.word)}
                <StarRating
                  label={card.word}
                  value={newRatings[card.id] ?? savedStars(card.id)}
                  onChange={(stars) => rate(card.id, stars)}
                />
              </Box>
            ))}
          </Box>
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
            <React.Fragment key={card.id}>{chip(card.word)}</React.Fragment>
          ))}
        </Box>
      )}
    </>
  )
}

export default AiCards
