export default function OverviewVisual() {
  const s = 'abbcd'
  return (
    <div className="ov2957" role="img" aria-label="Neighbouring letters that are equal or next to each other in the alphabet must be changed">
      <style>{`
        .ov2957 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 15px; font-family: monospace; }
        .ov2957 .row { display: flex; gap: 6px; }
        .ov2957 .c { width: 26px; text-align: center; padding: 5px 0; border-radius: 5px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2957 .bad { color: #dc2626; border-color: #dc2626; font-weight: 700; animation: ov2957-shake 2.4s ease-in-out infinite; }
        .ov2957 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2957-shake { 0%, 100% { transform: translateX(0) } 25% { transform: translateX(-2px) } 75% { transform: translateX(2px) } }
        @media (prefers-reduced-motion: reduce) { .ov2957 * { animation: none !important } }
      `}</style>
      <div className="row">
        {s.split('').map((c, i) => {
          const clash = i > 0 && Math.abs(c.charCodeAt(0) - s.charCodeAt(i - 1)) <= 1
          return <div key={i} className={`c ${clash ? 'bad' : ''}`}>{c}</div>
        })}
      </div>
      <div className="info">red = neighbours too close; change the fewest letters</div>
    </div>
  )
}
