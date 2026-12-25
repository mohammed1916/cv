export default function OverviewVisual() {
  const rows = ['abcde', 'fghij', 'klmno']
  const word = 'hi'
  return (
    <figure className="ov1138" aria-label="Walk a cursor over a letter board to spell a word, one letter at a time">
      <style>{`
        .ov1138 { margin: 0; display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov1138 .board { display: grid; gap: 3px; font-family: ui-monospace, monospace; }
        .ov1138 .r { display: flex; gap: 3px; }
        .ov1138 .c { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1138 .on { border-color: var(--primary); color: var(--primary); animation: ov1138-hop 3s steps(2) infinite; }
        .ov1138 .on.b { animation-delay: 1.5s; }
        @keyframes ov1138-hop { 0%, 100% { background: var(--surface2) } 50% { background: var(--primary); color: var(--surface2) } }
        .ov1138 .word { font-family: ui-monospace, monospace; letter-spacing: .2em; }
        .ov1138 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1138 .on { animation: none } }
      `}</style>
      <div className="board">{rows.map((r, ri) => (
        <div className="r" key={ri}>{r.split('').map((ch, ci) => {
          const hit = ri === 1 && (ch === 'h' || ch === 'i')
          return <span key={ci} className={`c${hit ? ' on' : ''}${ch === 'i' ? ' b' : ''}`}>{ch}</span>
        })}</div>
      ))}</div>
      <div className="word">{word}</div>
      <div className="note">moves are U, D, L, R and ! to select; the cursor starts at the top-left letter</div>
    </figure>
  )
}
