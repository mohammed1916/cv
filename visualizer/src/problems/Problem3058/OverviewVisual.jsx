export default function OverviewVisual() {
  const friends = [['A', 'B'], ['B', 'C'], ['D', 'E']]
  const mutual = { 'A-B': 0, 'B-C': 1, 'D-E': 0 }
  return (
    <div className="ov3058" role="img" aria-label="Find friend pairs that share no mutual friend">
      <style>{`
        .ov3058 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3058 .r { display: flex; gap: 10px; align-items: center; padding: 4px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3058 .pair { font-family: monospace; }
        .ov3058 .none { color: var(--primary); font-weight: 700; animation: ov3058-n 3.2s ease-in-out infinite; }
        .ov3058 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3058-n { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3058 * { animation: none !important } }
      `}</style>
      {friends.map(([a, b]) => {
        const k = `${a}-${b}`
        const count = mutual[k] ?? 0
        return (
          <div key={k} className="r">
            <span className="pair">{a} – {b}</span>
            <span className={count === 0 ? 'none' : ''}>{count === 0 ? 'no shared friend' : `${count} shared`}</span>
          </div>
        )
      })}
      <div className="info">keep the pairs marked "no shared friend"</div>
    </div>
  )
}
