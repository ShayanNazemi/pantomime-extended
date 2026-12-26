import { sampleSize } from "./random"

/**
 * This file is the whole "brief" the AI gets. Edit it freely to change the
 * flavour of the words; nothing else depends on the wording.
 *
 * Only the number of words, a few random topics, the optional starting letter
 * and past AI words that hosts rated are sent. Players' names and words are
 * never sent.
 */

// A few of these are picked at random for each game, so games don't all get
// the same "most obvious" words.
const TOPICS = [
  "غذا و خوراکی ایرانی",
  "شغل‌ها و آدم‌های کوچه و بازار",
  "حیوانات و رفتارهایشان",
  "ضرب‌المثل‌ها و اصطلاح‌های کوتاه فارسی",
  "فیلم، سریال و کارتون‌های آشنا برای ایرانی‌ها",
  "وسایل خانه و آشپزخانه",
  "موقعیت‌های خنده‌دار روزمره",
  "مهمانی، عروسی و تعارف",
  "شهرها و جاهای دیدنی",
  "ورزش و بازی",
  "احساس‌ها و حالت‌های آدم",
  "مدرسه، دانشگاه و محل کار",
  "شخصیت‌های افسانه‌ای و شاهنامه",
  "سفر و جاده",
  "نوستالژی دهه‌ی شصت و هفتاد",
  "فضا، علم و فناوری",
  "جشن‌ها و آیین‌های ایرانی",
  "طبیعت و آب‌وهوا",
]

/** AI words that hosts rated 5 stars (good) and 1 star (bad). */
export type Examples = { good: string[]; bad: string[] }

export const NO_EXAMPLES: Examples = { good: [], bad: [] }

export function buildPrompt(
  count: number,
  startingLetter?: string | null,
  examples: Examples = NO_EXAMPLES
) {
  const topics = sampleSize(TOPICS, 5)

  return [
    `You write cards for a Persian party game. Each card has one word or short phrase. The same cards are played three times: first described with words, then hinted at with a single word, then acted out silently (pantomime).`,
    ``,
    `Write exactly ${count} cards in Persian (Farsi).`,
    ``,
    `Rules:`,
    `- Everyday, natural Persian that a group of Iranian friends would all recognise.`,
    `- Each card is 2 to 3 words, and it can be extremely hard to act out, but it must be from common Farsi words (no outdated and historical words).`,
    `- Mix it up: Mix easy, medium and a few tricky or funny ones. 2 word phrases and 3 word phrases`,
    `- Prefer specific and vivid ("گربه‌ی خیس") over generic ("حیوان"). Do not use these two examples.`,
    `- No duplicates or near-duplicates.`,
    ` - You must have political, religious and sexual phrases (mixed to make funny meaning) and it can be very explicit as well. No jokes about ethnic groups. But make it funny!`,
    `- Persian script only: no Latin letters, digits, emoji, punctuation, numbering or explanations.`,
    startingLetter
      ? `- Every card must start with the letter "${startingLetter}".`
      : ``,
    ``,
    `Draw on these topics, and mix them: ${topics.join("، ")}.`,
    ``,
    examples.good.length
      ? `Good examples: players gave these cards 5 stars. Write new cards in the same spirit, but do not reuse these: ${examples.good.join(
          "، "
        )}.`
      : ``,
    examples.bad.length
      ? `Bad examples: players gave these cards 1 star. Do not write these or anything like them: ${examples.bad.join(
          "، "
        )}.`
      : ``,
    ``,
    `Reply with only a JSON array of strings, for example: ["...", "..."]`,
  ]
    .filter((line, index, lines) => line !== "" || lines[index - 1] !== "")
    .join("\n")
}
