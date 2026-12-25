export default function OverviewVisual() {
  const freq = [[1, 'a'], [5, 'b'], [2, 'c'], [9, 'd']]
  const sorted = [...freq].sort((x, y) => y[0] - x[0])
  return (
    <div className="ov3016" role="img" aria-label="Give the most frequent letters the cheapest key slots first, so the total press count is lowest">
      <style>{`
        .ov3016 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3016 .r { display: flex; gap: 8px; align-items: center; }
        .ov3016 .bar { height: 10px; background: var(--primary); border-radius: 3px; animation: ov3016-g 3.4s ease-in-out infinite; }
        .ov3016 .lbl { width: 24px; font-family: monospace; }
        .ov3016 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3016-g { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3016 * { animation: none !important } }
      `}</style>
      {sorted.map(([f, l], i) => (
        <div key={l} className="r">
          <span className="lbl">{l}</span>
          <div className="bar" style={{ width: f * 8, animationDelay: `${i * 0.3}s` }} />
          <span>{f}</span>
        </div>
      ))}
      <div className="info">longest bars take the cheapest slots first; the word is large, so count fast</div>
    </div>
  )
}
