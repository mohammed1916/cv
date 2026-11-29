// Unique scene for Problem 71: path pieces in order, the directory stack, and the joined result.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SimplifyPathScene({ run, step }) {
  const actionLabel = { skip: 'skipped', pop: 'parent', 'pop-empty': 'at root', push: 'pushed' }
  return <div className="sp-scene">
    <section aria-label="Path pieces">
      <h4>Pieces from the split</h4>
      <div className="sp-row">
        {step.parts.map((part, index) => {
          const current = index === step.index
          const done = step.index > index || (step.index === step.parts.length && step.phase === 'done')
          const label = part === '' ? '(empty)' : part
          return <span key={index} className={`sp-piece${current ? ' sp-piece--current' : ''}${done ? ' sp-piece--done' : ''}`}>
            <b>{label}</b>
            {current && actionLabel[step.action] && <small>{actionLabel[step.action]}</small>}
          </span>
        })}
        {step.parts.length === 0 && <span className="sp-empty">none</span>}
      </div>
    </section>
    <section aria-label="Directory stack">
      <h4>Stack (top on the right)</h4>
      <div className="sp-row sp-stack">
        {step.stack.length === 0 ? <span className="sp-empty">empty: at root</span>
          : step.stack.map((name, index) => <span key={`${index}-${name}`} className={`sp-dir${index === step.stack.length - 1 ? ' sp-dir--top' : ''}`}>{name}</span>)}
      </div>
    </section>
    <section aria-label="Canonical path so far">
      <h4>Path built so far</h4>
      <code className="sp-result">{step.result ?? `/${step.stack.join('/')}`}</code>
    </section>
    <style>{`
      .sp-scene{display:flex;flex-direction:column;gap:12px}
      .sp-scene h4{margin:0 0 6px;font-size:12px}
      .sp-row{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .sp-piece{display:flex;flex-direction:column;align-items:center;padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .sp-piece small{font-size:10px;color:var(--text-muted)}
      .sp-piece--done{opacity:.6}
      .sp-piece--current{border:2px solid #0ea5e9;background:#dbeafe;opacity:1;color:#0f172a;}
      .sp-dir{padding:6px 10px;border:1px solid #0ea5e9;border-radius:4px;background:#e0f2fe;color:#075985;font-weight:700}
      .sp-dir--top{background:#bae6fd;border-width:2px;color:#0f172a;}
      .sp-result{display:block;padding:8px;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;word-break:break-all}
      .sp-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
