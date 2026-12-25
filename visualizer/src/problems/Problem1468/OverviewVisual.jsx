export default function OverviewVisual() {
  return (
    <div className="ov1468" role="img" aria-label="Each employee's salary is taken and reduced by a tax rate that depends on the company's highest salary">
      <style>{`
        .ov1468 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1468 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1468 .after { fill: var(--primary); opacity: .55; animation: ov1468-after 4.5s ease-in-out infinite; }
        .ov1468 text { fill: var(--text); font-size: 11px; dominant-baseline: middle; }
        .ov1468 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1468-after { 0%,100% { opacity: .3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov1468 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 110">
        <rect className="c" x="14" y="16" width="140" height="28" rx="5" /><text x="22" y="30">salary 1000</text>
        <rect className="after" x="14" y="56" width="140" height="28" rx="5" /><text x="22" y="70">after tax 900</text>
        <text className="cap" x="170" y="50">Tax band set by the company's top salary.</text>
        <text className="cap" x="14" y="100">Round the result; each salary gets its own rate.</text>
      </svg>
    </div>
  )
}
