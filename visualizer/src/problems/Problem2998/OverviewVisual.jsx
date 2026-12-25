export default function OverviewVisual() {
  const x = 26
  const y = 11
  return (
    <div className="ov2998" role="img" aria-label="Turn x into y with the fewest operations, using division by 11 or by 5 when it divides, or adjusting by one">
      <style>{`
        .ov2998 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2998 .row { display: flex; gap: 14px; align-items: center; }
        .ov2998 .v { width: 56px; height: 56px; display: grid; place-items: center; border-radius: 50%; border: 2px solid var(--border); background: var(--surface2); font-weight: 700; }
        .ov2998 .to { border-color: var(--primary); color: var(--primary); }
        .ov2998 .step { color: var(--text-dim); font-size: 11px; animation: ov2998-s 3.6s ease-in-out infinite; }
        .ov2998 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2998-s { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2998 * { animation: none !important } }
      `}</style>
      <div className="row">
        <div className="v">{x}</div>
        <span className="step">−1 / ÷ · → steps</span>
        <div className="v to">{y}</div>
      </div>
      <div className="info">cheapest path of operations from x to y</div>
    </div>
  )
}
