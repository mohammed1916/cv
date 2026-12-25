export default function OverviewVisual() {
  const sorted = [1, 2, 4, 4, 9]
  const k = 5
  return (
    <div className="ov2968" role="img" aria-label="Spend a budget of increments to pull values together, maximising how many end up equal">
      <style>{`
        .ov2968 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2968 .row { display: flex; gap: 6px; align-items: flex-end; height: 90px; }
        .ov2968 .b { width: 24px; text-align: center; border-radius: 4px 4px 0 0; background: var(--surface2); border: 1px solid var(--border); }
        .ov2968 .add { background: color-mix(in srgb, var(--primary) 35%, transparent); border-color: var(--primary); animation: ov2968-grow 3.6s ease-in-out infinite; }
        .ov2968 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2968-grow { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-5px) } }
        @media (prefers-reduced-motion: reduce) { .ov2968 * { animation: none !important } }
      `}</style>
      <div className="row">
        {sorted.map((v, i) => <div key={i} style={{ height: v * 8 + 10 }} className={`b ${i >= 1 && i <= 3 ? 'add' : ''}`}>{v}</div>)}
      </div>
      <div className="info">at most {k} increments; pick a window that gets the most equal values</div>
    </div>
  )
}
