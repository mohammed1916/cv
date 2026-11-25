// Ransom-note tiles, magazine tiles and the letter-count table, driven only by the current frame.
const CSS = `
  .ransom-scene { display: flex; flex-direction: column; gap: 12px; padding: 12px; }
  .ransom-row { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; }
  .ransom-label { font-size: 11px; font-weight: 600; color: var(--text-muted); width: 100%; }
  .ransom-tile { min-width: 26px; padding: 6px 8px; border-radius: 4px; border: 1px solid var(--border); font-weight: 600; font-size: 12px; text-align: center; background: var(--surface2); }
  .ransom-tile--note { background: #fef3c7; border-color: #fcd34d; color: #92400e; }
  .ransom-tile--mag { background: #d1fae5; border-color: #6ee7b7; color: #047857; }
  .ransom-tile--spent { opacity: .35; text-decoration: line-through; }
  .ransom-tile--current { border: 2px solid #2563eb; background: #dbeafe; color: #1e3a8a; }
  .ransom-tile--missing { border: 2px solid #ef4444; background: #fee2e2; color: #991b1b; }
  .ransom-table { display: flex; flex-wrap: wrap; gap: 4px; }
  .ransom-count { padding: 6px 8px; border-radius: 4px; border: 1px solid var(--border); font-size: 12px; font-weight: 600; background: var(--surface2); }
  .ransom-count--letter { border: 2px solid #2563eb; }
  .ransom-count--zero { color: #991b1b; }
  .ransom-verdict { padding: 10px; border-radius: 6px; font-size: 12px; font-weight: 600; }
  .ransom-verdict--yes { background: #dcfce7; border: 2px solid #10b981; color: #166534; }
  .ransom-verdict--no { background: #fee2e2; border: 2px solid #ef4444; color: #991b1b; }
  .ransom-note-text { font-size: 11px; color: var(--text-muted); }
`

function Tiles({ text, tone, activeIndex, spentBefore, missingIndex }) {
  return [...text].map((letter, index) => {
    const classes = ['ransom-tile', `ransom-tile--${tone}`]
    if (tone === 'note' && spentBefore !== undefined && index < spentBefore) classes.push('ransom-tile--spent')
    if (index === activeIndex) classes.push('ransom-tile--current')
    if (missingIndex === index) classes.push('ransom-tile--missing')
    return <span key={`${tone}-${index}`} className={classes.join(' ')}>{letter}</span>
  })
}

export default function RansomNoteScene({ step }) {
  const { ransom, magazine, magIndex, noteIndex, counts, letter, result, missing, phase } = step
  const letters = Object.keys(counts).sort()
  // In the spend phase, every ransom letter before the current index has already used a copy.
  const spentBefore = noteIndex >= 0 ? noteIndex : undefined
  const showTable = phase !== 'init'
  return (
    <div className="ransom-scene">
      <style>{CSS}</style>
      <div className="ransom-row">
        <div className="ransom-label">Ransom note {noteIndex >= 0 ? `(checking index ${noteIndex})` : ''}</div>
        {ransom ? <Tiles text={ransom} tone="note" activeIndex={noteIndex} spentBefore={spentBefore} missingIndex={missing ? noteIndex : undefined} />
          : <span className="ransom-note-text">Empty ransom note: nothing to spend.</span>}
      </div>
      <div className="ransom-row">
        <div className="ransom-label">Magazine {magIndex >= 0 ? `(counting index ${magIndex})` : ''}</div>
        {magazine ? <Tiles text={magazine} tone="mag" activeIndex={magIndex} />
          : <span className="ransom-note-text">Empty magazine: no letters to count.</span>}
      </div>
      {showTable && (
        <div>
          <div className="ransom-label">Letter counts {letter ? `(letter '${letter}')` : ''}</div>
          <div className="ransom-table">
            {letters.length === 0 && <span className="ransom-note-text">No letters counted yet.</span>}
            {letters.map(key => (
              <span key={key} className={`ransom-count${key === letter ? ' ransom-count--letter' : ''}${counts[key] === 0 ? ' ransom-count--zero' : ''}`}>
                '{key}': {counts[key]}
              </span>
            ))}
          </div>
        </div>
      )}
      {result !== null && (
        <div className={`ransom-verdict ${result ? 'ransom-verdict--yes' : 'ransom-verdict--no'}`}>
          {result ? 'Result: true, the note can be built.' : `Result: false, no copy of '${letter}' is left.`}
        </div>
      )}
    </div>
  )
}
