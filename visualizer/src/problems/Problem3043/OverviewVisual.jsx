export default function OverviewVisual() {
  const a = '1234'
  const b = '12399'
  let n = 0
  while (n < a.length && n < b.length && a[n] === b[n]) n++
  return (
    <div className="ov3043" role="img" aria-label="Compare the digits of two numbers from the left; the matching run is the common prefix">
      <style>{`
        .ov3043 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 15px; font-family: monospace; }
        .ov3043 .row { display: flex; gap: 4px; }
        .ov3043 .c { width: 22px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3043 .same { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3043-s 3.2s ease-in-out infinite; }
        .ov3043 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3043-s { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3043 * { animation: none !important } }
      `}</style>
      {[a, b].map((s, r) => (
        <div key={r} className="row">
          {s.split('').map((c, i) => <span key={i} className={`c ${i < n ? 'same' : ''}`}>{c}</span>)}
        </div>
      ))}
      <div className="info">matching leading digits = common prefix length {n}</div>
    </div>
  )
}
