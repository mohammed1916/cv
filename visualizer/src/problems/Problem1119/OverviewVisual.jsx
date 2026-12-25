export default function OverviewVisual() {
  const text = 'leetcode'.split('')
  const vowels = new Set(['e', 'o', 'e'])
  return (
    <figure className="ov1119" aria-label="Strike out the vowels and keep the other letters in order">
      <style>{`
        .ov1119 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1119 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; font-size: 18px; }
        .ov1119 .ch { width: 20px; text-align: center; }
        .ov1119 .v { color: var(--text-dim); animation: ov1119-strike 3.6s ease-in-out infinite; }
        @keyframes ov1119-strike { 0%, 100% { text-decoration: none; opacity: 1 } 50% { text-decoration: line-through; opacity: .4 } }
        .ov1119 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1119 .v { animation: none; text-decoration: line-through } }
      `}</style>
      <div className="row">{text.map((c, i) => <span key={i} className={`ch${vowels.has(c) ? ' v' : ''}`}>{c}</span>)}</div>
      <div className="note">vowels are a, e, i, o, u; consonants stay in their original order</div>
    </figure>
  )
}
