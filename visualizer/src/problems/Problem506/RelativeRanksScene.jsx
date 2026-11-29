// Unique scene for Problem 506: scores at their original positions, the leaderboard built so far
// and the answer row. It reads only the frame it is given, so seeking backward needs no history.
export default function RelativeRanksScene({ run, step }) {
  const leaderboard = step.order.slice(0, step.placed)
  return <div className="rr-scene">
    <section aria-label="Scores at original positions">
      <h4>Scores at original positions</h4>
      <div className="rr-row">
        {step.scores.map((score, index) => <div key={index}
          className={`rr-cell${index === step.idx ? ' rr-cell--active' : ''}`}>
          <span className="rr-idx">{index}</span>
          <span className="rr-val">{score}</span>
        </div>)}
      </div>
    </section>
    <section aria-label="Leaderboard">
      <h4>Leaderboard ({leaderboard.length} placed)</h4>
      <ol className="rr-board">
        {leaderboard.length === 0 ? <li className="rr-empty">no ranks placed yet</li>
          : leaderboard.map((position, index) => <li key={position}
            className={`rr-rank${index === step.rank - 1 ? ' rr-rank--current' : ''}${index < 3 ? ' rr-rank--medal' : ''}`}>
            <b>{index + 1}</b> score {step.scores[position]} at position {position}
          </li>)}
      </ol>
    </section>
    <section aria-label="Answer">
      <h4>answer[] {step.label !== null ? `· writing "${step.label}"` : ''}</h4>
      <div className="rr-row">
        {step.answer.map((text, index) => <div key={index}
          className={`rr-cell rr-cell--answer${index === step.idx && step.label !== null ? ' rr-cell--written' : ''}`}>
          <span className="rr-idx">{index}</span>
          <span className="rr-val">{text || '-'}</span>
        </div>)}
      </div>
    </section>
    <p className="rr-count">Ranks: {run.input.length} athletes</p>
    <style>{`
      .rr-scene{display:flex;flex-direction:column;gap:12px}
      .rr-scene h4{margin:0 0 6px;font-size:12px}
      .rr-row{display:flex;gap:6px;flex-wrap:wrap}
      .rr-cell{display:flex;flex-direction:column;align-items:center;min-width:56px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .rr-cell--active{border:2px solid #dc2626;background:#fee2e2;transform:scale(1.05);color:#0f172a;}
      .rr-cell--answer{border-color:#10b981;background:#dcfce7;color:#0f172a;}
      .rr-cell--written{border:2px solid #047857;background:#bbf7d0;color:#0f172a;}
      .rr-idx{font-size:10px;color:var(--text-muted)}
      .rr-val{font-family:monospace;font-weight:700;white-space:nowrap}
      .rr-board{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:4px;font-size:12px}
      .rr-rank{padding:4px 8px;border:1px solid var(--border);border-radius:4px;list-style-position:inside}
      .rr-rank--medal{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .rr-rank--current{border:2px solid #2563eb;font-weight:700}
      .rr-empty{color:var(--text-muted);list-style:none}
      .rr-count{margin:0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
