import styles from "./ArrivalMap.module.css";

export default function ArrivalMap() {
  return (
    <svg
      viewBox="0 0 800 460"
      className={styles.map}
      role="img"
      aria-label="Illustrated journey from the Netherlands to South Korea"
    >
      <defs>
        <pattern
          id="arrival-grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M40 0H0V40"
            fill="none"
            stroke="#ffffff"
            strokeOpacity=".045"
          />
        </pattern>

        <linearGradient id="arrival-route">
          <stop offset="0" stopColor="#eac5a1" stopOpacity=".4" />
          <stop offset="1" stopColor="#eac5a1" />
        </linearGradient>
      </defs>

      <rect width="800" height="460" fill="#15171c" />

      <rect width="800" height="460" fill="url(#arrival-grid)" />

      <g
        fill="none"
        stroke="#737984"
        strokeOpacity=".22"
        strokeWidth="1.2"
      >
        <ellipse cx="400" cy="230" rx="340" ry="180" />
        <ellipse cx="400" cy="230" rx="240" ry="180" />
        <ellipse cx="400" cy="230" rx="120" ry="180" />

        <path d="M60 230H740" />
        <path d="M100 150Q400 205 700 150" />
        <path d="M100 310Q400 255 700 310" />
      </g>

      <g
        fill="#8b919b"
        fillOpacity=".12"
        stroke="#8b919b"
        strokeOpacity=".32"
        strokeWidth="1.2"
      >
        <path d="M158 166L180 140 211 137 224 113
          250 121 270 105 303 118 329 110
          365 124 399 114 429 127 461 116
          502 133 537 127 565 151 604 150
          641 177 652 203 622 213 605 240
          577 250 556 283 527 272 501 243
          474 246 453 286 429 278 410 240
          375 229 348 206 318 219 291 204
          264 220 243 201 217 204 190 187Z" />

        <path d="M222 231L258 220 296 238
          321 273 299 323 272 355 249 330
          238 291 212 262Z" />

        <path d="M598 316L634 299 676 316
          687 350 652 366 609 352Z" />
      </g>

      <path
        className={styles.route}
        pathLength={1000}
        d="M222 170Q410 -10 611 209"
        fill="none"
        stroke="url(#arrival-route)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 7"
      />

      <g fill="#eac5a1">
        <circle cx="222" cy="170" r="4" />
        <circle cx="611" cy="209" r="5" />
      </g>

      <circle
        className={styles.pulse}
        cx="611"
        cy="209"
        r="12"
        fill="none"
        stroke="#eac5a1"
      />

      <g
        fill="#d4d5d8"
        fontSize="15"
        letterSpacing="2"
      >
        <text x="110" y="204">NETHERLANDS</text>
        <text x="565" y="249">SOUTH KOREA</text>
      </g>

      <text
        x="400"
        y="420"
        textAnchor="middle"
        fill="#92949a"
        fontSize="10"
        letterSpacing="3"
      >
        2006 / AN ILLUSTRATED JOURNEY
      </text>
    </svg>
  );
}
