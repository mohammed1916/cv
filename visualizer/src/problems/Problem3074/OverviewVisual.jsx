export default function OverviewVisual() {
  const boxes = [5, 4, 3, 2]
  const apples = [4, 3]
  return (
    <div className="ov3074" role="img" aria-label="Pack apples into the largest boxes first, stopping once the packed capacity covers the apples">
      <style>{`
        .ov3074 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3074 .row { display: flex; gap: 10px; align-items: flex-end; }
        .ov3074 .box { width: 46px; border: 2px solid var(--border); border-radius: 0 0 6px 6px; background: var(--surface2); display: flex; flex-direction: column-reverse; padding: 3px; gap: 2px; }
        .ov3074 .fill { height: 8px; background: var(--primary); border-radius: 2px; animation: ov3074-f 3.6s ease-in-out infinite; }
        .ov3074 .used { border-color: var(--primary); }
        .ov3074 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3074-f { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3074 * { animation: none !important } }
      `}</style>
      <div className="row">
        {boxes.map((cap, i) => (
          <div key={i} className={`box ${i < 2 ? 'used' : ''}`} style={{ height: cap * 10 }}>
            {Array.from({ length: i < 2 ? (i === 0 ? 3 : 2) : 0 }, (_, j) => <div key={j} className="fill" style={{ animationDelay: `${j * 0.2}s` }} />)}
          </div>
        ))}
      </div>
      <div className="info">apples total {apples.reduce((a, b) => a + b, 0)}; use the largest boxes first until they fit</div>
    </div>
  )
}
