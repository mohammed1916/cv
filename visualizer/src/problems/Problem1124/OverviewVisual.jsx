export default function OverviewVisual() {
  const hours = [9, 6, 10, 2, 11, 3]
  return (
    <figure className="ov1124" aria-label="Mark tiring days above 8 hours, then find the longest stretch where tiring days outnumber others">
      <style>{`
        .ov1124 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: start; }
        .ov1124 .row { display: flex; gap: 6px; align-items: flex-end; height: 80px; }
        .ov1124 .b { width: 26px; background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 4px 0 0; display: grid; place-items: end center; font-size: 11px; }
        .ov1124 .b.t { background: var(--primary); color: var(--surface2); }
        .ov1124 .win { outline: 2px dashed var(--primary); outline-offset: 3px; border-radius: 6px; animation: ov1124-slide 4.5s steps(3) infinite; }
        @keyframes ov1124-slide { 0% { transform: translateX(0) } 33% { transform: translateX(32px) } 66%, 100% { transform: translateX(64px) } }
        .ov1124 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1124 .win { animation: none } }
      `}</style>
      <div className="row">{hours.map((h, i) => <span key={i} className={`b${h > 8 ? ' t' : ''}${i < 3 ? ' win' : ''}`} style={{ height: `${h * 8}%` }}>{h}</span>)}</div>
      <div className="note">filled days are tiring (over 8 hours); a window's score is tiring minus others</div>
    </figure>
  )
}
