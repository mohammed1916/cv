export default function OverviewVisual() {
  const days = [1, 2, 3, 4, 5, 6, 7, 8]
  const state = d => (d <= 3 ? 'F' : d <= 6 ? 'S' : 'F')
  return (
    <figure className="ov1225" aria-label="Group consecutive days with the same state into ranges with start and end dates">
      <style>{`
        .ov1225 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1225 .row { display: flex; gap: 4px; }
        .ov1225 .d { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; }
        .ov1225 .s { border-color: var(--primary); color: var(--primary); }
        .ov1225 .band { display: flex; gap: 4px; }
        .ov1225 .b { height: 8px; width: 36px; border-radius: 4px; background: var(--primary); animation: ov1225-slide 4s ease-in-out infinite; }
        .ov1225 .b.f { background: var(--text-dim); animation-delay: .5s; }
        @keyframes ov1225-slide { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1225 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1225 .b { animation: none } }
      `}</style>
      <div className="row">{days.map(d => <span key={d} className={`d${state(d) === 'S' ? ' s' : ''}`}>{d}</span>)}</div>
      <div className="band"><span className="b f" /><span className="b" /><span className="b f" /></div>
      <div className="note">each run of equal state becomes one row with its first and last date</div>
    </figure>
  )
}
