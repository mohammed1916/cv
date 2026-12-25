export default function OverviewVisual() {
  const nums = [1, 2, 2, 3, 3, 4]
  const lanes = [[1, 2, 3, 4], [2, 3]]
  return (
    <figure className="ov1121" aria-label="Deal a sorted array into increasing sequences, each at least length K">
      <style>{`
        .ov1121 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1121 .arr { display: flex; gap: 6px; }
        .ov1121 .n { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 13px; }
        .ov1121 .lane { display: flex; gap: 6px; align-items: center; padding-left: 4px; }
        .ov1121 .lane span { width: 28px; height: 22px; display: grid; place-items: center; border-radius: 4px; background: var(--primary); color: var(--surface2); font-size: 12px; animation: ov1121-deal 4.5s ease-in-out infinite; }
        .ov1121 .lane span:nth-child(2) { animation-delay: .3s; }
        @keyframes ov1121-deal { 0%, 100% { transform: translateY(-4px); opacity: .5 } 50% { transform: translateY(0); opacity: 1 } }
        .ov1121 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1121 .lane span { animation: none } }
      `}</style>
      <div className="arr">{nums.map((n, i) => <span key={i} className="n">{n}</span>)}</div>
      {lanes.map((l, i) => <div className="lane" key={i}>{l.map(v => <span key={v}>{v}</span>)}</div>)}
      <div className="note">each equal value must go to a different sequence; every sequence needs at least K numbers</div>
    </figure>
  )
}
