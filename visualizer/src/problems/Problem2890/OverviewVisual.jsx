export default function OverviewVisual() {
  const products = ['pen', 'pad']
  const quarters = ['Q1', 'Q2', 'Q3']
  const tokens = products.flatMap(p => quarters.map(q => `${p}·${q}`))
  return (
    <div className="ov2890" role="img" aria-label="Wide quarter columns flatten into one row per product and quarter">
      <style>{`
        .ov2890 { display: flex; gap: 18px; align-items: center; justify-content: center; flex-wrap: wrap; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2890 .wide { display: grid; grid-template-columns: repeat(4, auto); gap: 4px; border: 1px solid var(--border); padding: 6px; border-radius: 6px; background: var(--surface2); }
        .ov2890 .wide b { color: var(--text-dim); font-weight: 600; padding: 2px 6px; }
        .ov2890 .long { display: flex; flex-direction: column; gap: 3px; }
        .ov2890 .pt { padding: 2px 8px; border-radius: 4px; border: 1px solid var(--primary); color: var(--primary); opacity: 0; animation: ov2890-in 4s ease-in-out infinite; }
        .ov2890 .pt:nth-child(1) { animation-delay: 0s; }
        .ov2890 .pt:nth-child(2) { animation-delay: 0.4s; }
        .ov2890 .pt:nth-child(3) { animation-delay: 0.8s; }
        .ov2890 .pt:nth-child(4) { animation-delay: 1.2s; }
        .ov2890 .pt:nth-child(5) { animation-delay: 1.6s; }
        .ov2890 .pt:nth-child(6) { animation-delay: 2s; }
        @keyframes ov2890-in { 0%, 10% { opacity: 0; transform: translateX(-8px) } 30%, 90% { opacity: 1; transform: translateX(0) } 100% { opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { .ov2890 * { animation: none !important } .ov2890 .pt { opacity: 1 } }
      `}</style>
      <div className="wide">
        <b>item</b>{quarters.map(q => <b key={q}>{q}</b>)}
        <span>pen</span><span>3</span><span>5</span><span>2</span>
        <span>pad</span><span>4</span><span>1</span><span>6</span>
      </div>
      <div className="long">
        {tokens.map(t => <div key={t} className="pt">{t}</div>)}
      </div>
    </div>
  )
}
