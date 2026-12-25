export default function OverviewVisual() {
  const batt = [2, 1, 3]
  return (
    <div className="ov2960" role="img" aria-label="Testing a device lowers the battery of every later device by one, so only devices with enough charge get tested">
      <style>{`
        .ov2960 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2960 .row { display: flex; gap: 8px; align-items: center; }
        .ov2960 .d { width: 46px; text-align: center; padding: 6px 0; border-radius: 8px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2960 .ok { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov2960 .dec { color: #dc2626; font-size: 11px; animation: ov2960-dec 3s ease-in-out infinite; }
        .ov2960 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2960-dec { 0%, 100% { opacity: 0.3 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2960 * { animation: none !important } }
      `}</style>
      <div className="row">
        {batt.map((b, i) => (
          <div key={i} className={`d ${b > 0 ? 'ok' : ''}`}>
            {b}
            {i < batt.length - 1 && <span className="dec" aria-hidden="true"> −1 ↓</span>}
          </div>
        ))}
      </div>
      <div className="info">count the devices that can be tested in order</div>
    </div>
  )
}
