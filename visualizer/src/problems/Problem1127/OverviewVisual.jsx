export default function OverviewVisual() {
  const platforms = ['Desktop', 'Mobile', 'Both']
  return (
    <figure className="ov1127" aria-label="Count users per platform on each day, each user counted once per platform category">
      <style>{`
        .ov1127 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1127 .day { display: grid; grid-template-columns: 56px repeat(3, 1fr); gap: 6px; align-items: center; font-size: 12px; }
        .ov1127 .cell { text-align: center; padding: 4px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1127 .hot { border-color: var(--primary); color: var(--primary); animation: ov1127-tick 3.4s ease-in-out infinite; }
        @keyframes ov1127-tick { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.06) } }
        .ov1127 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1127 .hot { animation: none } }
      `}</style>
      <div className="day"><span /> {platforms.map(p => <span key={p} className="cell">{p}</span>)}</div>
      <div className="day"><span>Day 1</span><span className="cell hot">2</span><span className="cell">1</span><span className="cell">1</span></div>
      <div className="day"><span>Day 2</span><span className="cell">0</span><span className="cell hot">3</span><span className="cell">1</span></div>
      <div className="note">each user lands in exactly one platform group per day</div>
    </figure>
  )
}
