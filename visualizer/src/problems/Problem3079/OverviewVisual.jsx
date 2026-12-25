export default function OverviewVisual() {
  const nums = [523, 213]
  const enc = n => { const s = String(n); const m = Math.max(...s.split('').map(Number)); return Number(String(m).repeat(s.length)) }
  const total = nums.reduce((a, n) => a + enc(n), 0)
  return (
    <div className="ov3079" role="img" aria-label="Every digit of a number is replaced by the largest digit in that number, and the encrypted values are summed">
      <style>{`
        .ov3079 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3079 .r { display: flex; gap: 10px; align-items: center; }
        .ov3079 .n { display: flex; gap: 3px; padding: 4px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3079 .d { display: inline-block; min-width: 10px; text-align: center; animation: ov3079-d 3.6s ease-in-out infinite; }
        .ov3079 .big { color: var(--primary); font-weight: 700; }
        .ov3079 .sum { color: var(--primary); font-weight: 700; }
        .ov3079 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3079-d { 0%, 100% { opacity: 0.6 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3079 * { animation: none !important } }
      `}</style>
      {nums.map(n => (
        <div key={n} className="r">
          <span className="n">{String(n).split('').map((d, i) => <span key={i} className="d">{d}</span>)}</span>
          <span>→</span>
          <span className="n big">{enc(n)}</span>
        </div>
      ))}
      <div className="sum">sum of encrypted values = {total}</div>
      <div className="info">every digit becomes the largest digit of its number</div>
    </div>
  )
}
