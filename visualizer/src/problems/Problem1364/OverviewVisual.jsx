export default function OverviewVisual() {
  return (
    <div className="ov1364" role="img" aria-label="Trust links from each customer go to contacts; each customer's invoice total is added up">
      <style>{`
        .ov1364 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1364 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1364 .link { stroke: var(--primary); stroke-width: 2; stroke-dasharray: 5 4; animation: ov1364-link 4s linear infinite; }
        .ov1364 text { fill: var(--text); font-size: 10px; text-anchor: middle; dominant-baseline: middle; }
        .ov1364 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1364-link { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: -36; } }
        @media (prefers-reduced-motion: reduce) { .ov1364 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="c" x="14" y="18" width="80" height="34" rx="6" /><text x="54" y="35">customer</text>
        <rect className="c" x="200" y="18" width="100" height="34" rx="6" /><text x="250" y="35">contact</text>
        <line className="link" x1="94" y1="35" x2="200" y2="35" />
        <rect className="c" x="14" y="72" width="80" height="34" rx="6" /><text x="54" y="89">invoices</text>
        <text className="cap" x="14" y="122">Count trusted contacts; sum invoice amounts per customer.</text>
      </svg>
    </div>
  )
}
