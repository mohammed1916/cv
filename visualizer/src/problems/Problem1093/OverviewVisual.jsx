export default function OverviewVisual() {
  const bars = [1, 2, 4, 7, 5, 2, 1]
  return (
    <figure className="ov1093" aria-label="From value counts, read off min, max, mean, median and mode">
      <style>{`
        .ov1093 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1093 .hist { display: flex; align-items: flex-end; gap: 6px; height: 90px; border-bottom: 2px solid var(--border); padding: 0 4px; }
        .ov1093 .b { flex: 1; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; transform-origin: bottom; animation: ov1093-grow 4s ease-in-out infinite; }
        .ov1093 .b.mode { background: var(--primary); }
        @keyframes ov1093-grow { 0%, 100% { transform: scaleY(.9) } 50% { transform: scaleY(1) } }
        .ov1093 .stats { display: flex; gap: 8px; font-size: 12px; flex-wrap: wrap; }
        .ov1093 .stats span { padding: 2px 8px; border: 1px solid var(--border); border-radius: 999px; }
        @media (prefers-reduced-motion: reduce) { .ov1093 .b { animation: none } }
      `}</style>
      <div className="hist">{bars.map((h, i) => <div key={i} className={`b${h === 7 ? ' mode' : ''}`} style={{ height: `${h * 12}%` }} />)}</div>
      <div className="stats"><span>min</span><span>max</span><span>mean</span><span>median</span><span>mode</span></div>
    </figure>
  )
}
