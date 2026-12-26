import { Box, IconButton } from "@material-ui/core"
import StarIcon from "@material-ui/icons/Star"
import StarBorderIcon from "@material-ui/icons/StarBorder"
import * as React from "react"
import { useTranslation } from "react-i18next"
import { muted, palette } from "theme"

const STARS = [1, 2, 3, 4, 5]

function StarRating(props: {
  label: string
  value: number // 0 when not rated yet
  onChange: (stars: number) => void
}) {
  const { t } = useTranslation()

  return (
    <Box display="flex" role="group" aria-label={props.label}>
      {STARS.map((stars) => {
        const filled = stars <= props.value
        return (
          <IconButton
            key={stars}
            aria-label={t("end.aiCards.stars", "{{ count }} star", {
              count: stars,
              defaultValue_plural: "{{ count }} stars",
            })}
            aria-pressed={stars === props.value}
            onClick={() => props.onChange(stars)}
            style={{ color: filled ? palette.candle : muted, padding: 6 }}
          >
            {filled ? <StarIcon /> : <StarBorderIcon />}
          </IconButton>
        )
      })}
    </Box>
  )
}

export default StarRating
