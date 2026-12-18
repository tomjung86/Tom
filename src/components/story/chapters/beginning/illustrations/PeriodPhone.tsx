import { useId } from "react";

interface PeriodPhoneProps {
  connected?: boolean;
  label?: string;
  timer?: string;
}

export default function PeriodPhone({
  connected = false,
  label = "English lesson",
  timer = "00:00",
}: PeriodPhoneProps) {
  const id = useId();

  return (
    <svg
      viewBox="0 0 180 320"
      role="img"
      aria-label={connected ? "Mobile phone connected" : "Period mobile phone"}
      style={{ display: "block", width: "100%", height: "auto" }}
    >
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#777d84" />
          <stop offset=".45" stopColor="#35393f" />
          <stop offset="1" stopColor="#17191d" />
        </linearGradient>

        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#686e75" />
          <stop offset=".5" stopColor="#c4c8cc" />
          <stop offset="1" stopColor="#686e75" />
        </linearGradient>

        <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#c7d4ae" />
          <stop offset="1" stopColor="#859878" />
        </linearGradient>
      </defs>

      <rect
        x="26" y="8" width="128" height="304" rx="27"
        fill={`url(#${id}-body)`}
        stroke="#8b9096"
        strokeWidth="1.5"
      />

      <rect
        x="32" y="15" width="116" height="290" rx="23"
        fill="none"
        stroke="#ffffff"
        strokeOpacity=".12"
      />

      <rect x="65" y="26" width="50" height="7" rx="3.5" fill="#15171a" />

      {Array.from({ length: 7 }, (_, index) => (
        <circle
          key={index}
          cx={72 + index * 6}
          cy="29.5"
          r="1.1"
          fill="#686c71"
        />
      ))}

      <rect
        x="40" y="47" width="100" height="101" rx="7"
        fill="#111417"
        stroke="#777c81"
      />

      <rect
        x="46" y="53" width="88" height="89" rx="3"
        fill={`url(#${id}-screen)`}
      />

      <g fill="#34432e">
        <rect x="52" y="59" width="2" height="4" />
        <rect x="56" y="57" width="2" height="6" />
        <rect x="60" y="55" width="2" height="8" />

        <rect x="117" y="57" width="10" height="5" rx="1" fill="none" stroke="#34432e" />
        <rect x="119" y="58" width="6" height="3" />
        <rect x="128" y="58" width="1" height="3" />
      </g>

      <g
        fill="#34432e"
        textAnchor="middle"
        fontFamily="monospace"
      >
        <text x="90" y="83" fontSize="8">
          {connected ? "CONNECTED" : "READY"}
        </text>

        <text x="90" y="100" fontSize="8">
          {label}
        </text>

        <text x="90" y="121" fontSize="15">
          {timer}
        </text>
      </g>

      <rect
        x="43" y="159" width="94" height="48" rx="12"
        fill={`url(#${id}-metal)`}
        stroke="#34383d"
      />

      <rect
        x="69" y="163" width="42" height="39" rx="9"
        fill="#454a50"
        stroke="#17191c"
      />

      <rect
        x="78" y="172" width="24" height="21" rx="5"
        fill="#737980"
        stroke="#a2a7ad"
      />

      <path
        d="M50 183Q55 174 61 183"
        fill="none"
        stroke="#9bd0a0"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M119 183Q125 174 131 183"
        fill="none"
        stroke="#d08b87"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map(
        (number, index) => {
          const x = 42 + (index % 3) * 33;
          const y = 214 + Math.floor(index / 3) * 19;

          return (
            <g key={number}>
              <rect
                x={x} y={y} width="29" height="15" rx="4"
                fill="#41464c"
                stroke="#202328"
              />

              <path
                d={`M${x + 5} ${y + 2}H${x + 24}`}
                stroke="#ffffff"
                strokeOpacity=".16"
              />

              <text
                x={x + 14.5}
                y={y + 10.5}
                fill="#e0e3e5"
                textAnchor="middle"
                fontSize="8"
                fontFamily="monospace"
              >
                {number}
              </text>
            </g>
          );
        }
      )}

      <circle cx="90" cy="298" r="2" fill="#17191c" />
    </svg>
  );
}
