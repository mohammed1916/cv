export default function OverviewVisual() {
  const rows = [['Ana', 40], ['Ben', 55], ['Cy', 30]]
  return (
    <div className="ov2884" role="img" aria-label="Each salary cell doubles while names stay put">
      <style>{`
        .ov2884 { display: flex; gap: 18px; align-items: center; justify-content: center; flex-wrap: wrap; padding: 12px 0; }
        .ov2884 table { border-collapse: collapse; font-size: 13px; color: var(--text); }
        .ov2884 th, .ov2884 td { border: 1px solid var(--border); padding: 5px 10px; text-align: left; }
        .ov2884 th { color: var(--text-dim); font-weight: 600; background: var(--surface2); }
        .ov2884 .sal { position: relative; min-width: 64px; }
        .ov2884 .old, .ov2884 .new { display: block; transition: none; }
        .ov2884 .old { animation: ov2884-old 4s ease-in-out infinite; }
        .ov2884 .new { position: absolute; left: 10px; top: 5px; opacity: 0; color: var(--primary); font-weight: 700; animation: ov2884-new 4s ease-in-out infinite; }
        .ov2884 .arrow { font-size: 22px; color: var(--primary); animation: ov2884-pulse 2s ease-in-out infinite; }
        @keyframes ov2884-old { 0%, 25% { opacity: 1 } 40%, 100% { opacity: 0.15 } }
        @keyframes ov2884-new { 0%, 30% { opacity: 0; transform: scale(0.6) } 45%, 90% { opacity: 1; transform: scale(1) } 100% { opacity: 0 } }
        @keyframes ov2884-pulse { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(5px) } }
        @media (prefers-reduced-motion: reduce) { .ov2884 * { animation: none !important } .ov2884 .new { opacity: 1 } .ov2884 .old { opacity: 0.4 } }
      `}</style>
      <table>
        <thead><tr><th>name</th><th>salary</th></tr></thead>
        <tbody>
          {rows.map(([name, salary]) => (
            <tr key={name}>
              <td>{name}</td>
              <td className="sal"><span className="old">{salary}</span><span className="new">{salary * 2}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="arrow" aria-hidden="true">×2</div>
      <div style={{ fontSize: 12, color: "var(--text-dim)" }}>names stay put</div>
    </div>
  )
}
