export default function OverviewVisual() {
  const coins = [1, 2, 5]
  const added = [4]
  return (
    <div className="ov2952" role="img" aria-label="Add the fewest coins so every value up to the target can be formed from the coins">
      <style>{`
        .ov2952 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 11px; }
        .ov2952 .line { display: flex; gap: 3px; }
        .ov2952 .n { width: 20px; height: 22px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2952 .ok { background: color-mix(in srgb, var(--primary) 30%, transparent); border-color: var(--primary); }
        .ov2952 .add { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2952-pop 3s ease-in-out infinite; }
        .ov2952 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2952-pop { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        @media (prefers-reduced-motion: reduce) { .ov2952 * { animation: none !important } }
      `}</style>
      <div className="line">
        {Array.from({ length: 8 }, (_, i) => i + 1).map(v => {
          const isCoin = coins.includes(v)
          const isAdd = added.includes(v)
          return <div key={v} className={`n ${isCoin || isAdd ? 'ok' : ''} ${isAdd ? 'add' : ''}`}>{v}</div>
        })}
      </div>
      <div className="info">highlighted values can be formed; add the missing coin that closes the gap</div>
    </div>
  )
}
