export default function OverviewVisual() {
  const items = [['e', 0], ['a', 1], ['b', 1], ['c', 0], ['d', 1]]
  return (
    <div className="ov2900" role="img" aria-label="Pick words so that each chosen word's group differs from the previous chosen group">
      <style>{`
        .ov2900 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2900 .row { display: flex; gap: 6px; }
        .ov2900 .w { width: 44px; text-align: center; padding: 6px 2px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); }
        .ov2900 .w i { display: block; font-style: normal; font-size: 10px; color: var(--text-dim); }
        .ov2900 .pick { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2900-take 4s ease-in-out infinite; }
        .ov2900 .skip { opacity: 0.45; }
        @keyframes ov2900-take { 0%, 40% { box-shadow: 0 0 0 0 transparent } 60%, 100% { box-shadow: 0 0 0 3px var(--primary) } }
        @media (prefers-reduced-motion: reduce) { .ov2900 * { animation: none !important } }
      `}</style>
      <div className="row">
        {items.map(([w, g], i) => <div key={w} className={`w ${[0, 1, 3].includes(i) ? 'pick' : 'skip'}`}>{w}<i>group {g}</i></div>)}
      </div>
      <div className="row" style={{ fontSize: 11, color: 'var(--text-dim)' }}>neighbours in the answer must come from different groups</div>
    </div>
  )
}
