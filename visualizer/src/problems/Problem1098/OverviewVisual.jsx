export default function OverviewVisual() {
  const books = [{ n: 'Book A', s: 2 }, { n: 'Book B', s: 9 }, { n: 'Book C', s: 0 }]
  return (
    <figure className="ov1098" aria-label="Keep books with few sales inside the date window, dropping those above the threshold">
      <style>{`
        .ov1098 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1098 .row { display: grid; grid-template-columns: 80px 1fr; align-items: center; gap: 8px; font-size: 13px; }
        .ov1098 .gauge { height: 10px; background: var(--surface2); border-radius: 5px; position: relative; }
        .ov1098 .gauge i { position: absolute; left: 0; top: 0; bottom: 0; background: var(--primary); border-radius: 5px; animation: ov1098-fill 4s ease-in-out infinite; }
        .ov1098 .cut { position: absolute; top: -4px; bottom: -4px; width: 2px; background: var(--text-dim); left: 40%; }
        @keyframes ov1098-fill { 0%, 100% { width: 10% } 50% { width: 60% } }
        .ov1098 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1098 .gauge i { animation: none; width: 30% } }
      `}</style>
      {books.map(b => (
        <div className="row" key={b.n}><span>{b.n}</span><div className="gauge"><i style={{ width: `${b.s * 10}%` }} /><span className="cut" /></div></div>
      ))}
      <div className="note">the line is the sales limit; a book is kept only when its window sales stay under it</div>
    </figure>
  )
}
