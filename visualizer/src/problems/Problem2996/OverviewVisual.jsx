export default function OverviewVisual() {
  const nums = [1, 2, 3, 5, 6]
  const prefixLen = 3
  return (
    <div className="ov2996" role="img" aria-label="Find the longest run of consecutive numbers at the front, then the smallest positive integer missing above their sum">
      <style>{`
        .ov2996 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov2996 .row { display: flex; gap: 6px; }
        .ov2996 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2996 .seq { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2996-p 3.2s ease-in-out infinite; }
        .ov2996 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2996-p { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2996 * { animation: none !important } }
      `}</style>
      <div className="row">{nums.map((v, i) => <div key={i} className={`c ${i < prefixLen ? 'seq' : ''}`}>{v}</div>)}</div>
      <div className="info">sum of the highlighted run is {nums.slice(0, prefixLen).reduce((a, b) => a + b, 0)}; find the first missing value from there</div>
    </div>
  )
}
