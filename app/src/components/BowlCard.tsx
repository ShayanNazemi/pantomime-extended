import { Box, Card, styled, ThemeProvider } from "@material-ui/core"
import * as React from "react"
import { cardTheme } from "theme"

function BowlCard(props: { children: React.ReactNode; padding?: number }) {
  return (
    <ThemeProvider theme={cardTheme}>
      <StyledCard elevation={8}>
        <Box
          display="flex"
          justifyContent="center"
          p={props.padding || 4}
          alignContent="center"
        >
          {props.children}
        </Box>
      </StyledCard>
    </ThemeProvider>
  )
}

const StyledCard = styled(Card)({
  alignItems: "center",
  display: "flex",
  justifyContent: "center",
  minHeight: 150,
  width: 250,
  // paper lit from above
  backgroundImage: "linear-gradient(#FBF4E6, #E9DBC5)",
})

export default BowlCard
