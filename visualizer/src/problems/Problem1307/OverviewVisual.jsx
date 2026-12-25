export default function OverviewVisual() {
  return (
    <div className="ov1307" role="img" aria-label="Letters in words are assigned distinct digits, and the column sums must match the result word">
      <style>{`
        .ov1307 svg { width: 100%; max-width: 400px; height: auto; display: block; margin: 0 auto; }
        .ov1307 .tile { fill: var(--surface2); stroke: var(--border); }
        .ov1307 .d { fill: var(--primary); animation: ov1307-digit 4s steps(1) infinite; opacity: 0; }
        .ov1307 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1307 .cap { fill: var(--text-dim); font-size: 10px; text-anchor: start; }
        @keyframes ov1307-digit { 0%,20% { opacity: 0; } 25%,100% { opacity: .7; } }
        @media (prefers-reduced-motion: reduce) { .ov1307 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 150">
        {['S','E','N','D'].map((ch,i) => <g key={ch}><rect className="tile" x={40+i*40} y="10" width="34" height="28" rx="4" /><text x={57+i*40} y="24">{ch}</text></g>)}
        <text x="110" y="52">+ ... = ...</text>
        <rect className="d" x="40" y="10" width="34" height="28" rx="4" />
        <text className="cap" x="20" y="90">Each letter is a different digit, and no word starts with zero.</text>
        <text className="cap" x="20" y="110">The column sums must add up to the result word.</text>
      </svg>
    </div>
  )
}
