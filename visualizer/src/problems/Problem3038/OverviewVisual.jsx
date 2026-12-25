export default function OverviewVisual() {
  const nums = [3, 2, 1, 4, 5]
  const target = nums[0] + nums[1]
  return (
    <div className="ov3038" role="img" aria-label="Repeatedly remove the first two values while their sum matches the first score; count the operations">
      <style>{`
        .ov3038 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3038 .row { display: flex; gap: 6px; }
        .ov3038 .c { width: 32px; text-align: center; padding: 6px 0; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3038 .pair { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3038-p 3.2s ease-in-out infinite; }
        .ov3038 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3038-p { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov3038 * { animation: none !important } }
      `}</style>
      <div className="row">{nums.map((v, i) => <div key={i} className={`c ${i < 2 ? 'pair' : ''}`}>{v}</div>)}</div>
      <div className="info">first pair sums to {target}; keep removing pairs that sum to {target}</div>
    </div>
  )
}
