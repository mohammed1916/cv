export default function OverviewVisual() {
  const puzzle = 'abcdefg'
  const words = [['bed', false], ['cab', true], ['fade', true]]
  return (
    <figure className="ov1178" aria-label="For each puzzle, count words that use only its letters and include its first letter">
      <style>{`
        .ov1178 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1178 .puz { display: flex; gap: 3px; }
        .ov1178 .l { width: 22px; height: 22px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; }
        .ov1178 .l.first { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov1178 .words { display: flex; gap: 8px; }
        .ov1178 .w { font-family: ui-monospace, monospace; padding: 3px 8px; border-radius: 6px; border: 1px solid var(--border); }
        .ov1178 .w.ok { border-color: var(--primary); animation: ov1178-ok 3.4s ease-in-out infinite; }
        .ov1178 .w.bad { opacity: .35; }
        @keyframes ov1178-ok { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1178 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1178 .w.ok { animation: none } }
      `}</style>
      <div className="puz">{puzzle.split('').map((c, i) => <span key={c} className={`l${i === 0 ? ' first' : ''}`}>{c}</span>)}</div>
      <div className="words">{words.map(([w, ok]) => <span key={w} className={`w ${ok ? 'ok' : 'bad'}`}>{w}</span>)}</div>
      <div className="note">a word counts only when it has the first letter and every letter comes from the puzzle</div>
    </figure>
  )
}
