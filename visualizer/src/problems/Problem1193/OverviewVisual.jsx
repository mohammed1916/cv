export default function OverviewVisual() {
  const rows = [['Jan', 'US', 2], ['Jan', 'DE', 1], ['Feb', 'US', 3]]
  return (
    <figure className="ov1193" aria-label="Group transactions by month and country, counting all and approved ones">
      <style>{`
        .ov1193 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1193 .r { display: grid; grid-template-columns: 48px 48px 1fr 1fr; gap: 8px; font-size: 12px; align-items: center; }
        .ov1193 .cell { padding: 3px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1193 .ok { color: var(--primary); }
        .ov1193 .pulse { animation: ov1193-pulse 3.4s ease-in-out infinite; }
        @keyframes ov1193-pulse { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1193 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1193 .pulse { animation: none } }
      `}</style>
      {rows.map(([m, c, n], i) => (
        <div className="r pulse" key={i} style={{ animationDelay: `${i * 0.4}s` }}><span className="cell">{m}</span><span className="cell">{c}</span><span className="cell">{n} total</span><span className="cell ok">{Math.max(0, n - 1)} approved</span></div>
      ))}
      <div className="note">one row per month and country, with total and approved counts side by side</div>
    </figure>
  )
}
