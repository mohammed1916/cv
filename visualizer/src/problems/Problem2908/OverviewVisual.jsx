export default function OverviewVisual() {
  const vals = [5, 2, 8, 3, 6, 4]
  return (
    <div className="ov2908" role="img" aria-label="A mountain triplet has its middle value higher than both outer values; the smallest sum wins">
      <style>{`
        .ov2908 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2908 .row { display: flex; gap: 10px; align-items: flex-end; height: 120px; }
        .ov2908 .b { width: 30px; display: flex; justify-content: center; padding-bottom: 3px; border-radius: 5px 5px 0 0; background: var(--surface2); border: 1px solid var(--border); }
        .ov2908 .mid { border-color: var(--primary); background: color-mix(in srgb, var(--primary) 25%, transparent); animation: ov2908-peak 4s ease-in-out infinite; }
        .ov2908 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2908-peak { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2908 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => <div key={i} style={{ height: v * 14 }} className={`b ${i === 2 ? 'mid' : ''}`}>{v}</div>)}
      </div>
      <div className="info">the middle value must beat both neighbours; minimise their sum</div>
    </div>
  )
}
