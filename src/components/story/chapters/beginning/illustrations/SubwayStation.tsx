import styles from "./SubwayStation.module.css";

export default function SubwayStation() {
  return (
    <svg
      viewBox="0 0 900 540"
      className={styles.station}
      role="img"
      aria-label="Illustration of an early-2000s Seoul subway platform and approaching train"
    >
      <defs>
        <linearGradient id="subway-floor" x2="0" y2="1">
          <stop stopColor="#36383c" />
          <stop offset="1" stopColor="#17191c" />
        </linearGradient>

        <radialGradient id="subway-tunnel">
          <stop stopColor="#15181d" />
          <stop offset="1" stopColor="#050608" />
        </radialGradient>

        <radialGradient id="subway-light">
          <stop stopColor="#fff5d8" stopOpacity=".85" />
          <stop offset=".25" stopColor="#fff5d8" stopOpacity=".3" />
          <stop offset="1" stopColor="#fff5d8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="900" height="540" fill="#101216" />

      <path
        d="M0 0H900L525 180H410Z"
        fill="#292c30"
      />

      <path
        d="M0 0L410 180V350L0 540Z"
        fill="#686b6a"
      />

      <g stroke="#303333" strokeWidth="1" opacity=".65">
        <path d="M0 75L410 205" />
        <path d="M0 150L410 230" />
        <path d="M0 225L410 255" />
        <path d="M0 300L410 280" />
        <path d="M0 375L410 305" />
        <path d="M0 450L410 330" />

        <path d="M100 44V494" />
        <path d="M200 88V448" />
        <path d="M280 123V410" />
        <path d="M340 149V382" />
        <path d="M380 167V364" />
      </g>

      <path
        d="M0 540L410 350H525L690 540Z"
        fill="url(#subway-floor)"
      />

      <path
        d="M525 180H900V540H690L525 350Z"
        fill="url(#subway-tunnel)"
      />

      <path
        d="M485 350L570 540H625L506 350Z"
        fill="#b6a16b"
      />

      <g
        stroke="#a9abad"
        strokeOpacity=".28"
        strokeWidth="2"
      >
        <path d="M547 350L750 540" />
        <path d="M570 350L900 505" />
      </g>

      <g
        stroke="#e4e7df"
        strokeLinecap="round"
      >
        <path d="M110 38L315 133" strokeWidth="9" opacity=".8" />
        <path d="M340 144L395 169" strokeWidth="5" opacity=".6" />
        <path d="M423 179L447 179" strokeWidth="3" opacity=".4" />
      </g>

      <g transform="translate(75 115)">
        <rect
          width="160"
          height="58"
          rx="2"
          fill="#202c31"
        />

        <text
          x="16"
          y="25"
          fontSize="17"
          fill="#eceee9"
        >
          지하철
        </text>

        <text
          x="16"
          y="44"
          fontSize="9"
          letterSpacing="2"
          fill="#b7c4c2"
        >
          SEOUL METRO
        </text>
      </g>

      <g className={styles.train}>
        <rect
          x="556"
          y="214"
          width="106"
          height="145"
          rx="18"
          fill="#777d81"
          stroke="#9ca1a3"
        />

        <rect
          x="566"
          y="229"
          width="86"
          height="58"
          rx="5"
          fill="#172126"
        />

        <path
          d="M557 300H661"
          stroke="#417d6c"
          strokeWidth="12"
        />

        <circle cx="578" cy="329" r="5" fill="#fff5d8" />
        <circle cx="640" cy="329" r="5" fill="#fff5d8" />

        <circle
          cx="578"
          cy="329"
          r="42"
          fill="url(#subway-light)"
        />

        <circle
          cx="640"
          cy="329"
          r="42"
          fill="url(#subway-light)"
        />
      </g>

      <g
        className={styles.air}
        fill="none"
        stroke="#b9c6cc"
        strokeOpacity=".2"
        strokeLinecap="round"
      >
        <path d="M530 300Q390 270 110 320" />
        <path d="M510 330Q340 315 40 420" />
        <path d="M540 280Q400 230 180 250" />
      </g>

      <rect
        y="490"
        width="900"
        height="50"
        fill="#101216"
        opacity=".45"
      />
    </svg>
  );
}
