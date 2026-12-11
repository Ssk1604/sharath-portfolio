export default function TechBackdrop() {
  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Subtle Deep Royal-Blue Ambient Depth (Upper Right) */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 70% at 82% 28%, rgba(23, 54, 109, 0.28) 0%, rgba(16, 27, 53, 0.14) 48%, rgba(8, 14, 28, 0) 78%)',
        }}
      />

      {/* Bespoke Vector Architectural & Data-Flow Illustration */}
      <svg
        viewBox="0 0 1200 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-45 sm:opacity-60 lg:opacity-85"
      >
        <defs>
          <linearGradient id="heroLineBlue" x1="420" y1="120" x2="1180" y2="580" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4779C5" stopOpacity="0" />
            <stop offset="40%" stopColor="#4779C5" stopOpacity="0.24" />
            <stop offset="85%" stopColor="#4779C5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4779C5" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="heroLineGold" x1="480" y1="560" x2="1140" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D4AF62" stopOpacity="0" />
            <stop offset="38%" stopColor="#D4AF62" stopOpacity="0.28" />
            <stop offset="78%" stopColor="#E8CD91" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D4AF62" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="heroGridFade" x1="560" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#273651" stopOpacity="0" />
            <stop offset="45%" stopColor="#273651" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#273651" stopOpacity="0.12" />
          </linearGradient>

          <radialGradient id="nodeGoldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8CD91" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#D4AF62" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#D4AF62" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="nodeBlueGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A7C7F7" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#4779C5" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4779C5" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Fine Architectural Coordinate Grid (Right Half) */}
        <g stroke="url(#heroGridFade)" strokeWidth="0.75">
          <line x1="640" y1="60" x2="640" y2="640" />
          <line x1="760" y1="60" x2="760" y2="640" />
          <line x1="880" y1="60" x2="880" y2="640" />
          <line x1="1000" y1="60" x2="1000" y2="640" />
          <line x1="1120" y1="60" x2="1120" y2="640" />

          <line x1="560" y1="140" x2="1180" y2="140" />
          <line x1="560" y1="260" x2="1180" y2="260" />
          <line x1="560" y1="380" x2="1180" y2="380" />
          <line x1="560" y1="500" x2="1180" y2="500" />
        </g>

        {/* Subtle Orbital Rings */}
        <circle
          cx="940"
          cy="340"
          r="210"
          stroke="#273651"
          strokeOpacity="0.38"
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <circle
          cx="940"
          cy="340"
          r="135"
          stroke="#4779C5"
          strokeOpacity="0.16"
          strokeWidth="0.85"
        />

        {/* Primary Data-Flow Bezier Pathways */}
        <path
          id="heroPathPrimary"
          d="M 480 540 C 640 520, 720 390, 860 330 C 970 282, 1050 210, 1170 130"
          stroke="url(#heroLineGold)"
          strokeWidth="1.25"
        />
        <path
          id="heroPathSecondary"
          d="M 450 250 C 610 245, 730 335, 880 355 C 1005 372, 1085 450, 1185 535"
          stroke="url(#heroLineBlue)"
          strokeWidth="1.15"
        />
        <path
          id="heroPathTertiary"
          d="M 590 645 C 710 530, 820 430, 940 340 C 1030 272, 1090 195, 1150 90"
          stroke="url(#heroLineBlue)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />

        {/* Secondary Parallel Wave Harmonics */}
        <path
          d="M 520 580 C 680 555, 750 420, 895 360 C 1000 315, 1080 245, 1190 175"
          stroke="#4779C5"
          strokeOpacity="0.11"
          strokeWidth="0.85"
        />
        <path
          d="M 490 215 C 645 215, 760 305, 905 325 C 1025 342, 1100 415, 1195 495"
          stroke="#D4AF62"
          strokeOpacity="0.10"
          strokeWidth="0.85"
        />

        {/* Restrained System Intersection Nodes */}
        {/* Node 1: Gold focal point */}
        <g transform="translate(860, 330)">
          <circle r="14" fill="url(#nodeGoldGlow)" />
          <circle r="6" stroke="#D4AF62" strokeOpacity="0.45" strokeWidth="1" />
          <circle r="2.2" fill="#E8CD91" />
        </g>

        {/* Node 2: Blue architectural node */}
        <g transform="translate(940, 340)">
          <circle r="12" fill="url(#nodeBlueGlow)" />
          <circle r="5" stroke="#4779C5" strokeOpacity="0.45" strokeWidth="1" />
          <circle r="2" fill="#A7C7F7" />
        </g>

        {/* Node 3: Upper-right gold node */}
        <g transform="translate(1035, 222)">
          <circle r="11" fill="url(#nodeGoldGlow)" />
          <circle r="4.5" stroke="#D4AF62" strokeOpacity="0.4" strokeWidth="0.9" />
          <circle r="1.8" fill="#D4AF62" />
        </g>

        {/* Node 4: Lower-right blue node */}
        <g transform="translate(1000, 395)">
          <circle r="10" fill="url(#nodeBlueGlow)" />
          <circle r="4" stroke="#4779C5" strokeOpacity="0.35" strokeWidth="0.9" />
          <circle r="1.6" fill="#4779C5" />
        </g>

        {/* Node 5: Left-mid entry anchor */}
        <g transform="translate(760, 412)">
          <circle r="3.5" stroke="#D4AF62" strokeOpacity="0.35" strokeWidth="0.85" />
          <circle r="1.4" fill="#D4AF62" fillOpacity="0.8" />
        </g>

        {/* Subtle Crosshair Markers */}
        <g stroke="#4779C5" strokeOpacity="0.28" strokeWidth="0.85">
          <path d="M 755 140 H 765 M 760 135 V 145" />
          <path d="M 995 500 H 1005 M 1000 495 V 505" />
          <path d="M 1115 260 H 1125 M 1120 255 V 265" />
        </g>

        {/* Slow Data-Flow Pulses (hidden when prefers-reduced-motion is active) */}
        <g className="motion-reduce:hidden">
          <circle r="2.2" fill="#E8CD91" opacity="0.85">
            <animateMotion dur="11s" repeatCount="indefinite" rotate="auto">
              <mpath href="#heroPathPrimary" />
            </animateMotion>
          </circle>
          <circle r="2" fill="#A7C7F7" opacity="0.7">
            <animateMotion dur="14s" begin="-4s" repeatCount="indefinite" rotate="auto">
              <mpath href="#heroPathSecondary" />
            </animateMotion>
          </circle>
          <circle r="1.6" fill="#D4AF62" opacity="0.65">
            <animateMotion dur="16s" begin="-8s" repeatCount="indefinite" rotate="auto">
              <mpath href="#heroPathTertiary" />
            </animateMotion>
          </circle>
        </g>
      </svg>

      {/* Smooth Left-Side Gradient Fade for Text Readability */}
      <div
        className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-[#080E1C] via-[#080E1C]/80 to-transparent"
        aria-hidden="true"
      />

      {/* Smooth Bottom & Top Edge Fade into Navbar and About Section */}
      <div
        className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-t from-[#080E1C] via-transparent to-[#080E1C]/45"
        aria-hidden="true"
      />
    </div>
  );
}
