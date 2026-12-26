import { Chip } from "@material-ui/core"
import LoopIcon from "@material-ui/icons/Loop"
import { Team, TeamColor } from "lib/team"
import * as React from "react"
import { muted } from "theme"

interface Props {
  username?: string
  team?: string | null | undefined
  handleDelete?: () => void
  handleSwitch?: () => void
}

const PlayerChip: React.FC<Props> = (props) => {
  const username =
    props.username ?? (props.children ? String(props.children) : "")
  return (
    <Chip
      avatar={
        props.handleSwitch && (
          <LoopIcon
            style={{
              color: muted,
              backgroundColor: "transparent",
              cursor: "pointer",
            }}
            onClick={props.handleSwitch}
          ></LoopIcon>
        )
      }
      key={username}
      style={
        props.team
          ? {
              color: TeamColor[props.team as Team],
              borderColor: TeamColor[props.team as Team],
            }
          : undefined
      }
      variant="outlined"
      size="small"
      label={username}
      onDelete={props.handleDelete}
    ></Chip>
  )
}

export default PlayerChip
