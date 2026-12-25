export default function OverviewVisual() {
  const blocks = ['aabb', 'bbaa']
  return (
    <div className="ov2953" role="img" aria-label="Split the string into blocks where each letter repeats exactly k times and neighbours are close in the alphabet">
      <style>{`
        .ov2953 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov2953 .row { display: flex; gap: 10px; }
        .ov2953 .blk { padding: 6px 10px; border-radius: 8px; border: 2px solid var(--border); background: var(--surface2); animation: ov2953-glow 4s ease-in-out infinite; }
        .ov2953 .blk:nth-child(2) { animation-delay: 1.5s; }
        .ov2953 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2953-glow { 0%, 100% { border-color: var(--border) } 50% { border-color: var(--primary) } }
        @media (prefers-reduced-motion: reduce) { .ov2953 * { animation: none !important } }
      `}</style>
      <div className="row">{blocks.map((b, i) => <div key={i} className="blk">{b}</div>)}</div>
      <div className="info">each letter appears exactly k times in a block, and neighbours sit within two letters</div>
    </div>
  )
}
