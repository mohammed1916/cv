export default function OverviewVisual() {
  const counts = [['A', 2], ['B', 5], ['C', 5], ['D', 1]]
  return (
    <figure className="ov1076" aria-label="Find the project or projects with the most employees, keeping ties">
      <style>{`
        .ov1076 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1076 .bar { display: grid; grid-template-columns: 28px 1fr 28px; align-items: center; gap: 8px; font-size: 13px; }
        .ov1076 .fill { height: 14px; border-radius: 6px; background: var(--surface2); overflow: hidden; }
        .ov1076 .fill i { display: block; height: 100%; background: var(--primary); transform-origin: left; animation: ov1076-grow 4s ease-in-out infinite; }
        .ov1076 .top { outline: 2px dashed var(--primary); outline-offset: 2px; border-radius: 4px; }
        @keyframes ov1076-grow { 0%, 15% { transform: scaleX(0) } 45%, 85% { transform: scaleX(1) } 100% { transform: scaleX(0) } }
        @media (prefers-reduced-motion: reduce) { .ov1076 .fill i { animation: none; transform: scaleX(1) } }
      `}</style>
      {counts.map(([name, n]) => (
        <div className={`bar${n === 5 ? ' top' : ''}`} key={name}>
          <span>{name}</span>
          <div className="fill"><i style={{ width: `${n * 20}%` }} /></div>
          <span>{n}</span>
        </div>
      ))}
      <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>tied maxima are all kept</div>
    </figure>
  )
}
