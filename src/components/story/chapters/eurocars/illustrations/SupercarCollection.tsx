export default function SupercarCollection() {
  return (
    <svg viewBox="0 0 900 440" width="100%" fill="none"
      role="img"
      aria-label="Three stylised European supercar silhouettes">

      {/* Lamborghini-inspired wedge profile */}
      <g transform="translate(20 0)">
        <path d="M48 116L74 91L280 66L391 19
          L490 18L605 69L756 74L819 102L825 128
          H733Q728 86 687 86Q646 86 640 128
          H248Q243 86 202 86Q161 86 155 128H48Z"
          fill="#a5a9ac" fillOpacity=".08"
          stroke="#c5cbd0" strokeWidth="2" />
        <path d="M280 66L391 19L490 18L570 67Z
          M300 76L580 80L525 119H300Z
          M580 80L605 69L637 105"
          stroke="#a4adb4" strokeWidth="1.5" />
        <circle cx="202" cy="126" r="35" stroke="#b0b9c0" strokeWidth="2" />
        <circle cx="687" cy="126" r="35" stroke="#b0b9c0" strokeWidth="2" />
        <circle cx="202" cy="126" r="24" stroke="#707b84" />
        <circle cx="687" cy="126" r="24" stroke="#707b84" />
      </g>

      {/* Ferrari-inspired sculpted profile */}
      <g transform="translate(20 137)">
        <path d="M48 117Q68 90 168 77L287 67
          Q365 8 460 21Q516 24 584 67
          Q699 58 784 87L821 105L825 128
          H733Q728 86 687 86Q646 86 640 128
          H248Q243 86 202 86Q161 86 155 128H48Z"
          fill="#a5a9ac" fillOpacity=".08"
          stroke="#c5cbd0" strokeWidth="2" />
        <path d="M287 67Q365 8 460 21L534 65Z
          M304 78Q457 104 588 72
          M321 82Q312 114 402 118L582 98"
          stroke="#a4adb4" strokeWidth="1.5" />
        <circle cx="202" cy="126" r="35" stroke="#b0b9c0" strokeWidth="2" />
        <circle cx="687" cy="126" r="35" stroke="#b0b9c0" strokeWidth="2" />
        <circle cx="202" cy="126" r="24" stroke="#707b84" />
        <circle cx="687" cy="126" r="24" stroke="#707b84" />
      </g>

      {/* McLaren 12C-inspired profile */}
      <g transform="translate(20 274)">
        <path d="M48 116Q72 86 179 77L291 66
          Q361 10 452 19Q511 24 573 65
          L700 63Q785 67 819 102L825 128
          H733Q728 86 687 86Q646 86 640 128
          H248Q243 86 202 86Q161 86 155 128H48Z"
          fill="#a5a9ac" fillOpacity=".08"
          stroke="#c5cbd0" strokeWidth="2" />
        <path d="M291 66Q361 10 452 19L526 65Z
          M311 78L568 74L532 119H312Z
          M568 74L604 83L560 113L532 119Z"
          stroke="#a4adb4" strokeWidth="1.5" />
        <circle cx="202" cy="126" r="35" stroke="#b0b9c0" strokeWidth="2" />
        <circle cx="687" cy="126" r="35" stroke="#b0b9c0" strokeWidth="2" />
        <circle cx="202" cy="126" r="24" stroke="#707b84" />
        <circle cx="687" cy="126" r="24" stroke="#707b84" />
      </g>
    </svg>
  );
}
