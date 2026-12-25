export default function OverviewVisual() {
  const a = [4, 7, 1]
  const b = [7, 2, 4, 4]
  const both = a.filter(v => b.includes(v))
  return (
    <div className="ov2956" role="img" aria-label="Two arrays overlap on shared values; count how many entries of each array appear in the other">
      <style>{`
        .ov2956 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2956 .venn { position: relative; width: 240px; height: 110px; }
        .ov2956 .circ { position: absolute; top: 0; width: 120px; height: 110px; border-radius: 50%; border: 2px solid var(--border); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }
        .ov2956 .left { left: 0; background: color-mix(in srgb, #0ea5e9 14%, transparent); border-color: #0ea5e9; }
        .ov2956 .right { right: 0; background: color-mix(in srgb, #f59e0b 14%, transparent); border-color: #f59e0b; }
        .ov2956 .overlap { position: absolute; left: 60px; top: 30px; width: 40px; height: 40px; border-radius: 50%; background: var(--primary); color: #fff; display: grid; place-items: center; font-weight: 700; animation: ov2956-pulse 3s ease-in-out infinite; }
        .ov2956 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2956-pulse { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.1) } }
        @media (prefers-reduced-motion: reduce) { .ov2956 * { animation: none !important } }
      `}</style>
      <div className="venn">
        <div className="circ left"><span>array 1</span><span>{a.length} values</span></div>
        <div className="circ right"><span>array 2</span><span>{b.length} values</span></div>
        <div className="overlap">{both.length}</div>
      </div>
      <div className="info">count entries of each array that appear in the other</div>
    </div>
  )
}
