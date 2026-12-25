export default function OverviewVisual() {
  const counts = [['a', 3], ['b', 1], ['c', 2]]
  return (
    <figure className="ov1207" aria-label="Count how often each value occurs, then check that no two values share a count">
      <style>{`
        .ov1207 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: center; }
        .ov1207 .row { display: flex; gap: 10px; align-items: flex-end; height: 90px; }
        .ov1207 .col { display: grid; justify-items: center; gap: 4px; font-size: 12px; }
        .ov1207 .bar { width: 30px; background: var(--primary); border-radius: 4px 4px 0 0; transform-origin: bottom; animation: ov1207-grow 4s ease-in-out infinite; }
        .ov1207 .col:nth-child(2) .bar { animation-delay: .4s; }
        .ov1207 .col:nth-child(3) .bar { animation-delay: .8s; }
        @keyframes ov1207-grow { 0%, 100% { transform: scaleY(.8) } 50% { transform: scaleY(1) } }
        .ov1207 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1207 .bar { animation: none } }
      `}</style>
      <div className="row">{counts.map(([v, n]) => (
        <div className="col" key={v}><span>{n}</span><div className="bar" style={{ height: `${n * 22}px` }} /><span>{v}</span></div>
      ))}</div>
      <div className="note">every count must be different; a repeated count means the answer is false</div>
    </figure>
  )
}
