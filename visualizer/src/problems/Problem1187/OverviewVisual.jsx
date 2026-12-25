export default function OverviewVisual() {
  const arr = [1, 5, 3, 6, 7]
  const repl = [1, 3, 2, 4]
  return (
    <figure className="ov1187" aria-label="Make an array strictly increasing by replacing values with the smallest suitable numbers from a second array">
      <style>{`
        .ov1187 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1187 .row { display: flex; gap: 4px; }
        .ov1187 .n { min-width: 30px; text-align: center; padding: 5px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1187 .bad { border-color: var(--primary); animation: ov1187-swap 3.6s ease-in-out infinite; }
        .ov1187 .bad.b { animation-delay: 1.2s; }
        @keyframes ov1187-swap { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1187 .lbl { font-size: 11px; color: var(--text-dim); }
        .ov1187 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1187 .bad { animation: none } }
      `}</style>
      <div className="row">{arr.map((v, i) => <span key={i} className={`n${i === 1 || i === 2 ? ' bad' : ''}${i === 2 ? ' b' : ''}`}>{v}</span>)}</div>
      <div className="lbl">replacement pool</div>
      <div className="row">{repl.map((v, i) => <span key={i} className="n">{v}</span>)}</div>
      <div className="note">a value that breaks the increasing order is replaced by a pool value that keeps it going, with the fewest changes</div>
    </figure>
  )
}
