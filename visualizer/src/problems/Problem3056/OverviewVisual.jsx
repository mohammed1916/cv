export default function OverviewVisual() {
  const buckets = [['18-25', 3, 1], ['26-35', 2, 2]]
  return (
    <div className="ov3056" role="img" aria-label="For each age group, show the share of time spent sending versus opening">
      <style>{`
        .ov3056 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3056 .r { display: flex; flex-direction: column; gap: 3px; width: 240px; }
        .ov3056 .lbl { display: flex; justify-content: space-between; color: var(--text-dim); }
        .ov3056 .bar { display: flex; height: 14px; border-radius: 6px; overflow: hidden; border: 1px solid var(--border); }
        .ov3056 .send { background: var(--primary); animation: ov3056-g 4s ease-in-out infinite; }
        .ov3056 .open { background: var(--surface2); }
        .ov3056 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3056-g { 0%, 100% { opacity: 0.75 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3056 * { animation: none !important } }
      `}</style>
      {buckets.map(([age, s, o]) => {
        const total = s + o
        return (
          <div key={age} className="r">
            <div className="lbl"><span>{age}</span><span>{Math.round((s / total) * 100)}% send</span></div>
            <div className="bar"><div className="send" style={{ width: `${(s / total) * 100}%` }} /><div className="open" style={{ width: `${(o / total) * 100}%` }} /></div>
          </div>
        )
      })}
      <div className="info">blue = share of send time; the rest is open time</div>
    </div>
  )
}
