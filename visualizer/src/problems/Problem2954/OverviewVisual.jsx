export default function OverviewVisual() {
  const line = ['S', '·', '·', '·', 'S']
  return (
    <div className="ov2954" role="img" aria-label="Infection spreads from sick people at both ends of a line; each order of infection is one sequence">
      <style>{`
        .ov2954 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2954 .row { display: flex; gap: 8px; }
        .ov2954 .p { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; border: 2px solid var(--border); background: var(--surface2); font-weight: 700; }
        .ov2954 .sick { border-color: #dc2626; color: #dc2626; }
        .ov2954 .new { border-color: #dc2626; color: #dc2626; animation: ov2954-inf 4.5s ease-in-out infinite; }
        .ov2954 .n2 { animation-delay: 1.5s; }
        .ov2954 .n3 { animation-delay: 3s; }
        .ov2954 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2954-inf { 0%, 20% { opacity: 0.3 } 40%, 100% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2954 * { animation: none !important } }
      `}</style>
      <div className="row">
        {line.map((c, i) => <div key={i} className={`p ${c === 'S' ? 'sick' : ''} ${i === 1 ? 'new' : ''} ${i === 2 ? 'new n2' : ''} ${i === 3 ? 'new n3' : ''}`}>{c === '·' ? '' : c}</div>)}
      </div>
      <div className="info">the healthy middle people catch the infection one at a time; count the orders</div>
    </div>
  )
}
