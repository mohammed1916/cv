export default function OverviewVisual() {
  const start = [6, 2, 3, 4, 1]
  const next = [6, 3, 3, 3, 1]
  return (
    <figure className="ov1243" aria-label="Repeatedly update each interior value from its neighbours, showing the array change over rounds">
      <style>{`
        .ov1243 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1243 .row { display: flex; gap: 4px; }
        .ov1243 .n { min-width: 30px; text-align: center; padding: 5px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1243 .move { border-color: var(--primary); color: var(--primary); animation: ov1243-shift 3.6s ease-in-out infinite; }
        .ov1243 .move:nth-child(3) { animation-delay: .6s; }
        @keyframes ov1243-shift { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1243 .lbl { font-size: 11px; color: var(--text-dim); }
        .ov1243 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1243 .move { animation: none } }
      `}</style>
      <div className="row">{start.map((v, i) => <span key={i} className="n">{v}</span>)}</div>
      <div className="lbl">each interior value becomes a function of its neighbours</div>
      <div className="row">{next.map((v, i) => <span key={i} className={`n${i > 0 && i < 4 && v !== start[i] ? ' move' : ''}`}>{v}</span>)}</div>
      <div className="note">a value below both neighbours rises by one, above both falls by one; the ends stay fixed; repeat until stable</div>
    </figure>
  )
}
