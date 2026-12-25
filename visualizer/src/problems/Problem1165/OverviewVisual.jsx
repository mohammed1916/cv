export default function OverviewVisual() {
  const keys = ['a', 'b', 'c', 'd']
  const word = ['b', 'a', 'd']
  return (
    <figure className="ov1165" aria-label="Add up the finger travel between each pair of consecutive letters on a keyboard layout">
      <style>{`
        .ov1165 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1165 .kb { display: flex; gap: 4px; }
        .ov1165 .k { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: ui-monospace, monospace; }
        .ov1165 .k.hop { border-color: var(--primary); color: var(--primary); animation: ov1165-hop 3.6s ease-in-out infinite; }
        .ov1165 .k.hop.b { animation-delay: .9s; }
        @keyframes ov1165-hop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        .ov1165 .sum { font-size: 12px; color: var(--primary); }
        .ov1165 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1165 .k.hop { animation: none } }
      `}</style>
      <div className="kb">{keys.map(k => <span key={k} className={`k${word.includes(k) ? ' hop' : ''}${k === 'd' ? ' b' : ''}`}>{k}</span>)}</div>
      <div className="sum">the distance between each consecutive pair of letters is summed</div>
      <div className="note">the finger starts at the first key of the layout; each move costs the distance between key positions</div>
    </figure>
  )
}
