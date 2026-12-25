export default function OverviewVisual() {
  const nums = [1, 9, 4, 6, 3, 7]
  return (
    <div className="ov3040" role="img" aria-label="Remove pairs from the two ends whose sums match the first pair's score, maximising how many pairs can go">
      <style>{`
        .ov3040 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3040 .row { display: flex; gap: 6px; }
        .ov3040 .c { width: 30px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3040 .end { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3040-e 3.2s ease-in-out infinite; }
        .ov3040 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3040-e { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(-3px) } }
        @media (prefers-reduced-motion: reduce) { .ov3040 * { animation: none !important } }
      `}</style>
      <div className="row">
        {nums.map((v, i) => <div key={i} className={`c ${i === 0 || i === nums.length - 1 ? 'end' : ''}`}>{v}</div>)}
      </div>
      <div className="info">the first pair sums to 8 (1 + 7); keep taking end pairs with that sum</div>
    </div>
  )
}
