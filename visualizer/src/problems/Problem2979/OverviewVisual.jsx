export default function OverviewVisual() {
  const a = 3
  const b = 5
  const reach = new Set()
  for (let i = 0; i * a <= 14; i++) for (let j = 0; i * a + j * b <= 14; j++) reach.add(i * a + j * b)
  const nums = Array.from({ length: 15 }, (_, i) => i)
  return (
    <div className="ov2979" role="img" aria-label="Numbers made from non-negative combinations of two primes are shaded; the largest unshaded number is the answer">
      <style>{`
        .ov2979 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2979 .row { display: flex; gap: 3px; }
        .ov2979 .c { width: 20px; height: 22px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2979 .ok { background: color-mix(in srgb, var(--primary) 35%, transparent); border-color: var(--primary); }
        .ov2979 .gap { border-color: #dc2626; color: #dc2626; font-weight: 700; animation: ov2979-g 3s ease-in-out infinite; }
        .ov2979 .info { color: var(--text-dim); }
        @keyframes ov2979-g { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2979 * { animation: none !important } }
      `}</style>
      <div className="row">
        {nums.map(n => <div key={n} className={`c ${reach.has(n) ? 'ok' : ''} ${!reach.has(n) && n > 0 ? 'gap' : ''}`}>{n}</div>)}
      </div>
      <div className="info">{a} and {b} make the shaded values; the last red gap is the answer</div>
    </div>
  )
}
