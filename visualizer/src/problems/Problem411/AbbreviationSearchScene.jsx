// Unique scene for Problem 411: the word as tiles that are kept or replaced by a run count,
// the candidate abbreviation being tested, and the dictionary words that could block it.
// It reads only the frame it is given, so seeking backward needs no history.
export default function AbbreviationSearchScene({ run, step }) {
  const word = run.input.word
  const dictionary = run.input.dictionary

  // Map the pieces (letters and run lengths) onto word positions.
  const tiles = []
  let position = 0
  for (const piece of step.pieces) {
    if (/^[0-9]+$/.test(piece)) {
      const length = Number(piece)
      tiles.push({ kind: 'run', text: piece, from: position, to: position + length })
      position += length
    } else {
      tiles.push({ kind: 'kept', text: piece, from: position, to: position + 1 })
      position += 1
    }
  }
  const frontier = step.i
  const pendingLetters = position < word.length

  return <div className="as-scene">
    <section aria-label="Word pieces">
      <h4>Word · position {frontier} of {word.length}</h4>
      <div className="as-row">
        {tiles.length === 0 && <span className="as-empty">nothing chosen yet</span>}
        {tiles.map((tile, index) => tile.kind === 'kept'
          ? <span key={index} className="as-tile as-tile--kept">{tile.text}</span>
          : <span key={index} className="as-tile as-tile--run" title={`replaces ${tile.to - tile.from} letters`}>{tile.text}</span>)}
        {pendingLetters && <span className="as-tile as-tile--pending">{word.slice(position).split('').join(' ')}</span>}
      </div>
    </section>
    <section aria-label="Candidate and best">
      <div className="as-summary">
        <span><b>Candidate</b> <code>{step.candidate ?? '—'}</code></span>
        <span><b>Best so far</b> <code>{step.best ?? 'none yet'}</code></span>
      </div>
    </section>
    <section aria-label="Dictionary check">
      <h4>Dictionary words checked against the candidate</h4>
      {dictionary.length === 0 ? <span className="as-empty">dictionary is empty, so every complete abbreviation is unique</span> : <ul className="as-dict">
        {dictionary.map((entry, index) => {
          const active = step.phase === 'match' && step.dictIndex === index
          const checked = step.phase === 'match' && index < step.dictIndex
          const sameLength = entry.length === word.length
          const cls = ['as-word']
          if (active) cls.push('as-word--active')
          if (active && step.conflict) cls.push('as-word--conflict')
          if (checked || (active && !step.conflict)) cls.push('as-word--clear')
          return <li key={`${index}-${entry}`} className={cls.join(' ')}>
            <code>{entry}</code>
            <span>{!sameLength ? 'different length, cannot match' : active ? (step.conflict ? 'fits the candidate: blocked' : 'does not fit') : checked ? 'checked' : 'waiting'}</span>
          </li>
        })}
      </ul>}
      {step.phase === 'found' && <p className="as-note">No dictionary word fits, so this candidate becomes the best.</p>}
    </section>
    <style>{`
      .as-scene{display:flex;flex-direction:column;gap:12px}
      .as-scene h4{margin:0 0 6px;font-size:12px}
      .as-row{display:flex;gap:4px;flex-wrap:wrap;align-items:center;min-height:36px}
      .as-tile{padding:6px 8px;border-radius:4px;font-family:monospace;font-weight:700;border:1px solid var(--border)}
      .as-tile--kept{background:#dbeafe;border-color:#0284c7;color:#0c4a6e}
      .as-tile--run{background:repeating-linear-gradient(45deg,#f3f4f6,#f3f4f6 4px,#e5e7eb 4px,#e5e7eb 8px);color:#7c2d12;border-style:dashed}
      .as-tile--pending{color:var(--text-muted);font-weight:400}
      .as-empty{color:var(--text-muted);font-size:12px}
      .as-summary{display:flex;gap:14px;flex-wrap:wrap;font-size:12px}
      .as-summary code{font-weight:700}
      .as-dict{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
      .as-word{display:flex;gap:10px;align-items:center;padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .as-word code{font-weight:700;min-width:70px}
      .as-word--active{border-color:#7c3aed;background:#ede9fe;color:#0f172a;}
      .as-word--conflict{border-color:#dc2626;background:#fee2e2;color:#991b1b}
      .as-word--clear{border-color:#10b981}
      .as-note{margin:0;font-size:12px;color:#065f46;font-weight:600}
    `}</style>
  </div>
}
