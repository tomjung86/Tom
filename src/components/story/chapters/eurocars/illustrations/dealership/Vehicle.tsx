interface VehicleProps {
  x: number;
  y: number;
  color: string;
  scale?: number;
  variant?: number;
}

export default function Vehicle({
  x,
  y,
  color,
  scale = 1,
  variant = 0,
}: VehicleProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="62" cy="34" rx="65" ry="8" fill="#101417" opacity=".45" />

      <path
        d={
          variant === 1
            ? "M3 20L26 15L48 2H83L105 15L121 21V30H3Z"
            : variant === 2
              ? "M3 22L22 17L43 6L77 2L101 15L122 20V30H3Z"
              : "M3 21L29 16L45 4H77L98 16L122 21V30H3Z"
        }
        fill={color}
        stroke="#14191d"
        strokeWidth="1.2"
      />

      <path
        d="M34 16L48 6H63V16ZM67 6H77L92 16H67Z"
        fill="#28343c"
      />

      <path d="M8 23H117" stroke="#ffffff" strokeOpacity=".18" />
      <path d="M4 22H14" stroke="#d4a099" strokeWidth="3" />
      <path d="M112 22H121" stroke="#e9e4d8" strokeWidth="3" />

      {[27, 98].map((wheel) => (
        <g key={wheel}>
          <circle cx={wheel} cy="29" r="10" fill="#15191c" />
          <circle cx={wheel} cy="29" r="5.5" fill="#9da5a9" />
          <circle cx={wheel} cy="29" r="2" fill="#4e575e" />
        </g>
      ))}
    </g>
  );
}
