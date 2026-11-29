// Unique scene for Problem 544: the current round's teams, the pair being matched from both ends,
// and the matches written so far. It reads only the frame it is given.
export default function OutputContestMatchesScene({ run, step }) {
  const n = run.input
  const totalRounds = Math.log2(n)
  const isDone = step.phase === 'done'
  const roundTeams = step.teams
  const stateOf = index => {
    if (step.matchIndex !== null && (index === step.matchIndex || index === roundTeams.length - 1 - step.matchIndex)) return 'pair'
    return 'plain'
  }

  return <div className="ocm-scene">
    <section aria-label="Progress">
      <h4>Round {step.round} of {totalRounds}</h4>
      <p className="ocm-text">{step.message}</p>
    </section>
    {!isDone && <section aria-label="Current round teams">
      <h4>Teams in this round ({roundTeams.length})</h4>
      <div className="ocm-row">
        {roundTeams.map((team, index) => <span key={`${index}-${team}`} className={`ocm-team ocm-team--${stateOf(index)}`}>
          <small>{index}</small>{team}
        </span>)}
      </div>
      {step.matchIndex !== null && <p className="ocm-text">Pair: {step.left} with {step.right} (positions {step.matchIndex} and {roundTeams.length - 1 - step.matchIndex}).</p>}
    </section>}
    <section aria-label="Matches written">
      <h4>Matches written this round ({step.newTeams ? step.newTeams.length : 0})</h4>
      <div className="ocm-row">
        {step.newTeams && step.newTeams.length > 0 ? step.newTeams.map((match, index) => <span key={match} className={`ocm-match${index === step.matchIndex ? ' ocm-match--new' : ''}`}>{match}</span>)
          : <span className="ocm-empty">none yet</span>}
      </div>
    </section>
    {isDone && <section aria-label="Bracket">
      <h4>Final bracket</h4>
      <p className="ocm-result">{run.result}</p>
    </section>}
    <style>{`
      .ocm-scene{display:flex;flex-direction:column;gap:12px}
      .ocm-scene h4{margin:0 0 6px;font-size:12px}
      .ocm-row{display:flex;flex-wrap:wrap;gap:6px;min-height:30px}
      .ocm-text{margin:6px 0 0;font-size:12px;color:var(--text)}
      .ocm-team{display:inline-flex;gap:4px;align-items:baseline;padding:5px 9px;border:2px solid var(--border);border-radius:5px;font-family:monospace;font-size:13px;font-weight:700;color:var(--text);background:var(--surface)}
      .ocm-team small{font-size:9px;color:var(--text-muted)}
      .ocm-team--pair{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .ocm-team--waiting{opacity:.75}
      .ocm-match{padding:5px 9px;border:1px solid #a78bfa;border-radius:5px;font-family:monospace;font-size:12px;color:var(--text);background:var(--surface)}
      .ocm-match--new{border:2px solid #8b5cf6;background:#ede9fe;color:#0f172a;}
      .ocm-empty{color:var(--text-muted);font-size:12px}
      .ocm-result{margin:0;font-family:monospace;font-size:13px;font-weight:700;color:#15803d;word-break:break-all}
    `}</style>
  </div>
}
