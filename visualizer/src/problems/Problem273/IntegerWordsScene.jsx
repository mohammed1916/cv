// Unique scene for Problem 273: the number split into thousands groups, with the group being read,
// zero groups marked as skipped, and the words built so far. It reads only the frame and the run.
export default function IntegerWordsScene({ run, step }) {
  const processedThrough = step.phase === 'done' ? run.groups.length - 1 : (step.groupIndex ?? -1)
  return <div className="iw-scene">
    <div className="iw-groups" role="list" aria-label="Thousands groups">
      {run.groups.map((group, index) => {
        const current = step.groupIndex === index
        const processed = index <= processedThrough
        const skipped = processed && group.value === 0
        return <div key={group.name || 'ones'} role="listitem"
          className={['iw-group', current ? 'iw-group--current' : '', skipped ? 'iw-group--skipped' : '', processed && !skipped ? 'iw-group--spoken' : ''].filter(Boolean).join(' ')}>
          <span className="iw-scale">{group.name || 'Ones'}</span>
          <strong>{group.digits}</strong>
          <span className="iw-text">{!processed ? 'waiting' : skipped ? 'skipped (0)' : group.text}</span>
        </div>
      })}
    </div>
    <p className="iw-words"><span>Words so far:</span> <b>{step.words.length ? step.words.join(' ') : 'none yet'}</b></p>
    <p className="iw-legend">Outlined: group being read. Shaded: spoken. Dashed: zero, skipped.</p>
    <style>{`
      .iw-scene{display:flex;flex-direction:column;gap:10px}
      .iw-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px}
      .iw-group{display:flex;flex-direction:column;gap:4px;padding:8px;border:1px solid var(--border,#cbd5e1);border-radius:6px;font-size:12px;text-align:center}
      .iw-group strong{font-size:20px;letter-spacing:2px}
      .iw-group--current{outline:3px solid #f59e0b;outline-offset:1px}
      .iw-group--spoken{background:#ede9fe;border-color:#c4b5fd;color:#0f172a;}
      .iw-group--skipped{border-style:dashed;color:var(--text-muted,#6b7280)}
      .iw-scale,.iw-text{font-size:12px}
      .iw-words,.iw-legend{margin:0;font-size:12px}
    `}</style>
  </div>
}
