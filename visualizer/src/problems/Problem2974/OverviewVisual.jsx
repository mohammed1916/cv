export default function OverviewVisual() {
  const nums = [2, 5, 7, 9]
  return (
    <div className="ov2974" role="img" aria-label="Each round the two players alternately remove the smallest and largest pair, and the round's result is the pair sum">
      <style>{`
        .ov2974 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2974 .row { display: flex; gap: 6px; }
        .ov2974 .c { width: 34px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2974 .min { color: #0ea5e9; border-color: #0ea5e9; animation: ov2974-a 3.2s ease-in-out infinite; }
        .ov2974 .max { color: #f59e0b; border-color: #f59e0b; animation: ov2974-b 3.2s ease-in-out infinite; }
        .ov2974 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2974-a { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(-4px) } }
        @keyframes ov2974-b { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2974 * { animation: none !important } }
      `}</style>
      <div className="row">
        {nums.map((v, i) => <div key={i} className={`c ${i === 0 ? 'min' : ''} ${i === nums.length - 1 ? 'max' : ''}`}>{v}</div>)}
      </div>
      <div className="info">blue = smallest, amber = largest; the sorted list is paired off each turn</div>
    </div>
  )
}
