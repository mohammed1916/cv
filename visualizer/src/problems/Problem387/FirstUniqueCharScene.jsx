// Letter tiles with the scanned index marked, and the count shown under each tile.
const CSS = `
  .uniq-scene { display: flex; flex-direction: column; gap: 12px; padding: 12px; }
  .uniq-label { font-size: 11px; font-weight: 600; color: var(--text-muted); }
  .uniq-row { display: flex; flex-wrap: wrap; gap: 6px; }
  .uniq-cell { display: flex; flex-direction: column; align-items: center; min-width: 36px; }
  .uniq-tile { min-width: 30px; padding: 6px 8px; border-radius: 4px; border: 1px solid var(--border); font-weight: 600; font-size: 13px; text-align: center; background: var(--surface2); }
  .uniq-tile--count { background: #dbeafe; border-color: #93c5fd; color: #1e3a8a; }
  .uniq-tile--scan { border: 2px solid #2563eb; }
  .uniq-tile--found { border: 2px solid #10b981; background: #dcfce7; color: #166534; }
  .uniq-tile--seen { opacity: .45; }
  .uniq-count { font-size: 10px; color: var(--text-muted); margin-top: 2px; }
  .uniq-table { display: flex; flex-wrap: wrap; gap: 4px; }
  .uniq-chip { padding: 4px 8px; border-radius: 4px; border: 1px solid var(--border); font-size: 12px; font-weight: 600; background: var(--surface2); }
  .uniq-chip--zero { color: #991b1b; }
  .uniq-chip--one { border: 2px solid #10b981; }
  .uniq-result { padding: 8px; border-radius: 6px; font-size: 12px; font-weight: 600; background: #dcfce7; border: 2px solid #10b981; color: #166534; }
  .uniq-result--none { background: #fee2e2; border-color: #ef4444; color: #991b1b; }
`

export default function FirstUniqueCharScene({ run, step }) {
  const { index, letter, counts, phase, result } = step
  const s = run.input
  const letters = Object.keys(counts).sort()
  return (
    <div className="uniq-scene">
      <style>{CSS}</style>
      <div>
        <div className="uniq-label">Pass 1 counts each letter; pass 2 scans left to right</div>
        <div className="uniq-row">
          {[...s].map((ch, k) => {
            const classes = ['uniq-tile']
            if (k === index) classes.push('uniq-tile--scan')
            if (phase === 'found' && k === result) classes.push('uniq-tile--found')
            if (phase === 'search' && k < index) classes.push('uniq-tile--seen')
            return (
              <div key={k} className="uniq-cell">
                <div className={classes.join(' ')}>{ch}</div>
                <div className="uniq-count">{counts[ch] ?? 0}</div>
              </div>
            )
          })}
        </div>
      </div>
      <div>
        <div className="uniq-label">Count table {letter ? `(current letter '${letter}')` : ''}</div>
        <div className="uniq-table">
          {letters.length === 0 && <span className="uniq-label">No counts yet.</span>}
          {letters.map(key => (
            <span key={key} className={`uniq-chip${counts[key] === 1 ? ' uniq-chip--one' : counts[key] === 0 ? ' uniq-chip--zero' : ''}`}>
              '{key}': {counts[key]}
            </span>
          ))}
        </div>
      </div>
      {phase === 'complete' && result !== null && (
        <div className={`uniq-result${result === -1 ? ' uniq-result--none' : ''}`}>
          {result === -1 ? 'Result: -1, every letter repeats.' : `Result: index ${result} ('${s[result]}') is the first unique character.`}
        </div>
      )}
    </div>
  )
}
