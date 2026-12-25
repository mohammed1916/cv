export default function OverviewVisual() {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8]
  const m = 3
  return (
    <div className="ov2894" role="img" aria-label="Numbers divisible by m are marked red and the others green, then the two sums are compared">
      <style>{`
        .ov2894 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2894 .row { display: flex; gap: 5px; }
        .ov2894 .n { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-weight: 600; }
        .ov2894 .div { animation: ov2894-red 4s ease-in-out infinite; }
        .ov2894 .keep { animation: ov2894-green 4s ease-in-out infinite; }
        .ov2894 .sums { display: flex; gap: 16px; }
        .ov2894 .s { font-weight: 700; }
        @keyframes ov2894-red { 0%, 15% { color: var(--text); } 35%, 100% { color: #dc2626; border-color: #dc2626 } }
        @keyframes ov2894-green { 0%, 15% { color: var(--text); } 35%, 100% { color: #16a34a; border-color: #16a34a } }
        @media (prefers-reduced-motion: reduce) { .ov2894 * { animation: none !important } }
      `}</style>
      <div className="row">
        {nums.map(n => <div key={n} className={`n ${n % m === 0 ? 'div' : 'keep'}`}>{n}</div>)}
      </div>
      <div className="sums">
        <span>not divisible by {m}: <b className="s">{nums.filter(n => n % m !== 0).reduce((a, b) => a + b, 0)}</b></span>
        <span>divisible by {m}: <b className="s">{nums.filter(n => n % m === 0).reduce((a, b) => a + b, 0)}</b></span>
      </div>
    </div>
  )
}
