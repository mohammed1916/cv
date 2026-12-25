export default function OverviewVisual() {
  return (
    <div className="ov1393" role="img" aria-label="Each person's buy and sell rows are netted per person to give a single gain or loss per person">
      <style>{`
        .ov1393 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1393 .c { fill: var(--surface2); stroke: var(--border); }
        .ov1393 .gain { fill: var(--primary); opacity: .55; animation: ov1393-g 4s ease-in-out infinite; }
        .ov1393 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1393 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1393-g { 0%,100% { opacity: .3; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1393 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 120">
        <rect className="c" x="14" y="12" width="140" height="22" rx="4" /><text x="22" y="23">Ann  buy 10  sell 25</text>
        <rect className="c" x="14" y="40" width="140" height="22" rx="4" /><text x="22" y="51">Ann  buy 5   sell 3</text>
        <rect className="gain" x="170" y="12" width="136" height="50" rx="6" /><text x="180" y="37">net per person</text>
        <text className="cap" x="14" y="90">Sell minus buy, summed per person. Rows sold first still count.</text>
      </svg>
    </div>
  )
}
