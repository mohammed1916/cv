export default function OverviewVisual() {
  const a = 'abcde'.split('')
  const b = 'ace'.split('')
  const matched = new Set([0, 2, 4])
  return (
    <figure className="ov1143" aria-label="Find the longest run of letters shared by two words in the same order">
      <style>{`
        .ov1143 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: start; }
        .ov1143 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; }
        .ov1143 .c { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1143 .m { border-color: var(--primary); color: var(--primary); animation: ov1143-match 3.6s ease-in-out infinite; }
        .ov1143 .m:nth-child(3) { animation-delay: .6s; }
        @keyframes ov1143-match { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1143 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1143 .m { animation: none } }
      `}</style>
      <div className="row">{a.map((c, i) => <span key={i} className={`c${matched.has(i) ? ' m' : ''}`}>{c}</span>)}</div>
      <div className="row">{b.map((c, i) => <span key={i} className="c m">{c}</span>)}</div>
      <div className="note">letters need not be adjacent, but the order in each word must be kept</div>
    </figure>
  )
}
