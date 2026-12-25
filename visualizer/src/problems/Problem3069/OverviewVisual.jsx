export default function OverviewVisual() {
  const input = [2, 1, 3, 5, 4]
  const A = [2]
  const B = [1]
  return (
    <div className="ov3069" role="img" aria-label="Each new value goes to the array whose last element is larger, following a fixed rule for the first two values">
      <style>{`
        .ov3069 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3069 .row { display: flex; gap: 6px; align-items: center; }
        .ov3069 .c { width: 30px; text-align: center; padding: 5px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3069 .box { display: flex; gap: 4px; padding: 6px; border-radius: 8px; border: 1px solid var(--border); min-width: 90px; min-height: 30px; }
        .ov3069 .ar { border-color: var(--primary); animation: ov3069-a 3.6s ease-in-out infinite; }
        .ov3069 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3069-a { 0%, 100% { opacity: 0.7 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3069 * { animation: none !important } }
      `}</style>
      <div className="row">
        <span className="box ar">{A.map(v => <span key={v} className="c">{v}</span>)}</span>
        <span className="box">{B.map(v => <span key={v} className="c">{v}</span>)}</span>
      </div>
      <div className="row">{input.slice(2).map((v, i) => <span key={i} className="c">{v}</span>)}</div>
      <div className="info">look at each array's last value to pick where the next value goes</div>
    </div>
  )
}
