export default function OverviewVisual() {
  const words = [['ab', true], ['cd', true], ['ca', false]]
  return (
    <figure className="ov1239" aria-label="Concatenate words in order while skipping any word that repeats a letter, keeping the longest total length">
      <style>{`
        .ov1239 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1239 .row { display: flex; gap: 8px; }
        .ov1239 .w { padding: 4px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: ui-monospace, monospace; }
        .ov1239 .w.ok { border-color: var(--primary); color: var(--primary); animation: ov1239-add 3.6s ease-in-out infinite; }
        .ov1239 .w.ok:nth-child(2) { animation-delay: .6s; }
        @keyframes ov1239-add { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1239 .w.bad { opacity: .35; text-decoration: line-through; }
        .ov1239 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1239 .w.ok { animation: none } }
      `}</style>
      <div className="row">{words.map(([w, ok]) => <span key={w} className={`w ${ok ? 'ok' : 'bad'}`}>{w}</span>)}</div>
      <div className="note">a candidate is added only if its letters are all distinct and none overlap the letters already chosen</div>
    </figure>
  )
}
