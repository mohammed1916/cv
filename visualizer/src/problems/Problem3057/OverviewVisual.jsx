export default function OverviewVisual() {
  const team = [['Ada', 6], ['Bo', 2], ['Cy', 4]]
  const avg = team.reduce((s, [, w]) => s + w, 0) / team.length
  return (
    <div className="ov3057" role="img" aria-label="Find the employees whose workload is above their team's average workload">
      <style>{`
        .ov3057 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov3057 .row { display: flex; gap: 18px; align-items: flex-end; height: 110px; position: relative; }
        .ov3057 .b { width: 46px; background: var(--surface2); border: 1px solid var(--border); border-radius: 6px 6px 0 0; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 3px; }
        .ov3057 .hi { background: var(--primary); border-color: var(--primary); color: #fff; animation: ov3057-p 3.4s ease-in-out infinite; }
        .ov3057 .line { position: absolute; left: 0; right: 0; border-top: 2px dashed var(--text-dim); animation: ov3057-l 3.4s ease-in-out infinite; }
        .ov3057 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3057-p { 0%, 100% { opacity: 0.8 } 50% { opacity: 1 } }
        @keyframes ov3057-l { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3057 * { animation: none !important } }
      `}</style>
      <div className="row">
        {team.map(([n, w]) => <div key={n} style={{ height: w * 14 }} className={`b ${w > avg ? 'hi' : ''}`}>{n}</div>)}
        <div className="line" style={{ bottom: avg * 14 }} aria-hidden="true" />
      </div>
      <div className="info">dashed line = team average; report those above it</div>
    </div>
  )
}
