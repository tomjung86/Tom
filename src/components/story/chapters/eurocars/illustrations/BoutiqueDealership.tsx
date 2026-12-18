import styles from "./BoutiqueDealership.module.css";

function DisplayCar({
  x,
  y,
  color,
}: {
  x: number;
  y: number;
  color: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        cx="78" cy="43" rx="76" ry="8"
        fill="#000" opacity=".25"
      />

      <path
        d="M4 30L16 19L49 14L69 2L102 3
           L124 16L145 20L153 31L149 39
           H132Q128 23 116 23Q104 23 100 39
           H47Q43 23 31 23Q19 23 15 39H4Z"
        fill={color}
        stroke="#c4cbd0"
        strokeWidth=".8"
      />

      <path
        d="M52 14L71 4L100 5L116 15Z"
        fill="#29363e"
        stroke="#88969e"
        strokeWidth=".7"
      />

      <path
        d="M48 19L121 19L104 32H51"
        fill="none"
        stroke="#20282e"
        strokeOpacity=".6"
      />

      {[31, 116].map((wheel) => (
        <g key={wheel}>
          <circle
            cx={wheel} cy="38" r="11"
            fill="#171c20"
          />
          <circle
            cx={wheel} cy="38" r="7"
            fill="#84919b"
          />
          <circle
            cx={wheel} cy="38" r="3"
            fill="#39434a"
          />
        </g>
      ))}

      <path
        d="M7 28L20 23"
        stroke="#e8edf0"
        strokeWidth="2"
      />

      <path
        d="M143 25L151 27"
        stroke="#bb6560"
        strokeWidth="2"
      />
    </g>
  );
}

export default function BoutiqueDealership() {
  return (
    <svg
      viewBox="0 0 1000 580"
      width="100%"
      role="img"
      aria-label="Conceptual illustration of a boutique automotive dealership"
    >
      {/* Architectural site */}

      <g className={styles.foundation}>
        <ellipse
          cx="500" cy="485" rx="410" ry="65"
          fill="#0b1014"
          opacity=".5"
        />

        <path
          d="M105 379L656 379L891 478L339 478Z"
          fill="#414b50"
        />

        <path
          d="M105 379L339 478V494L105 395Z"
          fill="#283136"
        />

        <path
          d="M339 478L891 478V494H339Z"
          fill="#20282d"
        />

        <path
          d="M147 404L665 404L824 470"
          fill="none"
          stroke="#9ba3a5"
          strokeOpacity=".3"
        />
      </g>

      {/* Building structure */}

      <g className={styles.structure}>
        <path
          d="M177 169L693 169L821 228L305 228Z"
          fill="#59636a"
        />

        <path
          d="M177 169L305 228V244L177 185Z"
          fill="#353e45"
        />

        <path
          d="M305 228H821V245H305Z"
          fill="#727b81"
        />

        <path
          d="M177 185L305 245V422L177 362Z"
          fill="#354148"
          fillOpacity=".9"
        />

        <path
          d="M305 245H821V422H305Z"
          fill="#1d292f"
        />

        <path
          d="M305 422H821L693 362H177Z"
          fill="#687075"
        />

        <path
          d="M305 415H821"
          stroke="#a8a8a0"
          strokeWidth="4"
        />

        {/* Interior office */}

        <path
          d="M706 245H821V422H706Z"
          fill="#39454c"
        />

        <rect
          x="726" y="275" width="75" height="66"
          fill="#202b31"
          stroke="#738087"
        />

        <path
          d="M723 374H802V382H723Z"
          fill="#a29b90"
        />

        <path
          d="M735 382V410M790 382V410"
          stroke="#737c80"
          strokeWidth="4"
        />
      </g>

      {/* Warm showroom lighting */}

      <g className={styles.lighting}>
        {[350, 470, 590, 710].map((x) => (
          <g key={x}>
            <path
              d={`M${x} 258L${x - 65} 414H${x + 65}Z`}
              fill="#eac5a1"
              opacity=".055"
            />

            <path
              d={`M${x - 26} 254H${x + 26}`}
              stroke="#eac5a1"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {/* Showroom vehicles */}

      <g className={styles.vehicles}>
        <DisplayCar x={321} y={338} color="#9ba8b1" />
        <DisplayCar x={487} y={338} color="#a27d62" />
        <DisplayCar x={393} y={286} color="#555f67" />
      </g>

      {/* Glass facade */}

      <g className={styles.facade}>
        <path
          d="M305 245H706V422H305Z"
          fill="#9dbac7"
          fillOpacity=".055"
          stroke="#84939b"
          strokeWidth="2"
        />

        {[305, 405, 505, 605, 706, 821].map((x) => (
          <path
            key={x}
            d={`M${x} 245V422`}
            stroke="#9ba7ae"
            strokeWidth="3"
          />
        ))}

        <path
          d="M305 245H821M305 422H821"
          stroke="#a5afb5"
          strokeWidth="3"
        />

        <path
          d="M310 255L382 255L310 365Z
             M512 255L563 255L512 338Z
             M610 255L659 255L610 334Z"
          fill="#e1edf2"
          opacity=".055"
        />

        <rect
          x="706" y="245" width="115" height="177"
          fill="#93aab6"
          fillOpacity=".05"
          stroke="#829097"
        />

        <path
          d="M764 245V422"
          stroke="#8c9aa2"
          strokeWidth="2"
        />

        <path
          d="M755 333V352M773 333V352"
          stroke="#d1d5d7"
          strokeWidth="2"
        />

        <text
          x="563"
          y="216"
          fill="#e4e1da"
          textAnchor="middle"
          fontSize="19"
          fontWeight="400"
          letterSpacing="8"
        >
          EUROCARS
        </text>
      </g>

      {/* Forecourt */}

      <g className={styles.forecourt}>
        <path
          d="M350 440H800M385 455H835"
          stroke="#a0a9ac"
          strokeOpacity=".35"
        />

        {[206, 249, 850].map((x, index) => (
          <g
            key={x}
            transform={`translate(${x} ${index === 2 ? 445 : 391})`}
          >
            <path
              d="M0 0V-29"
              stroke="#776f61"
              strokeWidth="3"
            />
            <ellipse
              cy="-38" rx="12" ry="19"
              fill="#65766b"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
