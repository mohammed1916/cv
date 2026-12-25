export default function OverviewVisual() {
  const days = [3, 1, 4, 2]
  return (
    <figure className="ov1107" aria-label="Count each day's first-time logins inside a window">
      <style>{`
        .ov1107 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1107 .chart { display: flex; align-items: flex-end; gap: 14px; height: 90px; padding: 0 6px; border-bottom: 2px solid var(--border); }
        .ov1107 .d { width: 30px; display: grid; justify-items: center; gap: 4px; font-size: 12px; height: 100%; justify-content: end; }
        .ov1107 .bar { width: 100%; background: var(--primary); border-radius: 4px 4px 0 0; transform-origin: bottom; animation: ov1107-rise 4s ease-in-out infinite; }
        .ov1107 .d:nth-child(3) .bar { animation-delay: .5s; }
        @keyframes ov1107-rise { 0%, 100% { transform: scaleY(.7) } 50% { transform: scaleY(1) } }
        .ov1107 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1107 .bar { animation: none } }
      `}</style>
      <div className="chart">{days.map((n, i) => (
        <div className="d" key={i}><span>{n}</span><div className="bar" style={{ height: `${n * 18}%` }} /></div>
      ))}</div>
      <div className="note">only a user's very first login counts, and only on the day it happened</div>
    </figure>
  )
}
