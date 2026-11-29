// Unique scene for Problem 364: the nested list drawn as nested brackets, each integer tagged
// with its depth and, once known, its weight. Reads only the frame it is given.
export default function Problem364Scene({ run, step }) {
  const weightByPath = new Map(step.contributions.map(item => [item.path, item]))
  const seen = new Set(step.seen)

  function renderList(items, depth, path) {
    return <div className="p364-list" data-depth={depth} aria-label={`Depth ${depth} list`}>
      <span className="p364-tag">depth {depth}</span>
      <div className="p364-items">
        {items.length === 0 ? <span className="p364-empty">empty</span> : items.map((item, index) => {
          const here = [...path, index].join('.')
          const current = step.current && step.current.path === here
          if (Array.isArray(item)) {
            return <div key={here} className={`p364-sub${current ? ' p364-sub--current' : ''}${seen.has(here) ? ' p364-sub--seen' : ''}`}>
              {renderList(item, depth + 1, [...path, index])}
            </div>
          }
          const contrib = weightByPath.get(here)
          return <span key={here} className={`p364-int${current ? ' p364-int--current' : ''}${seen.has(here) ? ' p364-int--seen' : ''}`}>
            {item}
            {contrib && <small> ×{contrib.weight}</small>}
          </span>
        })}
      </div>
    </div>
  }

  return <div className="p364-scene">
    <section aria-label="Nested list">
      <h4>Nested list (outermost depth 1)</h4>
      {renderList(run.input, 1, [])}
    </section>
    <section aria-label="Weights">
      <h4>Weights (maxDepth = {step.maxDepth}; weight = maxDepth - depth + 1)</h4>
      <div className="p364-row">
        {step.contributions.length === 0 ? <span className="p364-empty">no weighted integers yet</span>
          : step.contributions.map(item => <span key={item.path} className="p364-chip">{item.value} × {item.weight} = {item.subtotal}</span>)}
      </div>
    </section>
    <div className="p364-total" role="status">Weighted total: {step.total}</div>
    <style>{`
      .p364-scene{display:flex;flex-direction:column;gap:12px}
      .p364-scene h4{margin:0 0 6px;font-size:12px}
      .p364-list{border:2px solid #a78bfa;border-radius:8px;padding:6px 8px 8px;background:var(--surface);position:relative;margin-top:6px}
      .p364-tag{position:absolute;top:-9px;left:8px;background:var(--surface);padding:0 4px;font-size:10px;color:#6d28d9;font-weight:700}
      .p364-items{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .p364-sub{border-radius:8px;padding:2px}
      .p364-sub--seen{opacity:1}
      .p364-sub--current{outline:3px solid #f59e0b}
      .p364-int{padding:4px 8px;border-radius:4px;border:1px solid var(--border);font-weight:700;font-size:13px;background:var(--surface2)}
      .p364-int small{font-weight:400;color:#6d28d9}
      .p364-int--seen{background:#ede9fe;border-color:#a78bfa;color:#0f172a;}
      .p364-int--current{background:#fbbf24;border-color:#f59e0b;color:#8a3c0d}
      .p364-row{display:flex;gap:6px;flex-wrap:wrap;min-height:28px}
      .p364-chip{padding:4px 8px;border:1px solid #c4b5fd;border-radius:4px;background:#f5f3ff;font-size:12px;color:#5b21b6}
      .p364-empty{color:var(--text-muted);font-size:12px}
      .p364-total{padding:8px;border-radius:6px;border:2px solid #c4b5fd;background:#f5f3ff;color:#5b21b6;font-weight:700;text-align:center}
    `}</style>
  </div>
}
