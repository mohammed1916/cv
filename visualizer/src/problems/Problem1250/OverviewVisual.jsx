export default function OverviewVisual() {
  const nums = [6, 10, 15]
  return (
    <figure className="ov1250" aria-label="Decide whether integer combinations of the values can give exactly one">
      <style>{`
        .ov1250 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1250 .row { display: flex; gap: 6px; }
        .ov1250 .n { padding: 5px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 13px; }
        .ov1250 .sum { font-family: ui-monospace, monospace; font-size: 13px; color: var(--primary); animation: ov1250-tally 4s ease-in-out infinite; }
        @keyframes ov1250-tally { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1250 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1250 .sum { animation: none } }
      `}</style>
      <div className="row">{nums.map(v => <span key={v} className="n">{v}</span>)}</div>
      <div className="sum">6·(-1) + 10·(-1) + 15·1 = -1, so the sign flips to give 1</div>
      <div className="note">it is good when the greatest common divisor of all values is one, which is what makes a combination reach one</div>
    </figure>
  )
}
