export default function OverviewVisual() {
  const arr = [1, 2, 1, 3]
  return (
    <div className="ov3046" role="img" aria-label="Split the array into two parts that each contain distinct values, if possible">
      <style>{`
        .ov3046 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3046 .row { display: flex; gap: 14px; align-items: center; }
        .ov3046 .part { display: flex; gap: 4px; padding: 6px; border-radius: 8px; border: 2px dashed var(--border); }
        .ov3046 .a { border-color: var(--primary); animation: ov3046-a 3.6s ease-in-out infinite; }
        .ov3046 .c { width: 26px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); }
        .ov3046 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3046-a { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3046 * { animation: none !important } }
      `}</style>
      <div className="row">
        <div className={`part a`}>{arr.slice(0, 2).map((v, i) => <span key={i} className="c">{v}</span>)}</div>
        <div className="part">{arr.slice(2).map((v, i) => <span key={i} className="c">{v}</span>)}</div>
      </div>
      <div className="info">each part must have no repeated value; test the split points</div>
    </div>
  )
}
