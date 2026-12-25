export default function OverviewVisual() {
  const seq = [0, 1, 1, 2, 4, 7]
  return (
    <figure className="ov1137" aria-label="Each new tribonacci term is the sum of the previous three terms">
      <style>{`
        .ov1137 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1137 .row { display: flex; gap: 6px; }
        .ov1137 .t { min-width: 34px; text-align: center; padding: 6px 4px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-variant-numeric: tabular-nums; }
        .ov1137 .t.new { color: var(--primary); border-color: var(--primary); animation: ov1137-sum 4s ease-in-out infinite; }
        @keyframes ov1137-sum { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        .ov1137 .tri { font-size: 12px; color: var(--text-dim); }
        .ov1137 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1137 .t.new { animation: none } }
      `}</style>
      <div className="row">{seq.map((v, i) => <span key={i} className={`t${i === seq.length - 1 ? ' new' : ''}`}>{v}</span>)}</div>
      <div className="tri">last term = sum of the three before it</div>
      <div className="note">build forward from the first three values, keeping only the last three in mind</div>
    </figure>
  )
}
