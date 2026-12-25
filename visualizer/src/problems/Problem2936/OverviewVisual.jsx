export default function OverviewVisual() {
  const hidden = [2, 2, 2, 5, 5, 8, 8, 8, 8]
  const runs = []
  hidden.forEach((v, i) => { if (i === 0 || v !== hidden[i - 1]) runs.push(v) })
  return (
    <div className="ov2936" role="img" aria-label="Probe a sorted hidden array with a query tool to count how many blocks of equal values it has">
      <style>{`
        .ov2936 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2936 .strip { display: flex; gap: 2px; }
        .ov2936 .s { width: 18px; height: 22px; display: grid; place-items: center; font-size: 10px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2936 .probe { color: var(--primary); animation: ov2936-probe 4s steps(9, end) infinite; font-size: 18px; }
        .ov2936 .blocks { display: flex; gap: 6px; }
        .ov2936 .b { padding: 3px 8px; border-radius: 5px; border: 1px solid var(--primary); color: var(--primary); }
        .ov2936 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2936-probe { 0% { transform: translateX(0) } 100% { transform: translateX(160px) } }
        @media (prefers-reduced-motion: reduce) { .ov2936 * { animation: none !important } }
      `}</style>
      <div className="strip">{hidden.map((v, i) => <div key={i} className="s">{v}</div>)}</div>
      <div className="probe" aria-hidden="true">▲</div>
      <div className="blocks">{runs.map((_, i) => <span key={i} className="b">block {i + 1}</span>)}</div>
      <div className="info">you can only probe values; count the runs of equal values</div>
    </div>
  )
}
