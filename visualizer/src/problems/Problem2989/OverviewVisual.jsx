export default function OverviewVisual() {
  const totals = [212, 287, 240, 275]
  const hi = Math.max(...totals)
  const lo = Math.min(...totals)
  return (
    <div className="ov2989" role="img" aria-label="Find the spread between the highest and lowest class totals">
      <style>{`
        .ov2989 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2989 .track { position: relative; width: 260px; height: 36px; }
        .ov2989 .axis { position: absolute; left: 0; right: 0; top: 17px; height: 2px; background: var(--border); }
        .ov2989 .dot { position: absolute; top: 10px; width: 14px; height: 14px; border-radius: 50%; background: var(--surface2); border: 2px solid var(--text-dim); transform: translateX(-7px); }
        .ov2989 .edge { background: var(--primary); border-color: var(--primary); }
        .ov2989 .span { position: absolute; top: 17px; height: 3px; background: var(--primary); animation: ov2989-s 3.6s ease-in-out infinite; }
        .ov2989 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2989-s { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2989 * { animation: none !important } }
      `}</style>
      <div className="track">
        <div className="axis" />
        <div className="span" style={{ left: `${((lo - 200) / 100) * 260}px`, width: `${((hi - lo) / 100) * 260}px` }} />
        {totals.map((t, i) => <span key={i} className={`dot ${t === hi || t === lo ? 'edge' : ''}`} style={{ left: `${((t - 200) / 100) * 260}px` }} />)}
      </div>
      <div className="info">spread = highest total − lowest total: {hi} − {lo} = {hi - lo}</div>
    </div>
  )
}
