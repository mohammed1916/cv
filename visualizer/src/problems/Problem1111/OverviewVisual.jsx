export default function OverviewVisual() {
  const s = '(()())'.split('')
  const side = ['A', 'B', 'B', 'A', 'A', 'A']
  return (
    <figure className="ov1111" aria-label="Split a parentheses string into two valid parts, alternating depths between them">
      <style>{`
        .ov1111 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: start; }
        .ov1111 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; font-size: 18px; }
        .ov1111 .ch { width: 24px; text-align: center; border-bottom: 3px solid var(--border); }
        .ov1111 .ch.B { border-color: var(--primary); color: var(--primary); }
        .ov1111 .flow { animation: ov1111-pulse 3.6s ease-in-out infinite; }
        @keyframes ov1111-pulse { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1111 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1111 .flow { animation: none } }
      `}</style>
      <div className="row flow">{s.map((c, i) => <span key={i} className={`ch ${side[i]}`}>{c}</span>)}</div>
      <div className="note">alternate the depth: deep brackets go to one part and the next level goes to the other</div>
    </figure>
  )
}
