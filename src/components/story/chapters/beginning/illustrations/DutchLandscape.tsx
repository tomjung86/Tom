export default function DutchLandscape() {
  return (
    <svg
      viewBox="0 0 400 320"
      width="100%"
      role="img"
      aria-label="Dutch windmill, canal houses and tulips"
      fill="none"
    >
      <ellipse
        cx="200" cy="279" rx="181" ry="23"
        fill="#181c20"
        stroke="#ffffff"
        strokeOpacity=".08"
      />

      {/* Canal houses */}
      {[0, 1, 2].map((house) => (
        <g key={house} transform={`translate(${184 + house * 57} 0)`}>
          <path
            d="M0 263V142H8V132H17V121H28V111H39V121H48V132H56V263Z"
            fill={["#76534b", "#82766a", "#4e6461"][house]}
            stroke="#e6d6c2"
            strokeOpacity=".5"
          />

          {[0, 1, 2].map((floor) => (
            <g key={floor}>
              <rect
                x="10" y={151 + floor * 32}
                width="13" height="22" rx="1"
                fill="#d7c4a7"
                fillOpacity=".7"
              />
              <rect
                x="33" y={151 + floor * 32}
                width="13" height="22" rx="1"
                fill="#d7c4a7"
                fillOpacity=".7"
              />
              <path
                d={`M16.5 ${151 + floor * 32}v22M39.5 ${151 + floor * 32}v22`}
                stroke="#49423c"
                strokeWidth="1"
              />
            </g>
          ))}

          <rect
            x="20" y="239"
            width="17" height="24"
            fill="#303b3b"
          />
        </g>
      ))}

      {/* Windmill body */}
      <path
        d="M61 263L77 112H125L145 263Z"
        fill="#82705e"
        stroke="#d9c7af"
        strokeOpacity=".7"
      />

      <path
        d="M67 116L101 79L135 116Z"
        fill="#4d5551"
        stroke="#d9c7af"
        strokeOpacity=".7"
      />

      <path
        d="M79 137L68 246M96 137L93 246M113 137L120 246"
        stroke="#d8c6b1"
        strokeOpacity=".18"
      />

      <rect x="94" y="219" width="20" height="44" rx="9"
        fill="#363c3a"
      />

      <rect x="94" y="167" width="16" height="22" rx="3"
        fill="#e5cba2" fillOpacity=".8"
      />

      {/* Windmill sails */}
      <g className="dutch-windmill-sails">
        {[0, 90, 180, 270].map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle} 101 116)`}
          >
            <path
              d="M101 116V29"
              stroke="#d9cbb7"
              strokeWidth="3"
            />
            <path
              d="M104 35H123V94H104Z"
              fill="#d9cbb7"
              fillOpacity=".15"
              stroke="#d9cbb7"
              strokeOpacity=".8"
            />
            {[0, 1, 2, 3, 4, 5].map((line) => (
              <path
                key={line}
                d={`M104 ${39 + line * 10}h19`}
                stroke="#d9cbb7"
                strokeOpacity=".5"
              />
            ))}
            <path
              d="M113.5 35V94"
              stroke="#d9cbb7"
              strokeOpacity=".5"
            />
          </g>
        ))}
        <circle cx="101" cy="116" r="7" fill="#eac5a1" />
      </g>


      {/* A quiet autobiographical detail */}
      <g transform="translate(215 208)">

        {/* Father */}
        <g transform="translate(0 0)">
          <circle cx="0" cy="0" r="9" fill="#e4c7b1" />
          <path
            d="M-9 0Q-12 -14 0 -13Q12 -14 9 0Q0 -8 -9 0Z"
            fill="#393331"
          />
          <path
            d="M-11 12L-19 36L-11 39L-7 27V43H7V27L11 39L19 36L11 12Z"
            fill="#536573"
          />
          <path
            d="M-8 42L-10 68H-1L0 49L1 68H10L8 42Z"
            fill="#353e46"
          />
        </g>

        {/* Mother */}
        <g transform="translate(38 5)">
          <path
            d="M-10 1Q-13 -15 0 -14Q13 -15 10 1L12 15H-12Z"
            fill="#cbb27b"
          />
          <circle cx="0" cy="0" r="8.5" fill="#e8cbb6" />
          <path
            d="M-9 -3Q-8 -15 2 -11Q10 -9 10 0Q0 -2 -4 -7Z"
            fill="#d8bf8b"
          />
          <path
            d="M-10 11L-17 33L-10 36L-5 23H5L10 36L17 33L10 11Z"
            fill="#d5c8ae"
          />
          <path
            d="M-6 23L-14 48H14L6 23Z"
            fill="#a39282"
          />
          <path
            d="M-8 48V63H-2V48M2 48V63H8V48"
            fill="#e8cbb6"
          />
        </g>

        {/* Older child */}
        <g transform="translate(72 24)">
          <circle cx="0" cy="0" r="7" fill="#c7a184" />
          <path
            d="M-7 0Q-10 -11 0 -10Q10 -11 7 0Q0 -6 -7 0Z"
            fill="#29292b"
          />
          <path
            d="M-8 9L-13 25L-7 28L-5 19V31H5V19L7 28L13 25L8 9Z"
            fill="#839784"
          />
          <path
            d="M-6 30L-7 44H-1L0 34L1 44H7L6 30Z"
            fill="#48575e"
          />
        </g>

        {/* Younger child */}
        <g transform="translate(99 32)">
          <circle cx="0" cy="0" r="6.5" fill="#c7a184" />
          <path
            d="M-6.5 0Q-9 -10 0 -9Q9 -10 6.5 0Q0 -5 -6.5 0Z"
            fill="#29292b"
          />
          <path
            d="M-7 8L-12 21L-6 24L-4 16V26H4V16L6 24L12 21L7 8Z"
            fill="#b47e6d"
          />
          <path
            d="M-5 25L-6 36H-1L0 28L1 36H6L5 25Z"
            fill="#555c62"
          />
        </g>

      </g>

      {/* Canal */}
      <path
        d="M32 278Q200 259 368 278"
        stroke="#829d9f"
        strokeOpacity=".6"
        strokeWidth="2"
      />
      <path
        d="M155 289H302M188 298H330"
        stroke="#829d9f"
        strokeOpacity=".25"
      />

      {/* Tulips */}
      {[0, 1, 2, 3, 4, 5, 6].map((flower) => {
        const x = 28 + flower * 19;
        const y = 246 - (flower % 3) * 8;

        return (
          <g key={flower}>
            <path
              d={`M${x} ${y}v30`}
              stroke="#829779"
              strokeWidth="2"
            />
            <path
              d={`M${x} ${y + 22}q-14 -15 -13 -5q4 9 13 5`}
              fill="#829779"
            />
            <path
              d={`M${x - 7} ${y - 9}q7 8 14 0v8q-7 13 -14 0Z`}
              fill={["#b97569", "#d3ae83", "#a7808e"][flower % 3]}
            />
          </g>
        );
      })}
    </svg>
  );
}
