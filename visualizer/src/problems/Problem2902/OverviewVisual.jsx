export default function OverviewVisual() {
  const chips = [1, 1, 2, 3]
  return (
    <div className="ov2902" role="img" aria-label="Choose how many of each value to take and count the selections whose sum lands between the bounds">
      <style>{`
        .ov2902 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2902 .row { display: flex; gap: 6px; }
        .ov2902 .chip { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; border: 2px solid var(--border); background: var(--surface2); font-weight: 700; }
        .ov2902 .take { border-color: var(--primary); color: var(--primary); animation: ov2902-take 3.6s ease-in-out infinite; }
        .ov2902 .band { position: relative; width: 240px; height: 14px; border-radius: 7px; background: var(--surface2); border: 1px solid var(--border); overflow: hidden; }
        .ov2902 .band::after { content: ''; position: absolute; top: 0; bottom: 0; left: 30%; width: 40%; background: color-mix(in srgb, var(--primary) 35%, transparent); }
        .ov2902 .lbl { display: flex; justify-content: space-between; width: 240px; font-size: 11px; color: var(--text-dim); }
        @keyframes ov2902-take { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-6px) } }
        @media (prefers-reduced-motion: reduce) { .ov2902 * { animation: none !important } }
      `}</style>
      <div className="row">
        {chips.map((c, i) => <div key={i} className={`chip ${i % 2 === 0 ? 'take' : ''}`}>{c}</div>)}
      </div>
      <div className="band" aria-hidden="true" />
      <div className="lbl"><span>lower</span><span>sum window</span><span>upper</span></div>
    </div>
  )
}
