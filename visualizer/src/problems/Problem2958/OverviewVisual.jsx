export default function OverviewVisual() {
  const arr = [1, 2, 2, 3, 2, 4]
  const k = 2
  return (
    <div className="ov2958" role="img" aria-label="A window grows while no value appears more than k times, and shrinks when it would">
      <style>{`
        .ov2958 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2958 .row { display: flex; gap: 6px; position: relative; }
        .ov2958 .c { width: 28px; text-align: center; padding: 5px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2958 .win { position: absolute; top: -5px; bottom: -5px; border: 2px solid var(--primary); border-radius: 6px; animation: ov2958-w 5s ease-in-out infinite; }
        .ov2958 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2958-w { 0% { left: -3px; width: 34px } 40% { left: -3px; width: 104px } 70%, 100% { left: 25px; width: 104px } }
        @media (prefers-reduced-motion: reduce) { .ov2958 * { animation: none !important } }
      `}</style>
      <div className="row">
        {arr.map((v, i) => <div key={i} className="c">{v}</div>)}
        <div className="win" aria-hidden="true" />
      </div>
      <div className="info">at most {k} copies of any value inside the window</div>
    </div>
  )
}
