export default function OverviewVisual() {
  return (
    <div className="ov1378" role="img" aria-label="An employee table gains a column that maps each id to its unique identifier, with missing ones left blank">
      <style>{`
        .ov1378 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1378 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1378 .new { fill: var(--primary); opacity: .45; animation: ov1378-fill 4s ease-in-out infinite; }
        .ov1378 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1378 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1378-fill { 0%,100% { opacity: .2; } 50% { opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .ov1378 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        <rect className="c" x="12" y="12" width="140" height="92" rx="6" /><text x="22" y="26">id   name</text>
        <rect className="c" x="168" y="12" width="140" height="92" rx="6" /><text x="178" y="26">unique id   name</text>
        {[0,1,2].map(i => <rect key={i} className="new" x="178" y={38+i*22} width="50" height="14" rx="3" style={{animationDelay:`${i*.3}s`}} />)}
        <text className="cap" x="12" y="116">Matching keys bring in the unique id; no match gives blank.</text>
      </svg>
    </div>
  )
}
