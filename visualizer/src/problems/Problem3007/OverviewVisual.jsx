export default function OverviewVisual() {
  const nums = [1, 2, 3, 4]
  const x = 2
  return (
    <div className="ov3007" role="img" aria-label="Each number's price is the count of its set bits at positions that are multiples of x; sum the prices up to a budget">
      <style>{`
        .ov3007 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov3007 .r { display: flex; gap: 10px; align-items: center; }
        .ov3007 .b { width: 20px; text-align: center; }
        .ov3007 .hit { color: var(--primary); font-weight: 700; animation: ov3007-h 3s ease-in-out infinite; }
        .ov3007 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3007-h { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3007 * { animation: none !important } }
      `}</style>
      {nums.map(n => {
        const bits = n.toString(2).split('').reverse()
        return (
          <div key={n} className="r">
            <span style={{ width: 24 }}>{n}</span>
            {bits.map((b, p) => <span key={p} className={`b ${b === '1' && (p + 1) % x === 0 ? 'hit' : ''}`}>{b}</span>)}
          </div>
        )
      })}
      <div className="info">highlighted bits are at positions x, 2x, 3x…, counted from 1 on the right</div>
    </div>
  )
}
