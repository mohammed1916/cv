export default function OverviewVisual() {
  const s = 'abcbaxd'
  const left = [0, 2]
  const right = [4, 6]
  return (
    <div className="ov2983" role="img" aria-label="For a query, two substrings can be rearranged into a palindrome when the letters left over have at most one odd count">
      <style>{`
        .ov2983 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-family: monospace; }
        .ov2983 .row { display: flex; gap: 4px; position: relative; }
        .ov2983 .c { width: 22px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2983 .L { border-color: #0ea5e9; }
        .ov2983 .R { border-color: #f59e0b; }
        .ov2983 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        .ov2983 .ok { color: #16a34a; font-weight: 700; animation: ov2983-ok 3s ease-in-out infinite; font-size: 12px; }
        @keyframes ov2983-ok { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2983 * { animation: none !important } }
      `}</style>
      <div className="row">
        {s.split('').map((c, i) => <div key={i} className={`c ${i >= left[0] && i <= left[1] ? 'L' : ''} ${i >= right[0] && i <= right[1] ? 'R' : ''}`}>{c}</div>)}
      </div>
      <div className="ok">blue and amber ranges: rearrange, then compare odd-count letters</div>
      <div className="info">each query gives two ranges; check the leftover odd letters</div>
    </div>
  )
}
