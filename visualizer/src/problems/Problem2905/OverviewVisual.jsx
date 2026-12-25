export default function OverviewVisual() {
  const vals = [1, 6, 3, 9, 2]
  return (
    <div className="ov2905" role="img" aria-label="A bracket spans two indices; any pair whose distance and value gap both pass is accepted">
      <style>{`
        .ov2905 { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2905 .row { display: flex; gap: 8px; }
        .ov2905 .c { width: 36px; text-align: center; padding: 6px 0; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov2905 .br { height: 20px; border: 2px solid var(--primary); border-bottom: none; border-radius: 8px 8px 0 0; margin: 0 18px; width: 150px; animation: ov2905-grow 4s ease-in-out infinite; transform-origin: left; }
        .ov2905 .ok { color: #16a34a; font-weight: 700; animation: ov2905-ok 4s ease-in-out infinite; }
        .ov2905 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2905-grow { 0%, 10% { transform: scaleX(0.2); opacity: 0.4 } 40%, 80% { transform: scaleX(1); opacity: 1 } 100% { transform: scaleX(0.2); opacity: 0.4 } }
        @keyframes ov2905-ok { 0%, 40% { opacity: 0 } 60%, 85% { opacity: 1 } 100% { opacity: 0 } }
        @media (prefers-reduced-motion: reduce) { .ov2905 * { animation: none !important } }
      `}</style>
      <div className="row">
        {vals.map((v, i) => <div key={i} className="c">{v}</div>)}
      </div>
      <div className="br" aria-hidden="true" />
      <div className="ok">pair accepted</div>
      <div className="info">any one valid pair is a correct answer</div>
    </div>
  )
}
