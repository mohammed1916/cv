export default function OverviewVisual() {
  const words = ['we', 'love', 'code', 'and', 'we', 'love', 'tests']
  return (
    <figure className="ov1078" aria-label="Slide a two-word window through the text and collect the word after each match">
      <style>{`
        .ov1078 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1078 .line { display: flex; flex-wrap: wrap; gap: 6px; }
        .ov1078 .w { padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 13px; }
        .ov1078 .pair { position: relative; }
        .ov1078 .next { color: var(--primary); font-weight: 700; border-color: var(--primary); animation: ov1078-hit 3.6s ease-in-out infinite; }
        @keyframes ov1078-hit { 0%, 40% { transform: translateY(0); opacity: .4 } 60%, 100% { transform: translateY(-4px); opacity: 1 } }
        .ov1078 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1078 .next { animation: none } }
      `}</style>
      <div className="line">{words.map((w, i) => <span key={i} className={`w${i === 0 || i === 1 || i === 4 || i === 5 ? ' pair' : ''}${i === 2 || i === 6 ? ' next' : ''}`}>{w}</span>)}</div>
      <div className="note">every match of the phrase lifts the word that follows it</div>
    </figure>
  )
}
