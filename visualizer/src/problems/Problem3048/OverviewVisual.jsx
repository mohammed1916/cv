export default function OverviewVisual() {
  const secs = Array.from({ length: 6 }, (_, i) => i + 1)
  const marked = { 2: 'idx 1', 4: 'idx 3', 6: 'idx 2' }
  return (
    <div className="ov3048" role="img" aria-label="Each second can mark one index that is due; find the earliest second when every index is marked">
      <style>{`
        .ov3048 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3048 .row { display: flex; gap: 6px; }
        .ov3048 .s { width: 46px; height: 46px; display: grid; place-items: center; border-radius: 8px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; }
        .ov3048 .mk { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3048-p 3.2s ease-in-out infinite; }
        .ov3048 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3048-p { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        @media (prefers-reduced-motion: reduce) { .ov3048 * { animation: none !important } }
      `}</style>
      <div className="row">
        {secs.map(s => <div key={s} className={`s ${marked[s] ? 'mk' : ''}`}>{s}{marked[s] ? <small>{marked[s]}</small> : null}</div>)}
      </div>
      <div className="info">a second can only be used on a due index; find the earliest finish</div>
    </div>
  )
}
