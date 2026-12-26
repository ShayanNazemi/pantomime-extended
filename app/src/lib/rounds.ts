import { TFunction } from "i18next"
import { capitalize, includes } from "lodash"

const BUILT_IN_ROUNDS = ["taboo", "password", "charades"]

/** Display name of a round; rounds the host typed in are shown as written. */
export function roundName(t: TFunction, value: string) {
  const key = value.toLowerCase()
  return includes(BUILT_IN_ROUNDS, key)
    ? t(`howToPlay.round.${key}.name`, capitalize(value))
    : capitalize(value)
}
