export default function OverviewVisual() {
  const hFences = [2, 5]
  const vFences = [3, 6]
  return (
    <div className="ov2975" role="img" aria-label="Remove some interior fences to open the largest square field possible">
      <style>{`
        .ov2975 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2975 .field { position: relative; width: 170px; height: 120px; border: 2px solid var(--border); background: var(--surface2); }
        .ov2975 .hf { position: absolute; left: 0; right: 0; height: 2px; background: var(--text-dim); }
        .ov2975 .vf { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--text-dim); }
        .ov2975 .open { position: absolute; border: 2px solid var(--primary); background: color-mix(in srgb, var(--primary) 22%, transparent); animation: ov2975-o 4s ease-in-out infinite; }
        .ov2975 .info { color: var(--text-dim); }
        @keyframes ov2975-o { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2975 * { animation: none !important } }
      `}</style>
      <div className="field">
        {hFences.map(y => <div key={y} className="hf" style={{ top: y * 20 }} />)}
        {vFences.map(x => <div key={x} className="vf" style={{ left: x * 20 }} />)}
        <div className="open" style={{ left: 40, top: 40, width: 80, height: 80 }} />
      </div>
      <div className="info">removing fences opens a square; find the largest one</div>
    </div>
  )
}
