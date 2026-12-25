export default function OverviewVisual() {
  const input = [2, 5, 2, 2, 7]
  const freq = {}
  input.forEach(v => { freq[v] = (freq[v] || 0) + 1 })
  const out = input.map(v => freq[v])
  return (
    <div className="ov3063" role="img" aria-label="Replace each value in a list by how often that value appears in the list">
      <style>{`
        .ov3063 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3063 .row { display: flex; gap: 6px; align-items: center; }
        .ov3063 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3063 .out { color: var(--primary); font-weight: 700; animation: ov3063-o 3.4s ease-in-out infinite; }
        .ov3063 .arr { color: var(--text-dim); }
        .ov3063 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3063-o { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3063 * { animation: none !important } }
      `}</style>
      <div className="row">{input.map((v, i) => <div key={i} className="c">{v}</div>)}</div>
      <div className="arr" aria-hidden="true">↓ count each</div>
      <div className="row">{out.map((v, i) => <div key={i} className="c out">{v}</div>)}</div>
      <div className="info">each value becomes its frequency in the original list</div>
    </div>
  )
}
