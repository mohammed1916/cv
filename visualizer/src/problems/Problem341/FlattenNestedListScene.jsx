// Unique scene for Problem 341: the explicit stack drawn top-first, the operation being
// performed (peek, expand, emit), and the flattened output built so far.
const ACTION_LABEL = {
  init: 'INIT',
  loop: 'hasNext()',
  expand: 'EXPAND LIST',
  done: 'DONE',
  update: 'next() EMIT',
}

export default function FlattenNestedListScene({ step }) {
  const topFirst = [...step.stack].reverse()
  return <div className="fn-scene">
    <div className="fn-header">
      <span className={`fn-badge fn-badge--${step.phase}`}>{ACTION_LABEL[step.phase] ?? step.phase}</span>
      {step.hasNextResult !== null && <span className="fn-result">hasNext() = {String(step.hasNextResult)}</span>}
    </div>
    <div className="fn-columns">
      <section aria-label="Stack, top first">
        <h4>Stack (top first)</h4>
        {topFirst.length === 0 ? <span className="fn-empty">empty</span> : <ol className="fn-stack">
          {topFirst.map((item, index) => <li key={item.id}
            className={`fn-cell${index === 0 ? ' fn-cell--top' : ''}${item.isInteger ? ' fn-cell--int' : ' fn-cell--list'}`}>
            <span className="fn-tag">{index === 0 ? 'top' : ''}</span>
            <code>{item.display}</code>
            <span className="fn-kind">{item.isInteger ? 'integer' : 'list'}</span>
          </li>)}
        </ol>}
      </section>
      <section aria-label="Flattened output">
        <h4>Output ({step.output.length})</h4>
        <div className="fn-output">
          {step.output.length === 0 ? <span className="fn-empty">nothing emitted yet</span>
            : step.output.map((value, index) => <span key={index} className={`fn-value${step.phase === 'update' && index === step.output.length - 1 ? ' fn-value--new' : ''}`}>{value}</span>)}
        </div>
      </section>
    </div>
    <style>{`
      .fn-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .fn-scene h4{margin:0 0 6px;font-size:12px}
      .fn-header{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
      .fn-badge{padding:3px 8px;border-radius:4px;font-size:12px;font-weight:700;background:#e5e7eb;color:#111827}
      .fn-badge--loop{background:#dbeafe;color:#1e40af}
      .fn-badge--expand{background:#ede9fe;color:#5b21b6}
      .fn-badge--update,.fn-badge--done{background:#dcfce7;color:#166534}
      .fn-result{font-size:13px}
      .fn-columns{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
      .fn-stack{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
      .fn-cell{display:flex;gap:8px;align-items:center;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);font-size:13px}
      .fn-cell--top{border:2px solid #0ea5e9}
      .fn-cell--list{border-style:dashed}
      .fn-cell--gone{opacity:.45}
      .fn-tag{width:34px;font-size:11px;font-weight:700;color:#a36907}
      .fn-kind{margin-left:auto;font-size:11px;color:var(--text-muted)}
      .fn-output{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .fn-value{padding:6px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-family:monospace}
      .fn-value--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .fn-empty{color:var(--text-muted);font-size:12px;font-style:italic}
      @media (max-width:640px){.fn-columns{grid-template-columns:1fr}}
    `}</style>
  </div>
}
