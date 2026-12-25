export default function OverviewVisual() {
  return (
    <div className="ov1290" role="img" aria-label="A linked list of bits; reading left to right, each bit doubles the running value and adds itself">
      <style>{`
        .ov1290 svg { width: 100%; max-width: 420px; height: auto; display: block; margin: 0 auto; }
        .ov1290 .node { fill: var(--surface2); stroke: var(--primary); }
        .ov1290 .arr { stroke: var(--text-dim); stroke-width: 1.5; }
        .ov1290 .on { fill: var(--primary); animation: ov1290-walk 4.8s steps(1) infinite; }
        .ov1290 text { fill: var(--text); font-size: 12px; text-anchor: middle; dominant-baseline: middle; }
        .ov1290 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1290-walk { 0%,100% { opacity: .15; } 25%,100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1290 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        {[1,0,1,1].map((b, i) => <g key={i}><rect className="node" x={20+i*70} y="24" width="44" height="34" rx="6" /><text x={42+i*70} y="41">{b}</text>{i<3 && <line className="arr" x1={64+i*70} y1="41" x2={90+i*70} y2="41" />}</g>)}
        <rect className="on" x="20" y="60" width="280" height="4" rx="2" />
        <text className="cap" x="20" y="100">Value = value * 2 + bit, from the head to the tail.</text>
        <text className="cap" x="20" y="118">Result: the number those bits form.</text>
      </svg>
    </div>
  )
}
