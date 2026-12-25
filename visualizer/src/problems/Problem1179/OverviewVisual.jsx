export default function OverviewVisual() {
  const months = ['Jan', 'Feb', 'Mar']
  return (
    <figure className="ov1179" aria-label="Pivot a table of monthly revenue rows into one row per department with a column for each month">
      <style>{`
        .ov1179 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1179 .tbl { display: grid; gap: 4px; font-size: 12px; }
        .ov1179 .r { display: grid; grid-template-columns: 56px repeat(3, 46px); gap: 4px; align-items: center; }
        .ov1179 .c { padding: 3px 0; text-align: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1179 .head .c { background: transparent; border: none; color: var(--text-dim); }
        .ov1179 .cell { animation: ov1179-fill 4s ease-in-out infinite; }
        .ov1179 .cell:nth-child(3) { animation-delay: .3s; }
        .ov1179 .cell:nth-child(4) { animation-delay: .6s; }
        @keyframes ov1179-fill { 0%, 100% { border-color: var(--border) } 50% { border-color: var(--primary) } }
        .ov1179 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1179 .cell { animation: none } }
      `}</style>
      <div className="tbl">
        <div className="r head"><span className="c">dept</span>{months.map(m => <span key={m} className="c">{m}</span>)}</div>
        <div className="r"><span className="c">D1</span><span className="c cell">10</span><span className="c cell">12</span><span className="c cell">9</span></div>
      </div>
      <div className="note">each month's revenue becomes its own column on the department's row</div>
    </figure>
  )
}
