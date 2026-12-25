export default function OverviewVisual() {
  const bits = '0110'
  return (
    <div className="ov2914" role="img" aria-label="Flip bits in pairs so that every block of two matches, counting each flip">
      <style>{`
        .ov2914 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2914 .row { display: flex; gap: 6px; }
        .ov2914 .pair { display: flex; gap: 2px; padding: 4px; border: 1px dashed var(--border); border-radius: 6px; }
        .ov2914 .b { width: 26px; height: 30px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; font-weight: 700; }
        .ov2914 .flip { color: #dc2626; animation: ov2914-flip 3s ease-in-out infinite; }
        .ov2914 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2914-flip { 0%, 30% { transform: rotate(0) } 50%, 100% { transform: rotate(180deg) } }
        @media (prefers-reduced-motion: reduce) { .ov2914 * { animation: none !important } }
      `}</style>
      <div className="row">
        {[0, 2].map(p => (
          <div key={p} className="pair">
            <div className={`b ${p === 0 ? 'flip' : ''}`}>{bits[p]}</div>
            <div className="b">{bits[p + 1]}</div>
          </div>
        ))}
      </div>
      <div className="info">count the flips that make every pair valid</div>
    </div>
  )
}
