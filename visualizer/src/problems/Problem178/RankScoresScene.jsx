// Unique scene for Problem 178: the Scores table with a rank column that fills in,
// the distinct-value ladder, and the rank counter. Reads only the frame it is given.
export default function RankScoresScene({ run, step }) {
  const rankedCount = step.rows.filter(row => row.rank !== null).length
  return <div className="rs-scene">
    <section aria-label="Scores table">
      <h4>Scores table (id, score, rank)</h4>
      <table className="rs-table">
        <thead><tr><th>id</th><th>score</th><th>rank</th></tr></thead>
        <tbody>
          {step.rows.map(row => <tr key={row.id} className={step.current === row.score ? 'rs-row--current' : ''}>
            <td>{row.id}</td><td>{row.score}</td><td className={row.rank === null ? 'rs-empty' : 'rs-rank'}>{row.rank === null ? '-' : row.rank}</td>
          </tr>)}
        </tbody>
      </table>
      <p className="rs-note">{rankedCount} of {run.input.length} rows have a rank.</p>
    </section>
    <section aria-label="Distinct scores">
      <h4>Distinct scores{step.phase === 'sort' || step.phase === 'rank' || step.phase === 'emit' || step.phase === 'done' ? ', highest first' : ' so far'}</h4>
      <div className="rs-ladder">
        {step.distinct.length === 0 ? <span className="rs-empty">none yet</span>
          : step.distinct.map(value => {
            const rank = step.rows.find(row => row.score === value)?.rank
            return <span key={value} className={`rs-step${step.current === value ? ' rs-step--current' : ''}`}>
              {value}{rank != null ? <b> rank {rank}</b> : null}
            </span>
          })}
      </div>
    </section>
    <section aria-label="Output so far">
      <h4>Output (score, rank)</h4>
      <div className="rs-output">
        {step.output.length === 0 ? <span className="rs-empty">nothing emitted yet</span>
          : step.output.map((entry, index) => <span key={index} className={`rs-out${index === step.output.length - 1 && step.phase === 'emit' ? ' rs-out--new' : ''}`}>{entry.score} → {entry.rank}</span>)}
      </div>
    </section>
    <style>{`
      .rs-scene{display:flex;flex-direction:column;gap:12px}
      .rs-scene h4{margin:0 0 6px;font-size:12px}
      .rs-table{border-collapse:collapse;font-size:12px;min-width:200px}
      .rs-table th,.rs-table td{border:1px solid var(--border);padding:4px 10px;text-align:left}
      .rs-row--current td{background:#dbeafe;color:#0f172a;}
      .rs-rank{font-weight:700;color:#15803d}
      .rs-note{font-size:12px;margin:6px 0 0}
      .rs-ladder,.rs-output{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .rs-step{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .rs-step b{color:#15803d;font-weight:700}
      .rs-step--current{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .rs-out{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-size:12px}
      .rs-out--new{border:2px solid #22c55e}
      .rs-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
