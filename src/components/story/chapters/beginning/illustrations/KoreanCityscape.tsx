export default function KoreanCityscape() {
  return (
    <svg
      viewBox="0 0 400 320"
      width="100%"
      role="img"
      aria-label="Seoul skyline, traditional Korean palace and hanbok figures"
      fill="none"
    >
      <ellipse
        cx="200" cy="279" rx="181" ry="23"
        fill="#181c20"
        stroke="#ffffff"
        strokeOpacity=".08"
      />


      {/* Evening atmosphere */}
      <defs>
        <radialGradient id="seoul-night-atmosphere">
          <stop offset="0%" stopColor="#304d79" stopOpacity=".48" />
          <stop offset="65%" stopColor="#263b60" stopOpacity=".22" />
          <stop offset="100%" stopColor="#263b60" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse
        className="seoul-night-glow"
        cx="230" cy="155" rx="220" ry="165"
        fill="url(#seoul-night-atmosphere)"
      />

      {/* Distant mountain silhouettes */}
      <path
        className="seoul-mountains"
        d="M10 222L68 156L112 193L174 118L231 181L289 137L390 222Z"
        fill="#34413f"
        fillOpacity=".6"
      />

      {/* N Seoul Tower: original stylised architectural illustration */}
      <g transform="translate(201 -12) scale(.76)">
        {/* Slender concrete shaft */}
        <path
          className="seoul-tower-shaft"
          d="M-6 116H6L8 220H-8Z"
          fill="#c5cbc6"
          stroke="#aab7b5"
          strokeWidth=".6"
        />

        {/* Lower circular platforms */}
        <ellipse cx="0" cy="179" rx="13" ry="3"
          fill="#9aa7a7" />
        <path d="M-10 179V192H10V179"
          fill="#7c9299" />
        <ellipse cx="0" cy="192" rx="13" ry="3"
          fill="#b3bfbc" />

        {[-7, -3.5, 0, 3.5, 7].map((x) => (
          <path
            key={x}
            d={`M${x} 180v11`}
            stroke="#d4ded9"
            strokeWidth=".8"
          />
        ))}

        {/* Observation deck structure */}
        <path
          d="M-17 93Q0 88 17 93V119Q0 125 -17 119Z"
          fill="#7d9097"
          stroke="#c1ccc9"
          strokeWidth=".7"
        />

        <path
          d="M-14 83Q0 78 14 83V94H-14Z"
          fill="#a3b1b1"
        />

        <path
          d="M-10 77Q0 73 10 77V84H-10Z"
          fill="#bac4c1"
        />

        {/* Observation deck window bands */}
        {[88, 97, 106, 115].map((y, row) => (
          <g key={y}>
            <path
              d={`M-14 ${y}Q0 ${y + 3} 14 ${y}`}
              stroke="#46585e"
              strokeWidth="4"
            />

            {[-11, -7, -3, 1, 5, 9].map((x) => (
              <rect
                key={x}
                className="seoul-tower-window"
                x={x}
                y={y - 1 + (row % 2) * .3}
                width="2.5"
                height="3"
                rx=".3"
                fill="#f2d7a0"
              />
            ))}
          </g>
        ))}

        {/* Communications structure */}
        <path
          d="M-5 76V54H5V76M-3 54V32H3V54M-1.5 32V10H1.5V32"
          fill="#829399"
          stroke="#c2cecb"
          strokeWidth=".8"
        />

        {[38, 47, 57, 63, 69].map((y) => (
          <path
            key={y}
            d={`M-5 ${y}H5`}
            stroke="#d2d9d4"
            strokeWidth="1"
          />
        ))}

        <path
          d="M0 10V0"
          stroke="#c9d1ce"
          strokeWidth="1"
        />

        {/* Antenna beacon */}
        <circle
          className="seoul-tower-beacon"
          cx="0" cy="1" r="2"
          fill="#e97872"
        />
      </g>

      {/* Contemporary Seoul skyline */}
      {[0, 1, 2, 3].map((building) => {
        const heights = [105, 160, 130, 88];
        const x = 169 + building * 48;
        const h = heights[building];

        return (
          <g key={building}>
            <rect
              className="seoul-building"
              x={x} y={263 - h}
              width="42" height={h}
              fill={["#45555c", "#596970", "#48595f", "#65716e"][building]}
              stroke="#d7ded9"
              strokeOpacity=".25"
            />

            {Array.from(
              { length: Math.floor(h / 17) - 1 },
              (_, floor) => (
                <g key={floor}>
                  {[0, 1, 2].map((column) => (
                    <rect
                      key={column}
                      x={x + 6 + column * 11}
                      y={274 - h + floor * 17}
                      width="6"
                      height="8"
                      fill="#d7c4a7"
                      className={
                        (floor * 7 + column * 3 + building) % 5 === 0
                          ? "seoul-window-dark"
                          : `seoul-window seoul-light-${(floor * 3 + column * 7 + building * 2) % 5}`
                      }
                      fillOpacity=".2"
                    />
                  ))}
                </g>
              )
            )}
          </g>
        );
      })}


      {/* Traditional Korean palace */}
      <path
        d="M30 259H228L216 269H42Z"
        fill="#a7a294"
      />

      <rect
        x="49" y="193" width="160" height="66"
        fill="#b5a88c"
      />

      {[0, 1, 2, 3, 4].map((column) => (
        <rect
          key={column}
          x={48 + column * 38}
          y="190"
          width="8"
          height="69"
          fill="#95645b"
        />
      ))}

      <rect
        x="112" y="211" width="36" height="48"
        fill="#435b50"
      />

      <path
        d="M24 193Q65 186 83 160Q128 174 175 160Q194 186 234 193L222 204H36Z"
        fill="#526b60"
        stroke="#b6c2ad"
        strokeOpacity=".7"
      />

      <path
        d="M50 160Q87 153 100 131Q129 141 157 131Q174 153 208 160L195 169H63Z"
        fill="#455d55"
        stroke="#b6c2ad"
        strokeOpacity=".7"
      />

      <path
        d="M44 198H215M70 164H189"
        stroke="#d3b48c"
        strokeOpacity=".7"
        strokeWidth="2"
      />

      {/* Decorative dancheong-inspired details */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((detail) => (
        <rect
          key={detail}
          x={48 + detail * 21}
          y="205"
          width="12"
          height="4"
          rx="1"
          fill={detail % 2 === 0 ? "#789589" : "#a96d5d"}
        />
      ))}

      {/* Hanbok figure one */}
      <g transform="translate(244 213)">
        <circle cx="0" cy="0" r="9" fill="#d7b59b" />
        <path
          d="M-9 0Q-12 -14 0 -13Q12 -14 9 0Q0 -8 -9 0Z"
          fill="#27292c"
        />
        <path
          d="M-11 12L-20 29L-10 33L-6 24H6L10 33L20 29L11 12Z"
          fill="#e0d4bd"
        />
        <path
          d="M-8 25Q-20 43 -23 66H23Q20 43 8 25Z"
          fill="#ad7984"
        />
        <path
          d="M-6 13L7 25M7 13L-3 22"
          stroke="#b08a72"
          strokeWidth="2"
        />
      </g>

      {/* Hanbok figure two */}
      <g transform="translate(303 207)">
        <circle cx="0" cy="0" r="9" fill="#d7b59b" />
        <path
          d="M-10 -2Q-12 -15 0 -15Q12 -15 10 -2Z"
          fill="#292c30"
        />
        <path
          d="M-12 12L-23 36L-12 40L-7 27H7L12 40L23 36L12 12Z"
          fill="#8caaa0"
        />
        <path
          d="M-10 27L-15 64H-2L0 42L2 64H15L10 27Z"
          fill="#c8c0af"
        />
        <path
          d="M-8 12L7 27M7 12L-3 23"
          stroke="#e0d4bd"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}
