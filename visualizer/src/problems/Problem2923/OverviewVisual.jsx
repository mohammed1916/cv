export default function OverviewVisual() {
  const teams = ['T0', 'T1', 'T2']
  const win = [[0, 1, 0], [0, 0, 0], [1, 1, 0]]
  return (
    <div className="ov2923" role="img" aria-label="Find the team that wins against every other team in a win matrix">
      <style>{`
        .ov2923 { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2923 table { border-collapse: collapse; }
        .ov2923 td, .ov2923 th { width: 34px; height: 30px; text-align: center; border: 1px solid var(--border); }
        .ov2923 th { background: var(--surface2); color: var(--text-dim); font-weight: 600; }
        .ov2923 .champ td:first-child, .ov2923 .champ th { color: var(--primary); font-weight: 700; }
        .ov2923 .hot { color: var(--primary); animation: ov2923-glow 3s ease-in-out infinite; }
        .ov2923 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2923-glow { 0%, 100% { opacity: 0.5 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov2923 * { animation: none !important } }
      `}</style>
      <table>
        <thead><tr><th />{teams.map(t => <th key={t}>{t}</th>)}</tr></thead>
        <tbody>
          {win.map((row, r) => (
            <tr key={r} className={r === 2 ? 'champ' : ''}>
              <th>{teams[r]}</th>
              {row.map((v, c) => <td key={c} className={r === 2 && c !== 2 ? 'hot' : ''}>{r === c ? '·' : v}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="info">a 1 means the row team beat the column team; find the row that is all 1s</div>
    </div>
  )
}
