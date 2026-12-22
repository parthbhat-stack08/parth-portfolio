/**
 * Detailed side-view custom SVG train for the PARTH-LINE timeline.
 * All wheel rims share an exact bottom tangent (`y = 75` inside `viewBox="0 0 220 76"`)
 * with `preserveAspectRatio="xMidYMax meet"` so every wheel rests flush on the steel rail
 * across desktop, tablet, and mobile viewports.
 *
 * - Wheels and drive-rod linkage rotate proportionally to actual scroll progress (`wheelAngle`).
 * - Smooth steam puffs and subtle chassis suspension animate when `isMoving` is true
 *   and `prefers-reduced-motion` is disabled.
 */
export default function ParthLineTrain({
  wheelAngle = 0,
  isMoving = false,
  reducedMotion = false,
  compact = false,
}) {
  const showSteam = !reducedMotion;
  const rodAngleRad = (wheelAngle * Math.PI) / 180;
  const rodDx = Math.cos(rodAngleRad) * 3.1;
  const rodDy = Math.sin(rodAngleRad) * 2.5;

  const coachWheels = [
    { cx: 24, cy: 67.8, r: 7.2 },
    { cx: 68, cy: 67.8, r: 7.2 },
  ];

  const locoWheels = [
    { cx: 115, cy: 66.4, r: 8.6 },
    { cx: 146, cy: 66.4, r: 8.6 },
    { cx: 176, cy: 66.4, r: 8.6 },
  ];

  return (
    <div
      className={`relative select-none pointer-events-none ${
        compact ? 'w-[132px]' : 'w-[208px]'
      } aspect-[220/76]`}
      aria-hidden="true"
    >
      {/* Subtle rising steam / smoke puffs from locomotive funnel */}
      {showSteam && (
        <div
          className={`train-steam ${isMoving ? 'is-chugging' : ''}`}
          style={{
            position: 'absolute',
            left: '69%',
            top: '2%',
          }}
        >
          <span className="steam-puff steam-puff-1" />
          <span className="steam-puff steam-puff-2" />
          <span className="steam-puff steam-puff-3" />
          <span className="steam-puff steam-puff-4" />
        </div>
      )}

      <svg
        viewBox="0 0 220 76"
        preserveAspectRatio="xMidYMax meet"
        className="block w-full h-full overflow-visible drop-shadow-[0_2px_0_rgba(15,14,19,0.2)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* === Soft headlamp glow beam === */}
        <polygon
          points="204,44 226,35 226,58 204,52"
          fill="#ffcf3d"
          opacity={isMoving ? '0.38' : '0.2'}
        />

        {/* === Coupler bar linking passenger coach & locomotive === */}
        <g>
          <rect
            x="84"
            y="53.5"
            width="16"
            height="4.6"
            rx="1.5"
            fill="#24212d"
            stroke="#0f0e13"
            strokeWidth="2"
          />
          <rect x="89" y="51.8" width="6" height="2.4" rx="0.8" fill="#ffcf3d" stroke="#0f0e13" strokeWidth="1.2" />
        </g>

        {/* ======================================================
            TRAILING PASSENGER COACH (left carriage)
            ====================================================== */}
        <g className={isMoving && !reducedMotion ? 'train-chug' : ''}>
          {/* Tiny rear tail marker lamp */}
          <rect
            x="4.2"
            y="45.5"
            width="4.2"
            height="5.2"
            rx="1.2"
            fill="#ff5a36"
            stroke="#0f0e13"
            strokeWidth="1.5"
          />

          {/* Undercarriage chassis & subtle bogie beams */}
          <rect
            x="6.5"
            y="58"
            width="79.5"
            height="6.5"
            rx="2"
            fill="#18161f"
            stroke="#0f0e13"
            strokeWidth="2"
          />
          {/* Leaf-spring suspension details above coach wheels */}
          <rect x="16" y="61" width="16" height="3.2" rx="1" fill="#322e3d" stroke="#0f0e13" strokeWidth="1.2" />
          <rect x="60" y="61" width="16" height="3.2" rx="1" fill="#322e3d" stroke="#0f0e13" strokeWidth="1.2" />

          {/* Main cream carriage shell */}
          <path
            d="M8 29 Q8 24 14 24 H80 Q86 24 86 29 V58 H8 Z"
            fill="#fbf7ef"
            stroke="#0f0e13"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Roof cap with subtle vent */}
          <path
            d="M11 24 Q11 19 17 19 H77 Q83 19 83 24 Z"
            fill="#ff5a36"
            stroke="#0f0e13"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="40" y="16.5" width="14" height="3" rx="1.2" fill="#24212d" stroke="#0f0e13" strokeWidth="1.3" />

          {/* Coral & mint livery stripes + subtle panel rivet line */}
          <rect x="9.5" y="45" width="75" height="6" fill="#ff5a36" />
          <rect x="9.5" y="51" width="75" height="2.8" fill="#6fe3c1" />
          <line x1="10" y1="55.6" x2="84" y2="55.6" stroke="#0f0e13" strokeWidth="0.9" strokeDasharray="3 4" opacity="0.45" />

          {/* Coach door seam & grab rail */}
          <rect
            x="14"
            y="30"
            width="12"
            height="26"
            rx="2"
            fill="#f1ebdf"
            stroke="#0f0e13"
            strokeWidth="1.6"
          />
          <rect
            x="16.5"
            y="32.5"
            width="7"
            height="9"
            rx="1.2"
            fill="#8fb1ff"
            stroke="#0f0e13"
            strokeWidth="1.4"
          />
          <line x1="27.8" y1="35" x2="27.8" y2="48" stroke="#0f0e13" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />

          {/* Passenger windows */}
          <rect x="31" y="31" width="14" height="10.5" rx="2.2" fill="#8fb1ff" stroke="#0f0e13" strokeWidth="1.8" />
          <rect x="49" y="31" width="14" height="10.5" rx="2.2" fill="#8fb1ff" stroke="#0f0e13" strokeWidth="1.8" />
          <rect x="67" y="31" width="13" height="10.5" rx="2.2" fill="#8fb1ff" stroke="#0f0e13" strokeWidth="1.8" />

          {/* Subtle window glare streaks */}
          <path d="M33 38 L37 33" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          <path d="M51 38 L55 33" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          <path d="M69 38 L73 33" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

          {/* Entry boarding step plate */}
          <rect x="14.5" y="61" width="11" height="2.4" rx="1" fill="#ffcf3d" stroke="#0f0e13" strokeWidth="1.2" />
        </g>

        {/* ======================================================
            LOCOMOTIVE ENGINE (right, leading carriage)
            ====================================================== */}
        <g className={isMoving && !reducedMotion ? 'train-chug-lead' : ''}>
          {/* Roof horn / whistle & brass steam dome */}
          <rect x="108" y="12.5" width="13" height="4.2" rx="1.4" fill="#ffcf3d" stroke="#0f0e13" strokeWidth="1.7" />
          <path
            d="M128 19 Q128 12.5 135 12.5 Q142 12.5 142 19 Z"
            fill="#ffcf3d"
            stroke="#0f0e13"
            strokeWidth="1.8"
          />

          {/* Classic funnel / smokestack */}
          <path
            d="M150 22 L147.2 9.5 H162.8 L160 22 Z"
            fill="#18161f"
            stroke="#0f0e13"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="145" y="7.5" width="20" height="4" rx="1.5" fill="#ffcf3d" stroke="#0f0e13" strokeWidth="1.8" />

          {/* Undercarriage chassis */}
          <rect
            x="96"
            y="57"
            width="102"
            height="7.5"
            rx="2"
            fill="#18161f"
            stroke="#0f0e13"
            strokeWidth="2.2"
          />

          {/* Main engine body (cream with sloped aerodynamic nose) */}
          <path
            d="M98 21 Q98 17 104 17 H143 Q148 17 151 22 L189 24 Q198 26 202 36 L205 57 H98 Z"
            fill="#fbf7ef"
            stroke="#0f0e13"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Rear cab roof accent */}
          <path
            d="M96 18 Q96 14 102 14 H143 Q147 14 148 18 Z"
            fill="#ff5a36"
            stroke="#0f0e13"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Coral & sun-gold locomotive side livery + riveted seam */}
          <path d="M99.5 44 H202.5 L203.3 51 H99.5 Z" fill="#ff5a36" />
          <path d="M99.5 51 H203.3 L203.6 54 H99.5 Z" fill="#ffcf3d" />
          <line x1="101" y1="55.6" x2="201" y2="55.6" stroke="#0f0e13" strokeWidth="0.9" strokeDasharray="3 4" opacity="0.45" />

          {/* Driver cab side window + vertical grab handrail */}
          <rect
            x="105"
            y="24"
            width="20"
            height="14"
            rx="2.5"
            fill="#8fb1ff"
            stroke="#0f0e13"
            strokeWidth="2"
          />
          <path d="M108 35 L114 27" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
          <line x1="102" y1="30" x2="102" y2="47" stroke="#0f0e13" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />

          {/* Slanted front windshield */}
          <path
            d="M174 28 H188 Q193 29 196 37 L197 41 H174 Z"
            fill="#3a5bff"
            stroke="#0f0e13"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M178 38 L184 30" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />

          {/* Engine grille vents */}
          <g stroke="#0f0e13" strokeWidth="1.6" strokeLinecap="round">
            <line x1="133" y1="29" x2="133" y2="39" />
            <line x1="138" y1="29" x2="138" y2="39" />
            <line x1="143" y1="29" x2="143" y2="39" />
            <line x1="148" y1="29" x2="148" y2="39" />
          </g>

          {/* Subtle nose stripe trim & handrail */}
          <line x1="164" y1="33" x2="164" y2="42" stroke="#0f0e13" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
          <circle cx="164" cy="30" r="1.4" fill="#ffcf3d" stroke="#0f0e13" strokeWidth="1" />

          {/* PARTH-LINE nameplate */}
          <rect x="131" y="45.2" width="46" height="4.8" rx="1.2" fill="#0f0e13" />
          <text
            x="154"
            y="49"
            textAnchor="middle"
            fill="#ffcf3d"
            fontFamily="JetBrains Mono, monospace"
            fontSize="4.2"
            fontWeight="700"
            letterSpacing="0.3"
          >
            PARTH-LINE
          </text>

          {/* Headlamp housing + glowing bulb */}
          <rect
            x="198"
            y="44"
            width="6.5"
            height="8.5"
            rx="2"
            fill="#ffcf3d"
            stroke="#0f0e13"
            strokeWidth="2"
          />
          <circle cx="201.4" cy="48.2" r="1.6" fill="#fffdf7" />

          {/* Front cowcatcher / bumper wedge (clears the rail cleanly) */}
          <path
            d="M196 57 L211 66.5 H196 Z"
            fill="#ffcf3d"
            stroke="#0f0e13"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <line x1="201" y1="60.2" x2="201" y2="66.2" stroke="#0f0e13" strokeWidth="1.4" />
          <line x1="205.5" y1="63" x2="205.5" y2="66.2" stroke="#0f0e13" strokeWidth="1.4" />
        </g>

        {/* === Animated Coach Wheels (exact bottom tangent y = 75.0) === */}
        {coachWheels.map((w) => (
          <g key={`cw-${w.cx}`} transform={`rotate(${wheelAngle} ${w.cx} ${w.cy})`}>
            <circle cx={w.cx} cy={w.cy} r={w.r} fill="#24212d" stroke="#0f0e13" strokeWidth="2.2" />
            <circle cx={w.cx} cy={w.cy} r={w.r - 2.3} fill="none" stroke="#fbf7ef" strokeWidth="0.9" opacity="0.55" />
            <line x1={w.cx - (w.r - 2)} y1={w.cy} x2={w.cx + (w.r - 2)} y2={w.cy} stroke="#fbf7ef" strokeWidth="1.4" />
            <line x1={w.cx} y1={w.cy - (w.r - 2)} x2={w.cx} y2={w.cy + (w.r - 2)} stroke="#fbf7ef" strokeWidth="1.4" />
            <circle cx={w.cx} cy={w.cy} r={2.1} fill="#ffcf3d" stroke="#0f0e13" strokeWidth="1.1" />
          </g>
        ))}

        {/* === Animated Locomotive Wheels (exact bottom tangent y = 75.0) === */}
        {locoWheels.map((w) => (
          <g key={`lw-${w.cx}`} transform={`rotate(${wheelAngle} ${w.cx} ${w.cy})`}>
            <circle cx={w.cx} cy={w.cy} r={w.r} fill="#24212d" stroke="#0f0e13" strokeWidth="2.3" />
            {/* Inner steel flange ring */}
            <circle cx={w.cx} cy={w.cy} r={w.r - 2.5} fill="none" stroke="#fbf7ef" strokeWidth="0.95" opacity="0.6" />
            {/* 4-axis spokes for silky perceived rotation */}
            <line x1={w.cx - (w.r - 2.2)} y1={w.cy} x2={w.cx + (w.r - 2.2)} y2={w.cy} stroke="#fbf7ef" strokeWidth="1.4" />
            <line x1={w.cx} y1={w.cy - (w.r - 2.2)} x2={w.cx} y2={w.cy + (w.r - 2.2)} stroke="#fbf7ef" strokeWidth="1.4" />
            <line
              x1={w.cx - (w.r - 3.6)}
              y1={w.cy - (w.r - 3.6)}
              x2={w.cx + (w.r - 3.6)}
              y2={w.cy + (w.r - 3.6)}
              stroke="#fbf7ef"
              strokeWidth="1.1"
              opacity="0.7"
            />
            <line
              x1={w.cx + (w.r - 3.6)}
              y1={w.cy - (w.r - 3.6)}
              x2={w.cx - (w.r - 3.6)}
              y2={w.cy + (w.r - 3.6)}
              stroke="#fbf7ef"
              strokeWidth="1.1"
              opacity="0.7"
            />
            <circle cx={w.cx} cy={w.cy} r={2.4} fill="#ffcf3d" stroke="#0f0e13" strokeWidth="1.2" />
          </g>
        ))}

        {/* === Locomotive Connecting Drive Rod (synced directly to wheel angle) === */}
        <g>
          <line
            x1={115 + rodDx}
            y1={66.4 + rodDy}
            x2={176 + rodDx}
            y2={66.4 + rodDy}
            stroke="#0f0e13"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <line
            x1={115 + rodDx}
            y1={66.4 + rodDy}
            x2={176 + rodDx}
            y2={66.4 + rodDy}
            stroke="#ffcf3d"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {[115, 146, 176].map((cx) => (
            <circle
              key={`pin-${cx}`}
              cx={cx + rodDx}
              cy={66.4 + rodDy}
              r={1.7}
              fill="#fbf7ef"
              stroke="#0f0e13"
              strokeWidth="1"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
