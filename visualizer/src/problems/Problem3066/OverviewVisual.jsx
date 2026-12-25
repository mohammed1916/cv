export default function OverviewVisual() {
  const start = [2, 7, 4, 9]
  const k = 10
  return (
    <div className="ov3066" role="img" aria-label="Repeatedly combine the two smallest values into one new value until every value reaches the threshold">
      <style>{`
        .ov3066 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3066 .row { display: flex; gap: 8px; align-items: center; }
        .ov3066 .c { width: 36px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3066 .pair { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3066-p 3.2s ease-in-out infinite; }
        .ov3066 .arr { color: var(--text-dim); }
        .ov3066 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3066-p { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov3066 * { animation: none !important } }
      `}</style>
      <div className="row">{start.map((v, i) => <div key={i} className={`c ${i < 2 ? 'pair' : ''}`}>{v}</div>)}</div>
      <div className="arr" aria-hidden="true">two smallest → 2·min + max → new value</div>
      <div className="info">keep combining until every value is at least {k}; count the rounds</div>
    </div>
  )
}
