export default function OverviewVisual() {
  const blocks = [[2], [1, 3], [4]]
  return (
    <div className="ov2945" role="img" aria-label="Merge adjacent blocks so block sums never decrease, keeping as many blocks as possible">
      <style>{`
        .ov2945 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2945 .row { display: flex; gap: 10px; align-items: center; }
        .ov2945 .blk { display: flex; gap: 2px; padding: 4px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); animation: ov2945-glow 4s ease-in-out infinite; }
        .ov2945 .blk:nth-child(3) { animation-delay: 1.3s; }
        .ov2945 .n { width: 20px; text-align: center; }
        .ov2945 .sum { font-size: 11px; color: var(--primary); }
        .ov2945 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2945-glow { 0%, 100% { border-color: var(--border) } 50% { border-color: var(--primary) } }
        @media (prefers-reduced-motion: reduce) { .ov2945 * { animation: none !important } }
      `}</style>
      <div className="row">
        {blocks.map((b, i) => (
          <div key={i} className="blk">{b.map((v, j) => <span key={j} className="n">{v}</span>)}<span className="sum">Σ{b.reduce((a, c) => a + c, 0)}</span></div>
        ))}
      </div>
      <div className="info">sums must not decrease from one block to the next</div>
    </div>
  )
}
