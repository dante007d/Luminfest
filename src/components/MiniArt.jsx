/*
 * Original showcase artworks for the "Inside the Creative Expo" gallery cards.
 */

function CharacterTurnaround() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full">
      <rect width="240" height="180" fill="#ffffff" />
      <path d="M10 164H230" stroke="#475569" strokeWidth="1" strokeDasharray="4 4" />
      {[50, 120, 190].map((cx, i) => (
        <g key={cx} transform={`translate(${cx} 0)`}>
          <path d="M-20 150c2-26 9-40 20-40s18 14 20 40Z" fill={i === 1 ? '#0369a1' : '#be123c'} stroke="#0f172a" strokeWidth="2.4" />
          <circle cy="84" r="24" fill="#f8d8c0" stroke="#0f172a" strokeWidth="2.4" />
          <path d="M-24 80c0-18 10-28 24-28s24 10 24 28Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
          <circle cx="-7" cy="88" r="2.8" fill="#0f172a" />
          <circle cx="7" cy="88" r="2.8" fill="#0f172a" />
        </g>
      ))}
      <g fontFamily="Barlow Condensed, sans-serif" fontSize="11" fontWeight="700" fill="#475569" textAnchor="middle" letterSpacing="1.5">
        <text x="50" y="24">STUDY 01</text>
        <text x="120" y="24">STUDY 02</text>
        <text x="190" y="24">STUDY 03</text>
      </g>
    </svg>
  )
}

function ConceptArt() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full">
      <defs>
        <linearGradient id="twilight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1120" />
          <stop offset="0.55" stopColor="#6d28d9" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect width="240" height="180" fill="url(#twilight)" />
      <circle cx="176" cy="52" r="20" fill="#fef08a" opacity="0.92" />
      <path d="M0 124L45 78 88 108 134 62 184 102 240 80V180H0Z" fill="#131c31" />
      <path d="M0 148c45-12 95-6 140 2s65 4 100-6V180H0Z" fill="#0b1120" />
      <path d="M24 38c24-6 44-4 64 2M34 50c16-4 32-3 46 1" stroke="#eef3fa" strokeWidth="3" strokeLinecap="round" opacity="0.4" fill="none" />
    </svg>
  )
}

function GenerativeGrid() {
  const palette = ['#0369a1', '#38bdf8', '#6d28d9', '#be123c', '#f59e0b', '#047857']
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full">
      <rect width="240" height="180" fill="#0b1120" />
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 8 }, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={16 + col * 26}
            y={16 + row * 25}
            width="22"
            height="21"
            rx="4"
            fill={palette[(row + col) % palette.length]}
            opacity={0.45 + ((row * col) % 5) * 0.12}
          />
        )),
      )}
    </svg>
  )
}

function Poster() {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full">
      <rect width="240" height="180" fill="#0f172a" />
      <g transform="rotate(-3 120 90)">
        <rect x="52" y="14" width="136" height="152" rx="6" fill="#be123c" />
        <text x="120" y="48" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="18" fill="#eef3fa">
          LUMINAFEST
        </text>
        <text x="120" y="74" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="24" fill="#fef08a">
          2026
        </text>
        <polygon points="120,86 128,108 150,116 128,124 120,146 112,124 90,116 112,108" fill="#38bdf8" />
        <text x="120" y="156" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" fontSize="11" letterSpacing="2" fill="#eef3fa">
          NOV 14–16 · MAIN STAGE
        </text>
      </g>
      <rect x="96" y="6" width="48" height="14" fill="#bae6fd" opacity="0.8" transform="rotate(4 120 13)" />
    </svg>
  )
}

function StageConsoleUI() {
  const bar = (y, label, fill, width) => (
    <g transform={`translate(24 ${y})`}>
      <text y="-4" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" fontSize="10" letterSpacing="1.5" fill="#cbd5e1">
        {label}
      </text>
      <rect width="120" height="12" rx="3" fill="#0b1120" stroke="#475569" strokeWidth="1.5" />
      <rect x="2" y="2" width={width} height="8" rx="2" fill={fill} />
    </g>
  )
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full">
      <rect width="240" height="180" fill="#131c31" />
      {bar(34, 'LIGHTING DMX', '#38bdf8', 96)}
      {bar(64, 'AUDIO SYNC', '#fb7185', 80)}
      {bar(94, 'DRONE ARRAY', '#fbbf24', 108)}
      <g transform="translate(166 40)">
        <rect width="54" height="22" rx="4" fill="#be123c" />
        <text x="27" y="15" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" fontSize="11" letterSpacing="1" fill="#eef3fa">
          GO LIVE
        </text>
        <rect y="32" width="54" height="22" rx="4" fill="#0b1120" stroke="#475569" strokeWidth="1.5" />
        <text x="27" y="47" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" fontSize="11" letterSpacing="1" fill="#cbd5e1">
          CUES
        </text>
      </g>
      <rect x="24" y="122" width="194" height="36" rx="6" fill="#0b1120" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="121" y="144" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" fontSize="12" letterSpacing="1.5" fill="#34d399">
        ALL 4 PAVILIONS ONLINE
      </text>
    </svg>
  )
}

function StyleStudy() {
  const swatches = ['#0b1120', '#be123c', '#38bdf8', '#f59e0b', '#6d28d9', '#047857']
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full">
      <rect width="240" height="180" fill="#ffffff" />
      <path d="M22 120C60 88 110 140 150 104s60-24 72-14" fill="none" stroke="#0369a1" strokeWidth="18" strokeLinecap="round" opacity="0.85" />
      <path d="M26 132C64 104 112 150 152 118s56-22 68-14" fill="none" stroke="#6d28d9" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      {swatches.map((c, i) => (
        <circle key={c} cx={30 + i * 36} cy="46" r="14" fill={c} stroke="#0f172a" strokeWidth="1.5" />
      ))}
      <text x="120" y="164" textAnchor="middle" fontFamily="Gochi Hand, cursive" fontSize="15" fill="#0f172a">
        stage palette — cool navy &amp; vivid cyan
      </text>
    </svg>
  )
}

const ARTS = {
  character: CharacterTurnaround,
  concept: ConceptArt,
  pixel: GenerativeGrid,
  poster: Poster,
  ui: StageConsoleUI,
  palette: StyleStudy,
}

export default function MiniArt({ kind, className }) {
  const Art = ARTS[kind] ?? StyleStudy
  return (
    <div aria-hidden="true" className={className}>
      <Art />
    </div>
  )
}
