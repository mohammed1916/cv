export default function OverviewVisual() {
  const vals = [5, 2, 7, 4]
  return (
    <div className="ov2897" role="img" aria-label="Bit exchanges shuffle values, then the largest squares are picked">
      <style>{`
        .ov2897 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2897 .row { display: flex; gap: 8px; }
        .ov2897 .v { width: 44px; height: 36px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-weight: 600; animation: ov2897-swap 4s ease-in-out infinite; }
        .ov2897 .v:nth-child(2) { animation-delay: 0.6s; }
        .ov2897 .v:nth-child(4) { animation-delay: 1.2s; }
        .ov2897 .pick { border-color: var(--primary); color: var(--primary); }
        .ov2897 .cap { font-size: 11px; color: var(--text-dim); }
        @keyframes ov2897-swap { 0%, 30% { transform: translateY(0) } 45%, 70% { transform: translateY(-8px) } 85%, 100% { transform: translateY(0) } }
        @media (prefers-reduced-motion: reduce) { .ov2897 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => <div key={i} className={`v ${v >= 5 ? 'pick' : ''}`}>{v}</div>)}
      </div>
      <div className="cap">shuffle with exchanges, then square the best k values</div>
    </div>
  )
}
