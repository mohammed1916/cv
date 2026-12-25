export default function OverviewVisual() {
  const levels = [[1], [7, 0], [-4, 9, 2]]
  return (
    <figure className="ov1161" aria-label="Sum the values on each level of a tree and pick the level with the largest sum">
      <style>{`
        .ov1161 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1161 .lv { display: grid; grid-auto-flow: column; gap: 8px; align-items: center; }
        .ov1161 .lab { font-size: 11px; color: var(--text-dim); width: 60px; }
        .ov1161 .n { min-width: 30px; text-align: center; padding: 3px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1161 .best { border-color: var(--primary); }
        .ov1161 .best .n { border-color: var(--primary); color: var(--primary); animation: ov1161-hi 3.6s ease-in-out infinite; }
        @keyframes ov1161-hi { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1161 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1161 .best .n { animation: none } }
      `}</style>
      {levels.map((vals, i) => (
        <div className={`lv${i === 1 ? ' best' : ''}`} key={i}>
          <span className="lab">level {i + 1}</span>
          {vals.map((v, j) => <span key={j} className="n">{v}</span>)}
          <span className="lab">sum {vals.reduce((a, b) => a + b, 0)}</span>
        </div>
      ))}
      <div className="note">ties go to the smaller level number</div>
    </figure>
  )
}
