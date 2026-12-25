export default function OverviewVisual() {
  const nums = [3, 5, 2, 4]
  const target = 9
  return (
    <div className="ov2915" role="img" aria-label="Keep or skip each number to reach the target sum with as many kept numbers as possible">
      <style>{`
        .ov2915 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2915 .row { display: flex; gap: 8px; }
        .ov2915 .n { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 8px; border: 1px solid var(--border); background: var(--surface2); font-weight: 700; }
        .ov2915 .keep { animation: ov2915-keep 4s ease-in-out infinite; }
        .ov2915 .k2 { animation-delay: 0.8s; }
        .ov2915 .k4 { animation-delay: 2.4s; }
        .ov2915 .bar { width: 220px; height: 12px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); overflow: hidden; }
        .ov2915 .fill { height: 100%; background: var(--primary); animation: ov2915-fill 4s ease-in-out infinite; }
        .ov2915 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2915-keep { 0%, 100% { border-color: var(--border) } 30%, 90% { border-color: var(--primary); color: var(--primary) } }
        @keyframes ov2915-fill { 0% { width: 0 } 60%, 100% { width: 100% } }
        @media (prefers-reduced-motion: reduce) { .ov2915 * { animation: none !important } }
      `}</style>
      <div className="row">
        {nums.map((n, i) => <div key={i} className={`n keep k${i}`}>{n}</div>)}
      </div>
      <div className="bar" aria-hidden="true"><div className="fill" /></div>
      <div className="info">target sum {target}: keep the most numbers that reach it exactly</div>
    </div>
  )
}
