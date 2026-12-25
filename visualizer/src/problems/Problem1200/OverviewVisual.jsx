export default function OverviewVisual() {
  const sorted = [1, 3, 6, 10]
  return (
    <figure className="ov1200" aria-label="In sorted order, the closest values are neighbours; collect each pair with the smallest gap">
      <style>{`
        .ov1200 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1200 .row { display: flex; gap: 14px; align-items: center; }
        .ov1200 .n { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1200 .gap { font-size: 11px; color: var(--text-dim); }
        .ov1200 .best { color: var(--primary); font-weight: 700; animation: ov1200-pulse 3.4s ease-in-out infinite; }
        @keyframes ov1200-pulse { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1200 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1200 .best { animation: none } }
      `}</style>
      <div className="row">{sorted.map((v, i) => (
        <span key={v} style={{ display: 'contents' }}>
          {i > 0 && <span className={`gap${sorted[i] - sorted[i - 1] === 2 ? ' best' : ''}`}>{sorted[i] - sorted[i - 1]}</span>}
          <span className="n">{v}</span>
        </span>
      ))}</div>
      <div className="note">only neighbours after sorting can have the smallest difference; keep every pair that ties it</div>
    </figure>
  )
}
