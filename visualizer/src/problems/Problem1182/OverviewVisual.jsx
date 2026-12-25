export default function OverviewVisual() {
  const colors = [1, 3, 2, 1, 3]
  const query = { i: 2, c: 1 }
  return (
    <figure className="ov1182" aria-label="For a colour and a position, find the distance to the nearest position with that colour">
      <style>{`
        .ov1182 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1182 .row { display: flex; gap: 4px; }
        .ov1182 .c { width: 34px; height: 30px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1182 .hit { border-color: var(--primary); color: var(--primary); animation: ov1182-ping 3s ease-in-out infinite; }
        .ov1182 .q { border: 2px solid var(--primary); }
        @keyframes ov1182-ping { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1182 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1182 .hit { animation: none } }
      `}</style>
      <div className="row">{colors.map((c, i) => <span key={i} className={`c${c === query.c ? ' hit' : ''}${i === query.i ? ' q' : ''}`}>{c}</span>)}</div>
      <div className="note">query: from the boxed position, the nearest cell of colour {query.c}; the answer is the index gap</div>
    </figure>
  )
}
