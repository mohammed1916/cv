export default function OverviewVisual() {
  const vals = [1, 4, 2, 6, 3]
  return (
    <div className="ov2919" role="img" aria-label="Each window of three needs a large enough maximum, so small values are raised by increment operations">
      <style>{`
        .ov2919 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2919 .row { display: flex; gap: 10px; align-items: flex-end; height: 100px; }
        .ov2919 .bar { width: 34px; display: flex; justify-content: center; align-items: flex-end; padding-bottom: 3px; border-radius: 5px 5px 0 0; background: var(--surface2); border: 1px solid var(--border); }
        .ov2919 .raise { border-color: var(--primary); animation: ov2919-up 4s ease-in-out infinite; }
        .ov2919 .win { position: absolute; bottom: 0; height: 110px; border: 2px dashed var(--text-dim); border-radius: 8px; animation: ov2919-win 5s ease-in-out infinite; }
        .ov2919 .wrap { position: relative; }
        .ov2919 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2919-up { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
        @keyframes ov2919-win { 0% { left: -6px; width: 124px } 50%, 100% { left: 112px; width: 124px } }
        @media (prefers-reduced-motion: reduce) { .ov2919 * { animation: none !important } }
      `}</style>
      <div className="wrap">
        <div className="row">
          {vals.map((v, i) => <div key={i} style={{ height: v * 14 }} className={`bar ${v < 3 ? 'raise' : ''}`}>{v}</div>)}
        </div>
        <div className="win" aria-hidden="true" />
      </div>
      <div className="info">every three in a row needs a big enough top value</div>
    </div>
  )
}
