export default function OverviewVisual() {
  const groups = [['H', 'H', 'O'], ['H', 'O', 'H']]
  return (
    <figure className="ov1117" aria-label="Hydrogen and oxygen threads gather into groups of two H and one O">
      <style>{`
        .ov1117 { margin: 0; display: grid; gap: 12px; color: var(--text); justify-items: center; }
        .ov1117 .mol { display: flex; gap: 6px; padding: 6px 10px; border: 2px dashed var(--border); border-radius: 12px; animation: ov1117-form 4s ease-in-out infinite; }
        .ov1117 .mol:nth-child(2) { animation-delay: 1.2s; }
        .ov1117 .a { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); font-weight: 700; }
        .ov1117 .a.O { background: var(--primary); color: var(--surface2); }
        @keyframes ov1117-form { 0%, 100% { border-color: var(--border) } 50% { border-color: var(--primary) } }
        .ov1117 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1117 .mol { animation: none } }
      `}</style>
      <div className="mol">{groups[0].map((x, i) => <span key={i} className={`a ${x}`}>{x}</span>)}</div>
      <div className="mol">{groups[1].map((x, i) => <span key={i} className={`a ${x}`}>{x}</span>)}</div>
      <div className="note">a group releases only when it holds two H and one O, then all three move on together</div>
    </figure>
  )
}
