export default function OverviewVisual() {
  const pairs = [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a']]
  return (
    <figure className="ov1153" aria-label="Check whether each letter in one word can be replaced by a single target letter consistently">
      <style>{`
        .ov1153 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1153 .map { display: flex; gap: 10px; }
        .ov1153 .m { display: flex; align-items: center; gap: 4px; padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-family: ui-monospace, monospace; }
        .ov1153 .m .arr { color: var(--primary); animation: ov1153-shift 3.2s ease-in-out infinite; display: inline-block; }
        .ov1153 .m:nth-child(2) .arr { animation-delay: .4s; }
        .ov1153 .m:nth-child(3) .arr { animation-delay: .8s; }
        .ov1153 .m:nth-child(4) .arr { animation-delay: 1.2s; }
        @keyframes ov1153-shift { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(3px) } }
        .ov1153 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1153 .m .arr { animation: none } }
      `}</style>
      <div className="map">{pairs.map(([a, b]) => <span key={a} className="m">{a}<span className="arr">→</span>{b}</span>)}</div>
      <div className="note">every copy of a letter must move to the same new letter; a loop of changes needs one spare letter</div>
    </figure>
  )
}
