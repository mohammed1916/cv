export default function OverviewVisual() {
  const letters = ['a', 'b', 'c']
  const weights = [1, 2, 1]
  return (
    <div className="ov2950" role="img" aria-label="Each letter group carries a weight; substrings whose weighted sum is divisible by a divisor are counted">
      <style>{`
        .ov2950 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2950 .row { display: flex; gap: 8px; }
        .ov2950 .c { width: 58px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2950 .c b { color: var(--primary); }
        .ov2950 .sum { font-family: monospace; color: var(--text); animation: ov2950-s 4s ease-in-out infinite; }
        .ov2950 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2950-s { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2950 * { animation: none !important } }
      `}</style>
      <div className="row">
        {letters.map((l, i) => <div key={l} className="c">{l} <b>= {weights[i]}</b></div>)}
      </div>
      <div className="sum">"a b" → 1 + 2 = 3 → divisible by 3</div>
      <div className="info">count substrings by weighted sum for each divisor</div>
    </div>
  )
}
