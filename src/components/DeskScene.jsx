import { cn } from '../lib/cn.js'

/*
 * Creative festival desk illustration: "IDEATE CREATE SHARE" mug, laptop with
 * design/film stickers, mirrorless camera, and an all-access festival pass.
 */
export default function DeskScene({ className }) {
  const ink = {
    stroke: 'currentColor',
    strokeWidth: 3,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }
  return (
    <svg viewBox="0 0 520 200" aria-hidden="true" focusable="false" className={cn('overflow-visible text-ink', className)}>
      {/* desk */}
      <path d="M2 171c130-3 330-3 516-1" {...ink} fill="none" />
      <path
        d="M24 184l12-9M70 186l12-10M150 185l12-10M232 186l12-10M318 185l12-10M404 186l12-10M478 184l12-9"
        {...ink}
        strokeWidth="2"
        fill="none"
        opacity=".45"
      />

      {/* rolled blueprint / sketchbook */}
      <g {...ink} strokeWidth="2.4">
        <path d="M128 168c-9-1-14-8-10-15 3-7 13-9 19-4 7 5 5 15-2 18-2 1-5 1-7 1Z" className="fill-paper-light" />
        <path d="M123 157l6 3 4-5M127 163l5-2" fill="none" />
        <path d="M150 170c-5-1-8-6-6-11 3-5 10-6 14-2 5 4 3 11-2 13-2 1-4 0-6 0Z" className="fill-paper-light" />
      </g>

      {/* coffee mug */}
      <g {...ink}>
        <path d="M61 95c-3-8 4-13 1-20M76 92c-3-8 4-13 1-20" fill="none" strokeWidth="2.4" opacity=".6" />
        <path d="M97 122c14 0 15 26 0 26" fill="none" />
        <path d="M40 112h57v47c0 6-5 11-11 11H51c-6 0-11-5-11-11Z" className="fill-paper-light" />
        <g textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" fontSize="10" stroke="none" fill="currentColor">
          <text x="68" y="131">THINK</text>
          <text x="68" y="143">CREATE</text>
          <text x="68" y="155">SHARE</text>
        </g>
      </g>

      {/* laptop with festival stickers */}
      <g {...ink}>
        <rect x="201" y="75" width="136" height="90" rx="9" className="fill-ink" />
        <path d="M180 165h178l-8 6H188Z" className="fill-cream-panel" />

        {/* Prism burst sticker */}
        <circle cx="232" cy="106" r="15" className="fill-paper-light" strokeWidth="2.2" />
        <polygon points="232,96 235,103 242,106 235,109 232,116 229,109 222,106 229,103" className="fill-red-bright" stroke="none" />

        {/* Stage Pass sticker */}
        <g transform="rotate(6 302 103)">
          <rect x="276" y="88" width="52" height="30" rx="5" className="fill-note-blue" strokeWidth="2.2" />
          <path d="M286 100h32M286 108h20" fill="none" strokeWidth="2.4" />
        </g>

        {/* Camera aperture sticker */}
        <g transform="rotate(-8 274 140)">
          <rect x="253" y="128" width="42" height="24" rx="6" className="fill-note" strokeWidth="2.2" />
          <text
            x="274"
            y="145"
            textAnchor="middle"
            fontFamily="Permanent Marker, cursive"
            fontSize="12"
            stroke="none"
            fill="currentColor"
          >
            LIVE
          </text>
        </g>

        {/* Music note sticker */}
        <path
          d="M312 150v-18l14-4v18"
          fill="none"
          className="stroke-paper-light"
          strokeWidth="2.5"
        />
        <circle cx="308" cy="151" r="4" className="fill-paper-light" stroke="none" />
        <circle cx="322" cy="147" r="4" className="fill-paper-light" stroke="none" />
      </g>

      {/* mirrorless camera */}
      <g {...ink} transform="rotate(-6 382 148)">
        <rect x="348" y="130" width="68" height="42" rx="8" className="fill-cream-panel" />
        <rect x="366" y="122" width="24" height="8" rx="3" className="fill-paper-light" />
        <circle cx="382" cy="151" r="14" className="fill-ink" />
        <circle cx="382" cy="151" r="7" className="fill-blue-light" strokeWidth="1.5" />
        <circle cx="405" cy="139" r="3" className="fill-red-bright" stroke="none" />
      </g>

      {/* lanyard festival badge */}
      <g {...ink}>
        <path d="M452 104c-6-12 10-18 14-6" fill="none" strokeWidth="2.4" />
        <rect x="434" y="106" width="48" height="63" rx="6" className="fill-paper-light" />
        <rect x="434" y="106" width="48" height="16" rx="4" className="fill-red-bright" stroke="none" />
        <circle cx="458" cy="140" r="9" className="fill-note-blue" strokeWidth="2" />
        <text x="458" y="162" textAnchor="middle" fontFamily="Barlow Condensed, sans-serif" fontWeight="700" fontSize="9" stroke="none" fill="currentColor">
          ALL ACCESS
        </text>
      </g>
    </svg>
  )
}
