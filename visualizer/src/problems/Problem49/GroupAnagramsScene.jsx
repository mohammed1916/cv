const PALETTE = ['#0ea5e9', '#22c55e', '#f97316', '#a855f7', '#14b8a6', '#eab308', '#ef4444', '#ec4899']

// Unique scene for Problem 49: input words, the sorted key of the active word, and the hash map groups.
// It reads only the frame it is given, so seeking backward needs no history.
export default function GroupAnagramsScene({ run, step }) {
  const words = run.input
  const finished = step.phase === 'done'
  const colorFor = key => {
    const group = step.groups.find(entry => entry.key === key)
    return group ? PALETTE[group.color % PALETTE.length] : null
  }

  return <div className="ga-scene">
    <section aria-label="Input words">
      <h4>Input words</h4>
      <div className="ga-row">
        {words.length === 0 ? <span className="ga-empty">no words</span> : words.map((word, index) => {
          const current = !finished && index === step.index
          const processed = finished || index < step.index || (index === step.index && step.phase === 'append')
          const key = step.keys[index]
          const color = processed ? colorFor(key) : null
          return <span key={index}
            className={`ga-word${current ? ' ga-word--current' : ''}${processed ? ' ga-word--done' : ''}`}
            style={color ? { borderColor: color, color } : undefined}>
            {word === '' ? <i>(empty)</i> : word}
            <small>{index}</small>
          </span>
        })}
      </div>
    </section>

    <section aria-label="Current key">
      <h4>Sorted key</h4>
      <div className="ga-key">
        {step.key === null
          ? <span className="ga-empty">{finished ? 'finished' : 'no key yet'}</span>
          : <>
              <span>sorted letters of "{step.word}" →</span>
              <strong style={colorFor(step.key) ? { color: colorFor(step.key) } : undefined}>"{step.key}"</strong>
              <em>{step.phase === 'new_group' ? 'new group' : step.phase === 'existing' ? 'existing group' : ''}</em>
            </>}
      </div>
    </section>

    <section aria-label="Hash map groups">
      <h4>Map: key → group ({step.groups.length})</h4>
      <div className="ga-groups">
        {step.groups.length === 0 ? <span className="ga-empty">empty map</span> : step.groups.map(group => {
          const color = PALETTE[group.color % PALETTE.length]
          const active = group.key === step.key && !finished
          return <div key={group.key} className={`ga-group${active ? ' ga-group--active' : ''}`} style={{ borderColor: color }}>
            <span className="ga-group-key" style={{ color }}>"{group.key}"</span>
            <span aria-hidden="true">→</span>
            <span className="ga-group-words">
              {group.words.length === 0 ? <i className="ga-empty">empty list</i> : group.words.map((word, i) => <b key={i}>{word === '' ? '(empty)' : word}</b>)}
            </span>
          </div>
        })}
      </div>
    </section>

    <style>{`
      .ga-scene{display:flex;flex-direction:column;gap:12px}
      .ga-scene h4{margin:0 0 6px;font-size:12px}
      .ga-row,.ga-groups{display:flex;flex-wrap:wrap;gap:6px}
      .ga-word{position:relative;padding:6px 10px;border:1px solid var(--border);border-radius:6px;font-weight:600;font-size:13px}
      .ga-word small{position:absolute;top:-8px;right:-4px;font-size:10px;color:var(--text-muted)}
      .ga-word--done{background:#f8fafc;color:#0f172a;}
      .ga-word--current{border:2px solid #f59e0b;background:#fef3c7;color:#111827}
      .ga-word i{font-style:normal;color:var(--text-muted)}
      .ga-key{display:flex;flex-wrap:wrap;gap:6px;align-items:baseline;font-size:12px;min-height:24px}
      .ga-key strong{font-size:14px}
      .ga-key em{color:var(--text-muted);font-style:normal}
      .ga-group{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:6px 8px;border:1px solid;border-radius:6px;background:var(--surface)}
      .ga-group--active{box-shadow:0 0 0 2px #f59e0b}
      .ga-group-key{font-weight:700;font-size:12px}
      .ga-group-words{display:flex;gap:4px;flex-wrap:wrap}
      .ga-group-words b{padding:2px 6px;border-radius:4px;background:#f3f4f6;color:#111827;font-size:12px}
      .ga-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
