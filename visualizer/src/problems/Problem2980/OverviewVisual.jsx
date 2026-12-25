export default function OverviewVisual() {
  const nums = [4, 3, 8]
  return (
    <div className="ov2980" role="img" aria-label="Trailing zero means the OR of some pick has its lowest bit clear, which happens when two picks are even">
      <style>{`
        .ov2980 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; font-family: monospace; }
        .ov2980 .row { display: flex; gap: 10px; }
        .ov2980 .n { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov2980 .even { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov2980-p 3s ease-in-out infinite; }
        .ov2980 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov2980-p { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2980 * { animation: none !important } }
      `}</style>
      <div className="row">
        {nums.map(v => <div key={v} className={`n ${v % 2 === 0 ? 'even' : ''}`}>{v.toString(2)}</div>)}
      </div>
      <div className="info">pick two or more numbers whose OR ends in a 0 bit</div>
    </div>
  )
}
