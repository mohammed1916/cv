export default function OverviewVisual() {
  return (
    <div className="ov1410" role="img" aria-label="Escape codes in a string are swapped for their characters, and any other text stays the same">
      <style>{`
        .ov1410 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1410 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1410 .enc { fill: var(--primary); opacity: .5; animation: ov1410-swap 4s ease-in-out infinite; }
        .ov1410 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1410 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1410-swap { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1410 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        <rect className="enc" x="14" y="20" width="110" height="34" rx="5" /><text x="69" y="37">&amp;amp; code</text>
        <text x="150" y="37">→</text>
        <rect className="c" x="180" y="20" width="60" height="34" rx="5" /><text x="210" y="37">&amp;</text>
        <text className="cap" x="14" y="86">Replace only the supported codes; leave all other text as is.</text>
      </svg>
    </div>
  )
}
