import { useId } from "react";

export default function Roadster() {
  const id = useId();

  return (
    <svg viewBox="0 0 900 300" width="100%" fill="none"
      role="img" aria-label="Stylised BMW Z4 E85 roadster">
      <defs>
        <linearGradient id={`${id}-paint`} x2="0" y2="1">
          <stop offset="0" stopColor="#aab3bb" />
          <stop offset=".45" stopColor="#68747f" />
          <stop offset="1" stopColor="#303940" />
        </linearGradient>
      </defs>

      <ellipse cx="450" cy="265" rx="365" ry="12"
        fill="#000" opacity=".25" />

      <path d="M340 119L478 43L493 53L398 125Z"
        fill="#53636e" fillOpacity=".35"
        stroke="#aeb9c2" strokeWidth="2" />

      <path d="M340 119L478 43L493 53"
        stroke="#c5cdd3" strokeWidth="4" />

      <path d="M603 123L590 64Q589 55 600 56L611 57
        Q619 59 622 69L640 125Z"
        fill="#39434b" stroke="#89959f" strokeWidth="2" />

      <path d="M567 123L561 88Q559 74 572 74
        Q585 74 588 90L592 123Z"
        fill="#39434b" stroke="#89959f" strokeWidth="2" />

      <path d="M68 206Q64 171 91 151
        Q188 111 327 116L410 125L580 126
        Q637 101 685 111L799 136L823 135
        L827 172L842 193L834 233L793 244
        H744Q740 178 683 178Q625 178 620 244
        H283Q279 178 221 178Q163 178 158 244
        H88L73 229Z"
        fill={`url(#${id}-paint)`}
        stroke="#c0c9d0" strokeWidth="2" />

      <path d="M91 151Q215 122 340 130L595 146
        Q647 143 685 126L806 150"
        stroke="#d4dbe0" strokeOpacity=".85" strokeWidth="1.7" />

      <path d="M399 128L282 213
        Q410 250 565 225Q596 219 605 147"
        stroke="#26323b" strokeWidth="2.5" />

      <path d="M399 128L388 232"
        stroke="#26323b" strokeWidth="1.8" />

      <path d="M285 213Q438 218 592 208"
        stroke="#b9c5cd" strokeOpacity=".65" />

      <circle cx="342" cy="171" r="9"
        stroke="#d0d7dc" strokeWidth="2" />
      <circle cx="342" cy="171" r="4" fill="#7297ad" />

      <path d="M77 171L145 150Q132 177 84 184Z"
        fill="#dce4e9" stroke="#8999a4" />

      <path d="M811 151L827 150L828 174L816 172Z"
        fill="#aa5559" />

      <path d="M392 125Q400 105 425 110
        Q440 114 425 125Z"
        fill="#8d9ba5" stroke="#b8c4cc" />

      <path d="M550 150H577" stroke="#c6cfd5"
        strokeWidth="3" strokeLinecap="round" />

      {[221, 683].map((x) => (
        <g key={x} transform={`translate(${x} 229)`}>
          <circle r="49" fill="#171c21" stroke="#59636b" />
          <circle r="35" fill="#414c55" stroke="#a9b4bd" />
          {[0, 72, 144, 216, 288].map((angle) => (
            <path key={angle} transform={`rotate(${angle})`}
              d="M-5 -7L-12 -31H-5L3 -11L10 -31H15L6 -7Z"
              fill="#b6c0c8" />
          ))}
          <circle r="8" fill="#a5b1ba" />
          <circle r="4" fill="#536b80" />
        </g>
      ))}
    </svg>
  );
}
