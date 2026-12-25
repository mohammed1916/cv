export default function OverviewVisual() {
  return (
    <div className="ov1374" role="img" aria-label="A string of length n is built so that each letter shows up an odd number of times">
      <style>{`
        .ov1374 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1374 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1374 .a { fill: var(--primary); opacity: .6; animation: ov1374-add 5s steps(1) infinite; opacity: 0; }
        .ov1374 text { fill: var(--text); font-size: 13px; text-anchor: middle; dominant-baseline: middle; font-family: monospace; }
        .ov1374 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1374-add { 0%,20% { opacity: 0; } 25%,100% { opacity: .6; } }
        @media (prefers-reduced-motion: reduce) { .ov1374 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        {'xxxyyy'.split('').map((ch,i) => <g key={i}><rect className="c" x={14+i*44} y="18" width="36" height="32" rx="5" /><text x={32+i*44} y="34">{ch}</text></g>)}
        <rect className="a" x="14" y="18" width="36" height="32" rx="5" />
        <text className="cap" x="14" y="82">Every letter used must appear an odd number of times.</text>
      </svg>
    </div>
  )
}
