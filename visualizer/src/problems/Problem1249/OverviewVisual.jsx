export default function OverviewVisual() {
  const chars = '(a)b)(c'.split('')
  return (
    <figure className="ov1249" aria-label="Remove the fewest brackets so that the rest form a valid string">
      <style>{`
        .ov1249 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1249 .row { display: flex; gap: 3px; font-family: ui-monospace, monospace; font-size: 18px; }
        .ov1249 .c { width: 20px; text-align: center; }
        .ov1249 .bad { color: var(--primary); animation: ov1249-fade 3.6s ease-in-out infinite; }
        @keyframes ov1249-fade { 0%, 40% { opacity: 1 } 60%, 100% { opacity: .2 } }
        .ov1249 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1249 .bad { animation: none; opacity: .4 } }
      `}</style>
      <div className="row">{chars.map((c, i) => <span key={i} className={`c${i === 4 || i === 5 ? ' bad' : ''}`}>{c}</span>)}</div>
      <div className="note">a closing bracket with no opener before it is removed; an opener left unmatched at the end is removed too</div>
    </figure>
  )
}
