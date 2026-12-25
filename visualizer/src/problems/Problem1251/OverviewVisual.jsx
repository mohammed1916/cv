export default function OverviewVisual() {
  const periods = [['1/1–1/5', 10], ['1/6–1/9', 20]]
  return (
    <figure className="ov1251" aria-label="Average selling price per product, weighting each sale by units within its price period">
      <style>{`
        .ov1251 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1251 .p { display: grid; grid-template-columns: 90px 1fr; gap: 8px; align-items: center; font-size: 12px; }
        .ov1251 .band { padding: 6px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1251 .units { height: 6px; background: var(--primary); border-radius: 3px; animation: ov1251-grow 3.6s ease-in-out infinite; }
        .ov1251 .p:nth-child(2) .units { animation-delay: .8s; }
        @keyframes ov1251-grow { 0%, 100% { transform: scaleX(.6) } 50% { transform: scaleX(1) } }
        .ov1251 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1251 .units { animation: none } }
      `}</style>
      {periods.map(([range, price]) => (
        <div className="p" key={range}><span className="band">{range} @ {price}</span><div className="units" /></div>
      ))}
      <div className="note">each period's price is paired with the units sold in it; the average is total revenue over total units</div>
    </figure>
  )
}
