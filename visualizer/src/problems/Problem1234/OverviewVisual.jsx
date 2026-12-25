export default function OverviewVisual() {
  const s = 'QWEE'.split('')
  return (
    <figure className="ov1234" aria-label="Find the shortest substring to replace so every letter appears the same number of times">
      <style>{`
        .ov1234 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1234 .row { display: flex; gap: 4px; font-family: ui-monospace, monospace; font-size: 18px; }
        .ov1234 .c { width: 26px; text-align: center; border-bottom: 3px solid var(--border); }
        .ov1234 .swap { border-color: var(--primary); color: var(--primary); animation: ov1234-hl 3.6s ease-in-out infinite; }
        @keyframes ov1234-hl { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1234 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1234 .swap { animation: none } }
      `}</style>
      <div className="row">{s.map((c, i) => <span key={i} className={`c${i >= 2 ? ' swap' : ''}`}>{c}</span>)}</div>
      <div className="note">letters outside the replaced window must already be within the target count; the window is the part to rewrite</div>
    </figure>
  )
}
