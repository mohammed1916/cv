// Unique scene for Poor Pigs: outcome states per pig, the growing label count states^pigs against
// the bucket count, and (at the end) one example bucket written as one outcome per pig.
// Reads only the frame it is given.
export default function PoorPigsScene({ run, step }) {
  const { states, pigs, capacity, buckets, rounds } = step
  const coverage = Math.min(100, Math.round((capacity / buckets) * 100))
  const covered = capacity >= buckets
  const shownPigs = Math.min(pigs, 8)
  const hasExample = step.exampleDigits !== undefined
  return <div className="pp-scene">
    <div className="pp-tiles">
      <div className="pp-tile pp-tile--blue"><span>Test rounds</span><strong>{rounds}</strong><small>floor(test / die)</small></div>
      <div className="pp-tile pp-tile--blue"><span>Outcomes per pig</span><strong>{states}</strong><small>rounds + 1 (survive or die in a round)</small></div>
      <div className="pp-tile pp-tile--amber"><span>Pigs so far</span><strong>{pigs}</strong><small>{pigs === 0 ? 'no pigs yet' : `${states}^${pigs} labels`}</small></div>
    </div>
    <section aria-label="Label count against buckets">
      <h4>Labels {states}^{pigs} = {capacity} against {buckets} buckets</h4>
      <div className="pp-meter" role="img" aria-label={`${capacity} labels for ${buckets} buckets`}>
        <div className={`pp-meter-fill ${covered ? 'pp-meter-fill--done' : ''}`} style={{ width: `${coverage}%` }} />
      </div>
      <p className="pp-note">{covered ? 'Enough labels: every bucket can have its own.' : 'Not enough labels yet.'}</p>
    </section>
    {hasExample && <section aria-label="Example bucket encoding">
      <h4>Example: bucket {step.exampleBucket} as one outcome per pig</h4>
      <table className="pp-table">
        <thead><tr><th>Pig</th><th>Outcome digit</th><th>Meaning</th></tr></thead>
        <tbody>
          {step.exampleDigits.map((digit, index) => <tr key={index}>
            <td>{index + 1}</td>
            <td><strong>{digit}</strong></td>
            <td>{digit === 0 ? 'survives every round' : `dies in test round ${digit}`}</td>
          </tr>)}
        </tbody>
      </table>
    </section>}
    {!hasExample && pigs > 0 && <section aria-label="Pigs">
      <h4>Pigs in use</h4>
      <div className="pp-pigs">
        {Array.from({ length: shownPigs }).map((_, index) => <span key={index} className="pp-pig">pig {index + 1}</span>)}
        {pigs > shownPigs && <span className="pp-more">+{pigs - shownPigs} more</span>}
      </div>
    </section>}
    <style>{`
      .pp-scene{display:flex;flex-direction:column;gap:12px}
      .pp-scene h4{margin:0 0 6px;font-size:12px}
      .pp-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
      .pp-tile{padding:10px;border-radius:8px;border:2px solid;display:flex;flex-direction:column;gap:2px}
      .pp-tile span{font-size:11px;font-weight:700}
      .pp-tile strong{font-size:24px}
      .pp-tile small{font-size:10px}
      .pp-tile--blue{background:#dbeafe;border-color:#3b82f6;color:#1e40af}
      .pp-tile--amber{background:#fef3c7;border-color:#fcd34d;color:#92400e}
      .pp-meter{height:18px;border-radius:6px;background:#f3f4f6;border:1px solid #d1d5db;overflow:hidden;color:#0f172a;}
      .pp-meter-fill{height:100%;background:#60a5fa;transition:width .2s}
      .pp-meter-fill--done{background:#22c55e}
      .pp-note{font-size:11px;color:var(--text-muted);margin:6px 0 0}
      .pp-table{width:100%;border-collapse:collapse;font-size:12px}
      .pp-table th,.pp-table td{border:1px solid var(--border);padding:4px 8px;text-align:left}
      .pp-pigs{display:flex;gap:6px;flex-wrap:wrap}
      .pp-pig{padding:4px 8px;border:1px solid #92400e;border-radius:4px;background:#fef3c7;font-size:12px;color:#0f172a;}
      .pp-more{font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
