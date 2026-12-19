import Showroom from "./Showroom";
import Vehicle from "./Vehicle";
import Characters from "./Characters";
import Brochures from "./Brochures";

import styles from "./Dealership.module.css";

const inventory = [
  { x: 160, y: 265, color: "#b1b6b7", scale: .85, variant: 0 },
  { x: 285, y: 265, color: "#873f42", scale: .85, variant: 2 },
  { x: 410, y: 265, color: "#596c63", scale: .85, variant: 1 },
  { x: 535, y: 265, color: "#a2a8ad", scale: .85, variant: 0 },
  { x: 660, y: 265, color: "#40494f", scale: .85, variant: 2 },
  { x: 75, y: 342, color: "#737f89", scale: 1, variant: 1 },
  { x: 220, y: 342, color: "#b4a99a", scale: 1, variant: 0 },
  { x: 365, y: 342, color: "#853f3e", scale: 1, variant: 2 },
  { x: 510, y: 342, color: "#a7adae", scale: 1, variant: 1 },
  { x: 655, y: 342, color: "#53685d", scale: 1, variant: 0 },
  { x: 105, y: 405, color: "#a7adae", scale: 1.05, variant: 2 },
  { x: 760, y: 405, color: "#656e78", scale: 1.05, variant: 1 },
];

export default function Dealership() {
  return (
    <svg
      viewBox="0 0 1000 560"
      className={styles.illustration}
      role="img"
      aria-label="Illustrated German dealership with accumulating unsold cars, reduced prices and two people negotiating a supply arrangement."
    >
      <Showroom />

      {inventory.map((vehicle, index) => (
        <g
          key={index}
          className={styles.inventory}
          style={{ "--car-index": index } as React.CSSProperties}
        >
          <Vehicle {...vehicle} />

          <g
            className={styles.discount}
            transform={`translate(${vehicle.x + 45} ${vehicle.y - 19})`}
          >
            <rect width="56" height="19" rx="3" fill="#a96255" />
            <text
              x="28"
              y="13"
              textAnchor="middle"
              fontSize="8"
              fontWeight="600"
              letterSpacing=".6"
              fill="#f6e8dc"
            >
              REDUCED
            </text>
          </g>
        </g>
      ))}

      <g className={styles.foreground}>
        <ellipse cx="500" cy="462" rx="175" ry="65" fill="#434c4c" />
        <Characters />

        {/* Shared negotiation desk */}
        <g>
          <ellipse
            cx="500"
            cy="490"
            rx="92"
            ry="13"
            fill="#101518"
            opacity=".35"
          />

          <path
            d="M440 423H452V486H440ZM548 423H560V486H548Z"
            fill="#394247"
          />

          <path
            d="M423 409L550 409L577 427H450Z"
            fill="#a39580"
          />

          <path
            d="M450 427H577V436H450Z"
            fill="#625c53"
          />

          <path
            d="M423 409L450 427V436L423 418Z"
            fill="#7a7163"
          />

          {/* Period desktop monitor */}
          <g transform="translate(438 376)">
            <rect
              width="39"
              height="29"
              rx="3"
              fill="#a4a6a1"
            />
            <rect
              x="4"
              y="4"
              width="31"
              height="21"
              rx="1"
              fill="#35464e"
            />
            <path
              d="M16 29H23V35H30V38H9V35H16Z"
              fill="#858b88"
            />
          </g>
        </g>

        <Brochures />
      </g>
    </svg>
  );
}
