export default function OverviewVisual() {
  return (
    <div className="ov1286" role="img" aria-label="A sorted string shows combinations of fixed length being produced one after another by a next button">
      <style>{`
        .ov1286 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1286 .tile { fill: var(--surface2); stroke: var(--border); }
        .ov1286 .on { fill: var(--primary); animation: ov1286-on 6s steps(1) infinite; opacity: 0; }
        .ov1286 .txt { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1286 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1286-on { 0%,100% { opacity: 0; } 10%,25% { opacity: .6; } 30% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov1286 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {['a','b','c','d'].map((ch, i) => <g key={ch}><rect className="tile" x={30+i*60} y="20" width="50" height="40" rx="6" /><text className="txt" x={55+i*60} y="40">{ch}</text></g>)}
        <rect className="on" x="30" y="20" width="50" height="40" rx="6" />
        <rect className="on" x="90" y="20" width="50" height="40" rx="6" style={{animationDelay:'1s'}} />
        <text className="cap" x="30" y="100">Call next() to step through every fixed-length combination.</text>
        <text className="cap" x="30" y="118">Check hasNext() before stepping on.</text>
      </svg>
    </div>
  )
}
