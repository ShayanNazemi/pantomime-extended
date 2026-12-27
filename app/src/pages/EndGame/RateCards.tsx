import { Box, Chip } from "@material-ui/core"
import StarRating from "components/StarRating"
import { CurrentGameContext } from "contexts/CurrentGame"
import { NotificationContext } from "contexts/Notification"
import * as React from "react"
import { useTranslation } from "react-i18next"
import { palette } from "theme"

type Cards = React.ContextType<typeof CurrentGameContext>["cards"]

export function CardChip(props: { word: string }) {
  return (
    <Chip
      label={props.word}
      style={{ backgroundColor: palette.ivory, color: palette.ink }}
    />
  )
}

/** A list of cards with stars. `onRate` saves a rating, or throws. */
function RateCards(props: {
  cards: Cards
  saved: Array<{ card_id?: string | null; stars?: number | null }>
  onRate: (cardId: string, stars: number) => Promise<unknown>
}) {
  const { t } = useTranslation()
  const notification = React.useContext(NotificationContext)
  // Ratings given on this page, shown before the server confirms them.
  const [newRatings, setNewRatings] = React.useState<Record<string, number>>({})

  const starsOf = (cardId: string) =>
    newRatings[cardId] ??
    props.saved.find((rating) => rating.card_id === cardId)?.stars ??
    0

  const rate = async (cardId: string, stars: number) => {
    const previous = starsOf(cardId)
    setNewRatings((ratings) => ({ ...ratings, [cardId]: stars }))
    try {
      await props.onRate(cardId, stars)
    } catch (_) {
      setNewRatings((ratings) => ({ ...ratings, [cardId]: previous }))
      notification.send(
        t("end.rateFailed", "Couldn't save the rating. Try again.")
      )
    }
  }

  return (
    <Box pt={1}>
      {props.cards.map((card) => (
        <Box
          key={card.id}
          display="flex"
          flexWrap="wrap"
          alignItems="center"
          justifyContent="space-between"
          py={0.5}
        >
          <CardChip word={card.word} />
          <StarRating
            label={card.word}
            value={starsOf(card.id)}
            onChange={(stars) => rate(card.id, stars)}
          />
        </Box>
      ))}
    </Box>
  )
}

export default RateCards
