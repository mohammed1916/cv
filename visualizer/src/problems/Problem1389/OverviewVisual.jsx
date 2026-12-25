export default function OverviewVisual() {
  return (
    <div className="ov1389" role="img" aria-label="Values are inserted one at a time into a list at the given index, shifting the rest to the right">
      <style>{`
        .ov1389 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1389 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1389 .new { fill: var(--primary); animation: ov1389-ins 4s ease-in-out infinite; }
        .ov1389 text { fill: var(--text); font-size: 11px; text-anchor: middle; dominant-baseline: middle; }
        .ov1389 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1389-ins { 0%,100% { transform: translateX(0); } 50% { transform: translateX(30px); } }
        @media (prefers-reduced-motion: reduce) { .ov1389 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {[1,2,3].map((v,i) => <g key={i}><rect className="c" x={14+i*50} y="24" width="42" height="28" rx="4" /><text x={35+i*50} y="38">{v}</text></g>)}
        <g className="new"><rect x="64" y="24" width="42" height="28" rx="4" /><text x="85" y="38">9</text></g>
        <text className="cap" x="14" y="82">Insert at index 1: later values shift one place to the right.</text>
      </svg>
    </div>
  )
}
