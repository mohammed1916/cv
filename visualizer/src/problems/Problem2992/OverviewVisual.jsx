export default function OverviewVisual() {
  const perm = [3, 1, 2]
  return (
    <div className="ov2992" role="img" aria-label="A permutation is self-divisible when each position divides its value or is divided by it">
      <style>{`
        .ov2992 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2992 .row { display: flex; gap: 8px; }
        .ov2992 .c { width: 52px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov2992 .ok { color: #16a34a; border-color: #16a34a; animation: ov2992-ok 3s ease-in-out infinite; }
        .ov2992 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2992-ok { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2992 * { animation: none !important } }
      `}</style>
      <div className="row">
        {perm.map((v, i) => {
          const pos = i + 1
          const good = v % pos === 0 || pos % v === 0
          return <div key={i} className={`c ${good ? 'ok' : ''}`}>pos {pos}·val {v}</div>
        })}
      </div>
      <div className="info">count permutations where every position pairs with a divisor relation</div>
    </div>
  )
}
