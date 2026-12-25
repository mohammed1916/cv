export default function OverviewVisual() {
  const vals = [3, 6, 4, 8]
  return (
    <div className="ov3073" role="img" aria-label="Score each increasing triple of positions and report the largest score">
      <style>{`
        .ov3073 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3073 .row { display: flex; gap: 14px; align-items: flex-end; height: 100px; }
        .ov3073 .b { width: 36px; background: var(--surface2); border: 1px solid var(--border); border-radius: 5px 5px 0 0; text-align: center; font-size: 11px; padding-top: 2px; }
        .ov3073 .trip { background: color-mix(in srgb, var(--primary) 30%, transparent); border-color: var(--primary); animation: ov3073-t 3.6s ease-in-out infinite; }
        .ov3073 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3073-t { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3073 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => <div key={i} style={{ height: v * 11 }} className={`b ${[0, 1, 3].includes(i) ? 'trip' : ''}`}>{v}</div>)}
      </div>
      <div className="info">a triple of positions i &lt; j &lt; k with rising values; keep the best score</div>
    </div>
  )
}
