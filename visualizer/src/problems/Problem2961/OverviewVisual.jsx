export default function OverviewVisual() {
  const idx = [0, 1, 2]
  return (
    <div className="ov2961" role="img" aria-label="Two modular powers are chained; report the indices where the result equals the target">
      <style>{`
        .ov2961 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov2961 .row { display: flex; gap: 8px; }
        .ov2961 .c { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2961 .ok { color: #16a34a; border-color: #16a34a; font-weight: 700; animation: ov2961-ok 3s ease-in-out infinite; }
        .ov2961 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2961-ok { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2961 * { animation: none !important } }
      `}</style>
      <div className="row">
        {idx.map(i => <div key={i} className={`c ${i === 1 ? 'ok' : ''}`}>i={i}</div>)}
      </div>
      <div className="info">((a^b) % 10) ^ c % m == target: check each index and collect matches</div>
    </div>
  )
}
