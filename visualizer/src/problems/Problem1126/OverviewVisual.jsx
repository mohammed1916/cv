export default function OverviewVisual() {
  const rows = [['Biz 1', 4, 2], ['Biz 2', 1, 3], ['Biz 3', 5, 2]]
  return (
    <figure className="ov1126" aria-label="Keep active businesses whose event count for a type beats that type's average">
      <style>{`
        .ov1126 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1126 .r { display: grid; grid-template-columns: 60px 1fr 52px; align-items: center; gap: 8px; font-size: 13px; }
        .ov1126 .bar { height: 10px; border-radius: 5px; background: var(--primary); transform-origin: left; animation: ov1126-grow 4s ease-in-out infinite; }
        .ov1126 .avg { width: 2px; height: 16px; background: var(--text-dim); margin-left: 40%; }
        @keyframes ov1126-grow { 0%, 100% { transform: scaleX(.85) } 50% { transform: scaleX(1) } }
        .ov1126 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1126 .bar { animation: none } }
      `}</style>
      {rows.map(([n, e]) => (
        <div className="r" key={n}><span>{n}</span><div><div className="bar" style={{ width: `${e * 15}%` }} /></div><span>{e} ev</span></div>
      ))}
      <div className="note">the tick marks the average for the event type; only bars past it count</div>
    </figure>
  )
}
