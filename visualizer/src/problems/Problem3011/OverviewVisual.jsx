export default function OverviewVisual() {
  const arr = [8, 3, 5]
  const bits = v => v.toString(2).split('').filter(c => c === '1').length
  return (
    <div className="ov3011" role="img" aria-label="Values can only swap with neighbours that have the same number of set bits; check if the array can end up sorted">
      <style>{`
        .ov3011 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3011 .row { display: flex; gap: 10px; }
        .ov3011 .c { display: flex; flex-direction: column; align-items: center; padding: 6px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3011 .c small { color: var(--primary); font-weight: 700; }
        .ov3011 .sw { color: var(--primary); animation: ov3011-s 3s ease-in-out infinite; }
        .ov3011 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3011-s { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3011 * { animation: none !important } }
      `}</style>
      <div className="row">
        {arr.map(v => <div key={v} className="c">{v}<small>{bits(v)} bits</small></div>)}
      </div>
      <div className="sw">⇄ only neighbours with equal bit counts can swap</div>
      <div className="info">group values by set-bit count, then compare sorted orders</div>
    </div>
  )
}
