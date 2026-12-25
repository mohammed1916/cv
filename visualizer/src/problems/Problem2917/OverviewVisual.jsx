export default function OverviewVisual() {
  const nums = ['1011', '0110', '1111']
  const k = 2
  return (
    <div className="ov2917" role="img" aria-label="For each bit column, the result bit is set when at least k numbers have that bit set">
      <style>{`
        .ov2917 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov2917 .r { display: flex; gap: 6px; }
        .ov2917 .b { width: 22px; text-align: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2917 .col { animation: ov2917-col 3.6s ease-in-out infinite; }
        .ov2917 .res .b { font-weight: 700; color: var(--primary); animation: ov2917-res 3.6s ease-in-out infinite; }
        .ov2917 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2917-col { 0%, 100% { opacity: 0.7 } 50% { opacity: 1 } }
        @keyframes ov2917-res { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2917 * { animation: none !important } }
      `}</style>
      {nums.map((s, i) => <div key={i} className="r">{s.split('').map((c, j) => <span key={j} className="b col">{c}</span>)}</div>)}
      <div className="r res">
        {[0, 1, 2, 3].map(j => {
          const count = nums.filter(s => s[j] === '1').length
          return <span key={j} className="b">{count >= k ? 1 : 0}</span>
        })}
      </div>
      <div className="info">a bit is set when at least k numbers have it</div>
    </div>
  )
}
