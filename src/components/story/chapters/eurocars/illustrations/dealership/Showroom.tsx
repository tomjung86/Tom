export default function Showroom() {
  return (
    <g>
      {/* Landscape and forecourt */}
      <ellipse cx="500" cy="460" rx="465" ry="100" fill="#101518" />
      <path
        d="M55 390L745 305L950 440L260 530Z"
        fill="#353d40"
      />
      <path
        d="M80 405L265 505L920 430"
        fill="none"
        stroke="#858b89"
        strokeOpacity=".35"
      />

      {/* Forecourt parking bays */}
      <g
        fill="none"
        stroke="#c2c5bc"
        strokeWidth="1.5"
        opacity=".24"
      >
        <path d="M70 382L810 382" />
        <path d="M70 382L95 337" />
        <path d="M215 382L240 337" />
        <path d="M360 382L385 337" />
        <path d="M505 382L530 337" />
        <path d="M650 382L675 337" />
        <path d="M795 382L820 337" />
      </g>

      {/* Architectural volume */}
      <path d="M135 125L755 125L870 72L250 72Z" fill="#879092" />
      <path d="M755 125L870 72V270L755 325Z" fill="#454f54" />
      <rect x="135" y="125" width="620" height="200" fill="#5c676c" />

      {/* Interior behind glass */}
      <rect x="151" y="145" width="588" height="164" fill="#28343a" />
      <rect x="151" y="245" width="588" height="64" fill="#41494b" />

      {/* Interior lighting */}
      {[180, 300, 420, 540, 660].map((x) => (
        <path
          key={x}
          d={`M${x} 155h62`}
          stroke="#e7d6b7"
          strokeWidth="4"
          opacity=".8"
        />
      ))}

      {/* Glass reflections */}
      <path d="M170 145H265L180 309H151Z" fill="#b8cdd3" opacity=".07" />
      <path d="M450 145H560L470 309H370Z" fill="#b8cdd3" opacity=".07" />
      <path d="M650 145H720L640 309H570Z" fill="#b8cdd3" opacity=".05" />

      {/* Window mullions */}
      {[151, 249, 347, 445, 543, 641, 739].map((x) => (
        <path key={x} d={`M${x} 145V309`} stroke="#899397" strokeWidth="4" />
      ))}

      <path d="M151 230H739" stroke="#899397" strokeWidth="3" />

      {/* Fascia */}
      <rect x="130" y="115" width="630" height="32" rx="2" fill="#30383c" />
      <text
        x="445"
        y="136"
        textAnchor="middle"
        fill="#e0e4e2"
        fontSize="12"
        letterSpacing="6"
      >
        AUTOMOBILE
      </text>

      {/* German flag */}
      <path d="M895 70V270" stroke="#9da5a7" strokeWidth="3" />
      <rect x="897" y="75" width="65" height="13" fill="#202326" />
      <rect x="897" y="88" width="65" height="13" fill="#a95149" />
      <rect x="897" y="101" width="65" height="13" fill="#c6a15c" />
    </g>
  );
}
