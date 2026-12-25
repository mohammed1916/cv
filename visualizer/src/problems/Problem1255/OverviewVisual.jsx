export default function OverviewVisual() {
  const words = ['dog', 'cat']
  const letters = ['d', 'o', 'g', 'c', 'a', 't']
  return (
    <figure className="ov1255" aria-label="Pick words that the available letters can spell, maximising the total score with each letter used once">
      <style>{`
        .ov1255 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1255 .bag { display: flex; gap: 4px; }
        .ov1255 .l { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1255 .used { border-color: var(--primary); color: var(--primary); animation: ov1255-use 3.6s ease-in-out infinite; }
        @keyframes ov1255-use { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1255 .words { display: flex; gap: 8px; font-family: ui-monospace, monospace; font-size: 13px; }
        .ov1255 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1255 .used { animation: none } }
      `}</style>
      <div className="bag">{letters.map((c, i) => <span key={i} className={`l${i < 3 ? ' used' : ''}`}>{c}</span>)}</div>
      <div className="words">{words.map(w => <span key={w}>{w}</span>)}</div>
      <div className="note">each word is either taken whole or skipped; a letter can be spent only once across the chosen words</div>
    </figure>
  )
}
