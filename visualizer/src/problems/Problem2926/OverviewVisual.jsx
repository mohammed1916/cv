export default function OverviewVisual() {
  const vals = [1, 4, 6, 3]
  const shifted = vals.map((v, i) => v - i)
  return (
    <div className="ov2926" role="img" aria-label="Each value minus its index must not drop too far between chosen picks">
      <style>{`
        .ov2926 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2926 .row { display: flex; gap: 8px; }
        .ov2926 .c { width: 56px; text-align: center; padding: 6px 0; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); }
        .ov2926 .c small { display: block; color: var(--text-dim); font-size: 10px; }
        .ov2926 .take { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2926-take 3.6s ease-in-out infinite; }
        .ov2926 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2926-take { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2926 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => <div key={i} className={`c ${i !== 1 ? 'take' : ''}`}>{v}<small>value − index {shifted[i]}</small></div>)}
      </div>
      <div className="info">picks must not drop in value minus index</div>
    </div>
  )
}
