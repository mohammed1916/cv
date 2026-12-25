export default function OverviewVisual() {
  const a = ['x', 'y', 'x']
  const b = ['y', 'x', 'x']
  return (
    <figure className="ov1247" aria-label="Find the fewest swaps that make two strings of x and y letters identical">
      <style>{`
        .ov1247 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1247 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; }
        .ov1247 .c { width: 26px; height: 26px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1247 .diff { border-color: var(--primary); color: var(--primary); animation: ov1247-pulse 3.4s ease-in-out infinite; }
        @keyframes ov1247-pulse { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1247 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1247 .diff { animation: none } }
      `}</style>
      <div className="row">{a.map((c, i) => <span key={i} className={`c${c !== b[i] ? ' diff' : ''}`}>{c}</span>)}</div>
      <div className="row">{b.map((c, i) => <span key={i} className={`c${c !== a[i] ? ' diff' : ''}`}>{c}</span>)}</div>
      <div className="note">count the x-y mismatches in each direction; a pair of opposite mismatches costs one swap</div>
    </figure>
  )
}
