import { List } from "@material-ui/core"
import * as React from "react"
import { muted } from "theme"

function RoundSettingsList(props: { children: React.ReactNode }) {
  return (
    <List
      style={{
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(243, 233, 216, 0.3)",
        borderRadius: 4,
        color: muted,
      }}
    >
      {props.children}
    </List>
  )
}

export default RoundSettingsList
