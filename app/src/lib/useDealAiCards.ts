import { CurrentGameContext } from "contexts/CurrentGame"
import { NotificationContext } from "contexts/Notification"
import { useAddAiCardsMutation } from "generated/graphql"
import * as React from "react"
import { useTranslation } from "react-i18next"

/**
 * Asks the server to slip the AI's cards into the hat. The words themselves
 * aren't returned. A failure never blocks the game: it goes on without them.
 */
export function useDealAiCards() {
  const { t } = useTranslation()
  const currentGame = React.useContext(CurrentGameContext)
  const notification = React.useContext(NotificationContext)
  const [addAiCards] = useAddAiCardsMutation()

  return async () => {
    if (!currentGame.num_ai_cards) {
      return
    }
    try {
      const { data } = await addAiCards({
        variables: { gameId: currentGame.id },
      })
      if (!data?.addAiCards) {
        throw new Error("no result from addAiCards")
      }
      if (data.addAiCards.source !== "ai") {
        notification.send(
          t(
            "aiCards.fallback",
            "The AI wasn't fully available, so some mystery cards came from the built-in list."
          )
        )
      }
    } catch (_) {
      notification.send(
        t(
          "aiCards.failed",
          "Couldn't add the mystery cards. The game goes on without them."
        )
      )
    }
  }
}
