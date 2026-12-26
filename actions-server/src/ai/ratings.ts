import { getSdk } from "../generated/graphql"
import { Examples } from "./prompt"
import { sampleSize } from "./random"
import { wordKey } from "./words"

// Enough to show the AI the group's taste without the prompt growing forever.
const MAX_EXAMPLES = 15

export type RatedWords = {
  examples: Examples
  disliked: string[] // every 1-star word, including those not used as examples
}

/** Sorts ratings (newest first) into examples. Only 5 and 1 stars are used. */
export function sortRatings(
  ratings: Array<{ word: string; stars: number }>
): RatedWords {
  // The same word can be rated in several games; the newest rating counts.
  const newest = new Map<string, { word: string; stars: number }>()
  for (const rating of ratings) {
    const key = wordKey(rating.word)
    if (!newest.has(key)) {
      newest.set(key, rating)
    }
  }
  const withStars = (stars: number) =>
    [...newest.values()]
      .filter((rating) => rating.stars === stars)
      .map((rating) => rating.word)

  const disliked = withStars(1)
  return {
    examples: {
      good: sampleSize(withStars(5), MAX_EXAMPLES),
      bad: sampleSize(disliked, MAX_EXAMPLES),
    },
    disliked,
  }
}

/** Ratings only improve the words, so a failure here never stops a game. */
export async function fetchRatedWords(
  client: Pick<ReturnType<typeof getSdk>, "AiCardRatings">
): Promise<RatedWords | undefined> {
  try {
    const { data } = await client.AiCardRatings()
    return sortRatings(data?.ai_card_ratings || [])
  } catch (e) {
    console.error("Could not read the ratings:", e)
    return undefined
  }
}
