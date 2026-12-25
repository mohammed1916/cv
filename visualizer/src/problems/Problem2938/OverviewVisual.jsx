export default function OverviewVisual() {
  const start = '1010010'
  return (
    <div className="ov2938" role="img" aria-label="Adjacent swaps move every 1 to the right end of the string, counting the swaps">
      <style>{`
        .ov2938 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 15px; font-family: monospace; }
        .ov2938 .row { display: flex; gap: 6px; }
        .ov2938 .b { width: 22px; text-align: center; padding: 4px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2938 .one { color: var(--primary); font-weight: 700; animation: ov2938-slide 4s ease-in-out infinite; }
        .ov2938 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2938-slide { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2938 * { animation: none !important } }
      `}</style>
      <div className="row">{start.split('').map((c, i) => <div key={i} className={`b ${c === '1' ? 'one' : ''}`}>{c}</div>)}</div>
      <div className="row" style={{ color: 'var(--text-dim)' }}>{'0000111'.split('').map((c, i) => <div key={i} className="b">{c}</div>)}</div>
      <div className="info">each swap moves one 1 past one neighbour</div>
    </div>
  )
}
