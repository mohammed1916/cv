export default function OverviewVisual() {
  const cities = [['Lyon', 420], ['Bergen', 180], ['Porto', 300]]
  const avg = cities.reduce((s, [, p]) => s + p, 0) / cities.length
  return (
    <div className="ov2987" role="img" aria-label="Cities whose average price sits above the overall average are kept">
      <style>{`
        .ov2987 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2987 .row { display: flex; gap: 12px; align-items: flex-end; height: 110px; position: relative; }
        .ov2987 .b { width: 56px; background: var(--surface2); border: 1px solid var(--border); border-radius: 6px 6px 0 0; display: flex; justify-content: center; align-items: flex-end; padding-bottom: 3px; }
        .ov2987 .hi { border-color: var(--primary); color: var(--primary); font-weight: 700; }
        .ov2987 .line { position: absolute; left: 0; right: 0; border-top: 2px dashed var(--text-dim); animation: ov2987-p 3.6s ease-in-out infinite; }
        .ov2987 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2987-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2987 * { animation: none !important } }
      `}</style>
      <div className="row">
        {cities.map(([n, p]) => <div key={n} style={{ height: p / 4 }} className={`b ${p > avg ? 'hi' : ''}`}>{n}</div>)}
        <div className="line" style={{ bottom: avg / 4 }} aria-hidden="true" />
      </div>
      <div className="info">dashed line = overall average price</div>
    </div>
  )
}
