export default function OverviewVisual() {
  const snaps = ['snap 0', 'snap 1', 'snap 2']
  return (
    <figure className="ov1146" aria-label="Set values on an array, take snapshots, and read a cell as it was at an earlier snapshot">
      <style>{`
        .ov1146 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1146 .arr { display: flex; gap: 4px; }
        .ov1146 .c { width: 34px; height: 30px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1146 .c.hit { border-color: var(--primary); color: var(--primary); animation: ov1146-set 4s ease-in-out infinite; }
        @keyframes ov1146-set { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.12) } }
        .ov1146 .snaps { display: flex; gap: 6px; font-size: 12px; }
        .ov1146 .snaps span { padding: 2px 8px; border: 1px solid var(--border); border-radius: 999px; }
        .ov1146 .snaps span:last-child { border-color: var(--primary); color: var(--primary); }
        .ov1146 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1146 .c.hit { animation: none } }
      `}</style>
      <div className="arr">{[0, 5, 0].map((v, i) => <span key={i} className={`c${i === 1 ? ' hit' : ''}`}>{v}</span>)}</div>
      <div className="snaps">{snaps.map(s => <span key={s}>{s}</span>)}</div>
      <div className="note">a read asks for the value a cell had when that snapshot was taken</div>
    </figure>
  )
}
