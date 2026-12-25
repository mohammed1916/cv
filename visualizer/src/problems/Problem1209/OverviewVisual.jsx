export default function OverviewVisual() {
  const before = ['a', 'b', 'b', 'b', 'a']
  return (
    <figure className="ov1209" aria-label="Remove a block of k equal adjacent letters as soon as it forms, repeating until none remain">
      <style>{`
        .ov1209 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1209 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; font-size: 16px; }
        .ov1209 .c { width: 24px; text-align: center; }
        .ov1209 .block { color: var(--primary); animation: ov1209-vanish 3.6s ease-in-out infinite; }
        @keyframes ov1209-vanish { 0%, 40% { opacity: 1 } 60%, 100% { opacity: .15 } }
        .ov1209 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1209 .block { animation: none; opacity: .4 } }
      `}</style>
      <div className="row">{before.map((c, i) => <span key={i} className={`c${i >= 1 && i <= 3 ? ' block' : ''}`}>{c}</span>)}</div>
      <div className="note">with k = 3, the three b's vanish, the neighbours join, and the check runs again</div>
    </figure>
  )
}
