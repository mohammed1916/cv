export default function OverviewVisual() {
  return (
    <div className="ov1298" role="img" aria-label="Boxes open when a matching key is held; a box found inside opens more boxes and adds its candies">
      <style>{`
        .ov1298 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1298 .box { fill: var(--surface2); stroke: var(--border); }
        .ov1298 .open { fill: var(--primary); animation: ov1298-open 5s steps(1) infinite; opacity: 0; }
        .ov1298 .key { font-size: 14px; animation: ov1298-key 5s ease-in-out infinite; }
        .ov1298 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1298 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1298-open { 0%,30% { opacity: 0; } 40%,100% { opacity: .5; } }
        @keyframes ov1298-key { 0%,100% { transform: translateY(0); } 50% { transform: translateY(6px); } }
        @media (prefers-reduced-motion: reduce) { .ov1298 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 140">
        <rect className="box" x="20" y="20" width="60" height="44" rx="6" /><text x="50" y="42">box</text>
        <rect className="box" x="110" y="20" width="60" height="44" rx="6" /><text x="140" y="42">box</text>
        <rect className="box" x="200" y="20" width="60" height="44" rx="6" /><text x="230" y="42">box</text>
        <rect className="open" x="20" y="20" width="60" height="44" rx="6" />
        <rect className="open" x="200" y="20" width="60" height="44" rx="6" style={{animationDelay:'1s'}} />
        <text className="key" x="50" y="84">🔑</text>
        <text className="cap" x="20" y="112">Open with a key you hold; keys inside can open more boxes.</text>
        <text className="cap" x="20" y="128">Collect candies from every box you open.</text>
      </svg>
    </div>
  )
}
