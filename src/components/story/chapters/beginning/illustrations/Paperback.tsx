interface PaperbackProps {
  title: string;
  subtitle: string;
  colour: string;
}

export default function Paperback({
  title,
  subtitle,
  colour,
}: PaperbackProps) {
  return (
    <svg
      viewBox="0 0 160 200"
      role="img"
      aria-label={`${title}, illustrative book`}
      style={{ display: "block", width: "100%", height: "auto" }}
    >
      <path
        d="M24 18L139 12L146 179L32 190Z"
        fill="#d5d0c3"
      />

      <g stroke="#aaa597" strokeWidth=".7">
        {Array.from({ length: 7 }, (_, index) => (
          <path
            key={index}
            d={`M34 ${178 + index * 1.4}L145 ${168 + index * 1.4}`}
          />
        ))}
      </g>

      <path
        d="M16 12L135 5L141 172L23 183Z"
        fill={colour}
        stroke="#ffffff"
        strokeOpacity=".15"
      />

      <path
        d="M16 12L26 12L33 182L23 183Z"
        fill="#000000"
        opacity=".22"
      />

      <path
        d="M38 28L120 23M41 150L123 144"
        stroke="#f3eee3"
        strokeOpacity=".55"
      />

      <g
        fill="#f3eee3"
        textAnchor="middle"
        transform="rotate(-3 82 90)"
      >
        <text
          x="82" y="75"
          fontSize="17"
          fontWeight="600"
          fontFamily="Georgia, serif"
        >
          {title}
        </text>

        <text
          x="82" y="94"
          fontSize="7"
          letterSpacing="1.4"
        >
          {subtitle}
        </text>
      </g>

      <g
        fill="none"
        stroke="#f3eee3"
        strokeOpacity=".4"
      >
        <circle cx="83" cy="120" r="15" />
        <circle cx="83" cy="120" r="10" />
        <path d="M68 120H98M83 105V135" />
      </g>
    </svg>
  );
}
