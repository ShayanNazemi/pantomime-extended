import * as React from "react"
import { palette } from "theme"
import "./style.css"

function HatCard(props: {
  className: string
  transform: string
  children: React.ReactNode
}) {
  return (
    <g transform={props.transform}>
      <g className={`hat-card ${props.className}`}>
        <rect
          x={-32}
          y={-44}
          width={64}
          height={100}
          rx={7}
          fill={palette.ivory}
        />
        {props.children}
      </g>
    </g>
  )
}

/** The hat the cards are drawn from. */
function Hat() {
  return (
    <svg className="hat" viewBox="0 0 300 290" aria-hidden="true">
      <defs>
        <linearGradient id="hatFelt" x1="0" x2="1">
          <stop offset="0" stopColor="#140910" />
          <stop offset="0.3" stopColor="#4A2434" />
          <stop offset="0.55" stopColor="#2B131E" />
          <stop offset="1" stopColor="#0E060A" />
        </linearGradient>
        <clipPath id="hatOpening">
          <path d="M0 -80H300V150Q150 192 0 150Z" />
        </clipPath>
      </defs>

      <ellipse cx={150} cy={275} rx={96} ry={9} fill="#000" opacity={0.45} />
      <ellipse cx={150} cy={150} rx={126} ry={26} fill="#3B1C2A" />
      <ellipse cx={150} cy={149} rx={88} ry={16} fill="#080306" />

      <g clipPath="url(#hatOpening)">
        <HatCard
          className="hat-card-1"
          transform="translate(104 92) rotate(-13)"
        >
          <path
            d="M0 -26 L5 -7 L24 0 L5 7 L0 26 L-5 7 L-24 0 L-5 -7Z"
            fill="#B3293A"
          />
        </HatCard>
        <HatCard
          className="hat-card-2"
          transform="translate(196 90) rotate(12)"
        >
          <path
            d="M0 -26 L5 -7 L24 0 L5 7 L0 26 L-5 7 L-24 0 L-5 -7Z"
            fill="#1F7F79"
          />
        </HatCard>
        <HatCard className="hat-card-3" transform="translate(150 70)">
          <circle r={22} fill="#fff" stroke={palette.ink} strokeWidth={2} />
          <path
            d="M-8 -11V3M8 -11V3"
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinecap="round"
          />
          <circle cx={-8} cy={-4} r={3.4} fill={palette.ink} />
          <circle cx={8} cy={-4} r={3.4} fill={palette.ink} />
          <path d="M-7 9Q0 14 7 9Q0 11 -7 9Z" fill="#B3293A" stroke="#B3293A" />
        </HatCard>
      </g>

      <path
        d="M64 158Q150 184 236 158L218 262Q150 284 82 262Z"
        fill="url(#hatFelt)"
      />
      <path
        d="M66 168Q150 194 234 168L229 198Q150 222 71 198Z"
        fill="#B3293A"
      />
      <path
        d="M24 150A126 26 0 0 0 276 150A126 18 0 0 1 238 158Q150 178 62 158A126 18 0 0 1 24 150Z"
        fill="#5A2C3F"
      />
      <path
        d="M24 150A126 26 0 0 0 276 150"
        fill="none"
        stroke={palette.candle}
        strokeWidth={2}
      />
    </svg>
  )
}

export default Hat
