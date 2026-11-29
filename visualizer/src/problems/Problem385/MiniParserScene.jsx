// Input characters with the current one marked, the stack of open lists as columns, and the pending number.
const CSS = `
  .parser-scene { display: flex; flex-direction: column; gap: 12px; padding: 12px; }
  .parser-label { font-size: 11px; font-weight: 600; color: var(--text-muted); }
  .parser-chars { display: flex; flex-wrap: wrap; gap: 2px; }
  .parser-char { min-width: 16px; padding: 3px 4px; border-radius: 3px; border: 1px solid var(--border); font-family: monospace; font-size: 12px; text-align: center; background: var(--surface2); }
  .parser-char--done { opacity: .45; }
  .parser-char--current { border: 2px solid #a855f7; background: #f3e8ff; color: #6b21a8; font-weight: 700; }
  .parser-stack { display: flex; gap: 8px; flex-wrap: wrap; align-items: flex-start; min-height: 48px; }
  .parser-list { border: 2px solid #a855f7; border-radius: 6px; padding: 6px; min-width: 60px; background: #faf5ff; color:#0f172a; }
  .parser-list--top { background: #f3e8ff; color:#0f172a; }
  .parser-items { display: flex; gap: 4px; flex-wrap: wrap; font-family: monospace; font-size: 12px; }
  .parser-item { padding: 2px 6px; border-radius: 3px; background: #ede9fe; color: #5b21b6; }
  .parser-pending { display: inline-block; padding: 3px 8px; border-radius: 4px; background: #fef3c7; border: 1px dashed #f59e0b; font-family: monospace; font-size: 12px; color: #92400e; }
  .parser-empty { font-size: 11px; color: var(--text-muted); }
  .parser-result { font-family: monospace; font-size: 12px; padding: 8px; border-radius: 6px; background: #dcfce7; border: 2px solid #10b981; color: #166534; word-break: break-all; }
`

function ListView({ items, depth, top }) {
  return (
    <div className={`parser-list${top ? ' parser-list--top' : ''}`}>
      <div className="parser-label">depth {depth}{top ? ' (top)' : ''}</div>
      <div className="parser-items">
        {items.length === 0 && <span className="parser-empty">empty</span>}
        {items.map((value, index) => (
          <span key={index} className="parser-item">{Array.isArray(value) ? `[${value.length}]` : value}</span>
        ))}
      </div>
    </div>
  )
}

export default function MiniParserScene({ run, step }) {
  const { index, stack, pending, result, phase } = step
  const input = run.input
  return (
    <div className="parser-scene">
      <style>{CSS}</style>
      <div>
        <div className="parser-label">Input (current character highlighted)</div>
        <div className="parser-chars">
          {[...input].map((ch, k) => (
            <span key={k} className={`parser-char${k === index ? ' parser-char--current' : k < index ? ' parser-char--done' : ''}`}>{ch}</span>
          ))}
        </div>
      </div>
      <div>
        <div className="parser-label">Stack of open lists (bottom to top)</div>
        <div className="parser-stack">
          {stack.length === 0 && <span className="parser-empty">Stack empty.</span>}
          {stack.map((items, depth) => (
            <ListView key={depth} items={items} depth={depth + 1} top={depth === stack.length - 1} />
          ))}
        </div>
      </div>
      <div>
        <div className="parser-label">Pending number</div>
        {pending ? <span className="parser-pending">{pending}</span> : <span className="parser-empty">none</span>}
      </div>
      {phase === 'complete' && result !== null && (
        <div className="parser-result">Parsed value: {JSON.stringify(result)}</div>
      )}
    </div>
  )
}
