import styles from "./Dealership.module.css";

export default function Characters() {
  return (
    <g className={styles.characters}>
      <ellipse cx="500" cy="495" rx="172" ry="27" fill="#101518" opacity=".6" />

      {/* German dealer */}
      <g transform="translate(405 328)">
        <path d="M-20 90L-25 165H-6L5 102L15 165H34L27 90Z" fill="#303c49" />
        <path d="M-27 165H-5V172H-34Q-36 167 -27 165Z" fill="#14191d" />
        <path d="M14 165H34L43 172H14Z" fill="#14191d" />

        <path d="M-28 22Q0 8 28 22L34 100H-32Z" fill="#526477" />
        <path d="M-9 17L0 49L11 17Z" fill="#e3e0d7" />
        <path d="M0 27L5 39L1 68L-5 39Z" fill="#9b7064" />
        <path d="M-9 17L-17 30L0 49M11 17L20 30L0 49" fill="none" stroke="#344252" strokeWidth="2" />

        <rect x="-8" y="0" width="16" height="23" rx="5" fill="#d1ac90" />
        <ellipse cx="0" cy="-18" rx="22" ry="29" fill="#dfbea4" />
        <path d="M-22 -18Q-31 -52 1 -49Q26 -47 22 -18L13 -33L-11 -35Z" fill="#827263" />
        <path d="M-21 -19L-17 -2M21 -20L18 -5" stroke="#a29788" strokeWidth="3" />

        <g className={styles.dealerArm}>
          <path d="M24 29L45 58L76 47" fill="none" stroke="#526477" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="80" cy="46" rx="10" ry="6" fill="#dfbea4" />
        </g>

        <path d="M-25 29L-43 70L-20 91" fill="none" stroke="#526477" strokeWidth="15" strokeLinecap="round" />
        <circle cx="-18" cy="92" r="7" fill="#dfbea4" />
      </g>

      {/* Young Tom */}
      <g transform="translate(595 328)">
        <path d="M-24 86L-25 160H-7L1 100L15 160H33L25 86Z" fill="#333c42" />
        <path d="M-25 160H-7V168H-34Q-36 163 -25 160Z" fill="#14191d" />
        <path d="M15 160H33L42 168H15Z" fill="#14191d" />

        <path d="M-28 20Q0 8 28 20L31 96H-31Z" fill="#89978c" />
        <path d="M-12 17L0 30L12 17" fill="#d5d9d0" />
        <path d="M0 30V96" stroke="#637368" strokeWidth="1.5" />

        <rect x="-7" y="0" width="14" height="22" rx="5" fill="#b88f70" />
        <ellipse cx="0" cy="-18" rx="21" ry="28" fill="#cda889" />
        <path d="M-21 -15Q-31 -44 -10 -48Q13 -58 25 -34L20 -17L13 -34Q-3 -24 -18 -30Z" fill="#202529" />

        <g className={styles.tomArm}>
          <path d="M-24 28L-46 57L-78 48" fill="none" stroke="#89978c" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="-82" cy="47" rx="9" ry="6" fill="#cda889" />
        </g>

        <path d="M25 28L41 66L23 90" fill="none" stroke="#89978c" strokeWidth="14" strokeLinecap="round" />
        <circle cx="21" cy="91" r="7" fill="#cda889" />
      </g>
    </g>
  );
}
