export default function OverviewVisual() {
  const nums = [4, 2, 6, 3, 5]
  return (
    <figure className="ov1144" aria-label="Lower values by single steps so the array alternates between peaks and valleys">
      <style>{`
        .ov1144 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1144 .chart { display: flex; align-items: flex-end; gap: 10px; height: 90px; border-bottom: 2px solid var(--border); padding: 0 6px; }
        .ov1144 .b { width: 26px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; transform-origin: bottom; }
        .ov1144 .b.cut { background: var(--primary); animation: ov1144-lower 4s ease-in-out infinite; }
        @keyframes ov1144-lower { 0%, 100% { transform: scaleY(1) } 50% { transform: scaleY(.8) } }
        .ov1144 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1144 .b.cut { animation: none } }
      `}</style>
      <div className="chart">{nums.map((v, i) => <div key={i} className={`b${i % 2 === 0 ? ' cut' : ''}`} style={{ height: `${v * 14}%` }} />)}</div>
      <div className="note">each move lowers one value by one; neighbours must alternate up and down</div>
    </figure>
  )
}
