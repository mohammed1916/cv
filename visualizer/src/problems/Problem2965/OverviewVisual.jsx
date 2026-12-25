export default function OverviewVisual() {
  const grid = [[1, 2], [2, 4]]
  return (
    <div className="ov2965" role="img" aria-label="In a grid that should hold each number once, find the repeated number and the missing one">
      <style>{`
        .ov2965 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2965 .g { display: grid; grid-template-columns: repeat(2, 40px); gap: 6px; }
        .ov2965 .c { height: 40px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-weight: 700; }
        .ov2965 .dup { border-color: #dc2626; color: #dc2626; animation: ov2965-a 3.2s ease-in-out infinite; }
        .ov2965 .info { color: var(--text-dim); font-size: 11px; }
        .ov2965 .miss { color: var(--primary); font-size: 12px; animation: ov2965-b 3.2s ease-in-out infinite; }
        @keyframes ov2965-a { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @keyframes ov2965-b { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2965 * { animation: none !important } }
      `}</style>
      <div className="g">
        {grid.flat().map((v, i) => <div key={i} className={`c ${v === 2 ? 'dup' : ''}`}>{v}</div>)}
      </div>
      <div className="miss">repeated: 2 · missing: 3</div>
      <div className="info">every value from 1 to n² should appear once</div>
    </div>
  )
}
