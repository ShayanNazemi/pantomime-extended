import { compact } from "lodash"

// Persian lists are usually separated with "،", and pasted ones with new lines.
export function parseWordList(wordList: string) {
  return compact(wordList.split(/[,،\n]/).map((word) => word.trim()))
}

/**
 * Key for comparing words, so that spelling variants count as the same card:
 * Arabic/Persian ye and kaf, alef variants, diacritics, spaces, half-spaces.
 * Keep in sync with actions-server/src/ai/words.ts.
 */
export function wordKey(word: string) {
  return word
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[يىئ]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[آأإٱ]/g, "ا")
    .replace(/ؤ/g, "و")
    .replace(/[ةۀ]/g, "ه")
    .replace(/[\s\u200c\u200d\u200e\u200f.,،؛:!؟?"'«»()\-_]/g, "")
}
