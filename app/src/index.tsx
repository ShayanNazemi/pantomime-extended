import {
  Container,
  CssBaseline,
  jssPreset,
  makeStyles,
  StylesProvider,
  ThemeProvider,
} from "@material-ui/core"
import ApolloWrapper from "ApolloWrapper"
import App from "App"
import AuthWrapper from "AuthWrapper"
import { HatLoading } from "components/Hat/HatLoading"
import "fonts.css"
import "index.css"
import { create } from "jss"
import rtl from "jss-rtl"
import React, { Suspense } from "react"
import ReactDOM from "react-dom"
import * as serviceWorker from "serviceWorker"
import { theme, titleFont } from "theme"
import "./i18n"

export const useTitleStyle = makeStyles({
  title: {
    fontFamily: titleFont,
    fontWeight: 600,
  },
})

// Mirrors margins, paddings and positions for right-to-left.
const jss = create({ plugins: [...jssPreset().plugins, rtl()] })

ReactDOM.render(
  <React.StrictMode>
    <AuthWrapper>
      <ApolloWrapper>
        <StylesProvider jss={jss}>
          <ThemeProvider theme={theme}>
            <CssBaseline>
              <Container maxWidth="sm" style={{ marginTop: "30px" }}>
                <Suspense fallback={<HatLoading />}>
                  <App />
                </Suspense>
              </Container>
            </CssBaseline>
          </ThemeProvider>
        </StylesProvider>
      </ApolloWrapper>
    </AuthWrapper>
  </React.StrictMode>,
  document.getElementById("root")
)

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister()
