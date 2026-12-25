export default function OverviewVisual() {
  const word = 'aabaa'.split('')
  return (
    <figure className="ov1156" aria-label="Swap one letter to join two runs of the same letter into a longer run">
      <style>{`
        .ov1156 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1156 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; font-size: 18px; }
        .ov1156 .c { width: 26px; text-align: center; border-bottom: 3px solid var(--border); }
        .ov1156 .odd { color: var(--primary); animation: ov1156-swap 3.6s ease-in-out infinite; border-bottom-color: var(--primary); }
        @keyframes ov1156-swap { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
        .ov1156 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1156 .odd { animation: none } }
      `}</style>
      <div className="row">{word.map((c, i) => <span key={i} className={`c${c === 'b' ? ' odd' : ''}`}>{c}</span>)}</div>
      <div className="note">swap the single different letter with a matching one to make the longest block</div>
    </figure>
  )
}
