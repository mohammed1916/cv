export default function OverviewVisual() {
  const bins = [['0–10', 3], ['10–20', 1], ['20–30', 2]]
  return (
    <div className="ov2893" role="img" aria-label="Orders drop into their time interval bins and each bin is counted">
      <style>{`
        .ov2893 { display: flex; gap: 14px; align-items: flex-end; justify-content: center; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2893 .bin { width: 70px; display: flex; flex-direction: column; align-items: center; gap: 4px; }
        .ov2893 .box { width: 100%; min-height: 60px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); display: flex; flex-wrap: wrap; gap: 3px; padding: 4px; align-content: flex-start; }
        .ov2893 .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--primary); opacity: 0; animation: ov2893-in 4s ease-in-out infinite; }
        .ov2893 .dot:nth-child(2) { animation-delay: 0.5s; }
        .ov2893 .dot:nth-child(3) { animation-delay: 1s; }
        .ov2893 .dot:nth-child(4) { animation-delay: 1.5s; }
        @keyframes ov2893-in { 0%, 10% { opacity: 0; transform: translateY(-14px) } 30%, 100% { opacity: 1; transform: translateY(0) } }
        @media (prefers-reduced-motion: reduce) { .ov2893 * { animation: none !important } .ov2893 .dot { opacity: 1 } }
      `}</style>
      {bins.map(([label, n]) => (
        <div key={label} className="bin">
          <div className="box">{Array.from({ length: n }, (_, i) => <span key={i} className="dot" />)}</div>
          <span>{label}</span>
          <strong>{n}</strong>
        </div>
      ))}
    </div>
  )
}
