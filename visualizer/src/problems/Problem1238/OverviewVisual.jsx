export default function OverviewVisual() {
  const codes = ['00', '01', '11', '10']
  return (
    <figure className="ov1238" aria-label="A circular Gray code: every neighbour differs from the one before by exactly one bit">
      <style>{`
        .ov1238 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1238 .row { display: flex; gap: 8px; }
        .ov1238 .c { padding: 5px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: ui-monospace, monospace; font-size: 13px; }
        .ov1238 .c.now { border-color: var(--primary); color: var(--primary); animation: ov1238-step 4s steps(4) infinite; }
        @keyframes ov1238-step { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1238 .bit { font-size: 12px; color: var(--primary); }
        .ov1238 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1238 .c.now { animation: none } }
      `}</style>
      <div className="row">{codes.map((c, i) => <span key={c} className={`c${i === 1 ? ' now' : ''}`}>{c}</span>)}</div>
      <div className="bit">one bit flips at each step: 00 to 01 flips the last bit</div>
      <div className="note">the list must start at the given value and wrap back around to its neighbour at the end</div>
    </figure>
  )
}
