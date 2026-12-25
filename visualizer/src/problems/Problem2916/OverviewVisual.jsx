export default function OverviewVisual() {
  const arr = ['x', 'y', 'x', 'z']
  return (
    <div className="ov2916" role="img" aria-label="A moving window counts distinct values for every subarray; the squares are summed modulo a large prime">
      <style>{`
        .ov2916 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2916 .row { display: flex; gap: 6px; position: relative; }
        .ov2916 .c { width: 32px; height: 30px; display: grid; place-items: center; border-radius: 5px; border: 1px solid var(--border); background: var(--surface2); font-weight: 600; }
        .ov2916 .win { position: absolute; top: -5px; height: 40px; border: 2px solid var(--primary); border-radius: 6px; animation: ov2916-slide 5s ease-in-out infinite; }
        .ov2916 .out { font-family: monospace; color: var(--primary); font-weight: 700; }
        .ov2916 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2916-slide { 0% { left: 0; width: 32px } 25% { left: 0; width: 70px } 50% { left: 38px; width: 70px } 75%, 100% { left: 76px; width: 70px } }
        @media (prefers-reduced-motion: reduce) { .ov2916 * { animation: none !important } }
      `}</style>
      <div className="row">
        {arr.map((v, i) => <div key={i} className="c">{v}</div>)}
        <div className="win" aria-hidden="true" />
      </div>
      <div className="out">distinct count squared, summed, mod p</div>
      <div className="info">same idea as the small version, now for a long input</div>
    </div>
  )
}
