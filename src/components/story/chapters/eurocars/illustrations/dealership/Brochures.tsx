import styles from "./Dealership.module.css";

export default function Brochures() {
  return (
    <g className={styles.brochures}>
      <g transform="translate(484 365) rotate(-9)">
        <rect x="-5" y="5" width="54" height="38" rx="2" fill="#596a78" />
        <rect x="2" y="0" width="54" height="38" rx="2" fill="#a77d68" />
        <rect x="9" y="-5" width="54" height="38" rx="2" fill="#e3d9c6" />

        <path d="M15 15L23 12L31 5H45L52 12L58 15V20H15Z" fill="#4c5a62" />
        <circle cx="25" cy="20" r="4" fill="#202529" />
        <circle cx="49" cy="20" r="4" fill="#202529" />

        <path d="M16 26H55" stroke="#7c827e" strokeWidth="1.5" />
        <path d="M16 29H39" stroke="#a5a49b" strokeWidth="1" />
      </g>
    </g>
  );
}
