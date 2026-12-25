export default function OverviewVisual() {
  return (
    <div className="ov1363" role="img" aria-label="Digits are arranged from largest to smallest; a digit sum check decides whether the whole number divides by three">
      <style>{`
        .ov1363 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1363 .d { fill: var(--surface2); stroke: var(--border); }
        .ov1363 .sum { fill: var(--primary); animation: ov1363-sum 4s ease-in-out infinite; }
        .ov1363 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1363 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1363-sum { 0%,100% { opacity: .4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1363 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[9,8,7,3,1].map((d,i) => <g key={i}><rect className="d" x={14+i*46} y="18" width="38" height="30" rx="5" /><text x={33+i*46} y="33">{d}</text></g>)}
        <rect className="sum" x="14" y="56" width="216" height="12" rx="4" />
        <text className="cap" x="14" y="92">Largest first; keep the digit sum a multiple of three.</text>
      </svg>
    </div>
  )
}
