// Unique scene for Problem 222: the heap-shaped complete tree with the current node, its left and
// right spines, perfect subtrees and the call trace. Visual limit: only ids up to 31 are drawn.
// Reads only the frame it is given.
const DRAW_LIMIT = 31

export default function CountCompleteTreeNodesScene({ step }) {
  const { n } = step
  const drawn = Math.min(n, DRAW_LIMIT)
  const levels = []
  for (let start = 1; start <= drawn; start *= 2) {
    const row = []
    for (let id = start; id < start * 2 && id <= drawn; id++) row.push(id)
    levels.push(row)
  }
  const leftSpine = new Set(step.leftSpine)
  const rightSpine = new Set(step.rightSpine)
  const perfect = new Set(step.perfectIds)
  const visited = new Set(step.visited)
  return <div className="ct-scene">
    {n > DRAW_LIMIT && <p className="ct-note">Visual limit: the picture shows the first {DRAW_LIMIT} positions of the {n}-node tree. The count still runs on all {n}.</p>}
    <section aria-label="Complete binary tree">
      <h4>Complete binary tree (heap order)</h4>
      {n === 0 ? <span className="ct-note">Empty tree.</span> : levels.map((row, li) => (
        <div className="ct-level" key={li}>
          {row.map(id => {
            const cls = ['ct-node',
              step.focus === id ? 'ct-node--focus' : '',
              perfect.has(id) ? 'ct-node--perfect' : '',
              leftSpine.has(id) ? 'ct-node--left' : '',
              rightSpine.has(id) ? 'ct-node--right' : '',
              visited.has(id) && !perfect.has(id) ? 'ct-node--visited' : ''].filter(Boolean).join(' ')
            return <span key={id} className={cls}>{id}</span>
          })}
        </div>
      ))}
      <div className="ct-key">
        <span className="ct-node ct-node--focus">current</span>
        <span className="ct-node ct-node--left">left spine</span>
        <span className="ct-node ct-node--right">right spine</span>
        <span className="ct-node ct-node--perfect">perfect subtree</span>
      </div>
    </section>
    <section aria-label="Call trace">
      <h4>Call trace</h4>
      {step.calls.length === 0 ? <span className="ct-note">No calls yet.</span> : step.calls.map((call, index) => (
        <div key={index} className={`ct-call ct-call--${call.kind}`} style={{ marginLeft: `${call.depth * 12}px` }}>
          countNodes({call.id}) <span className="ct-note">{call.note}</span>
        </div>
      ))}
    </section>
    <p className="ct-result" role="status">
      Heights: left {step.lh ?? '—'}, right {step.rh ?? '—'} · positions visited {step.visited.length}
      {step.result !== undefined ? ` · node count ${step.result}` : ''}
    </p>
    <style>{`
      .ct-scene{display:flex;flex-direction:column;gap:12px}
      .ct-scene h4{margin:0 0 6px;font-size:12px}
      .ct-note{font-size:12px;color:var(--text-muted);margin:0}
      .ct-level{display:flex;justify-content:center;gap:6px;margin-bottom:6px;flex-wrap:wrap}
      .ct-node{display:inline-flex;align-items:center;justify-content:center;min-width:30px;padding:4px 6px;border:1px solid var(--border);border-radius:14px;font-family:monospace;font-size:12px;background:var(--surface)}
      .ct-node--visited{background:#f3f4f6;color:#0f172a;}
      .ct-node--left{border-color:#2563eb;background:#dbeafe;color:#0f172a;}
      .ct-node--right{border-color:#7c3aed;background:#ede9fe;color:#0f172a;}
      .ct-node--perfect{border-color:#16a34a;background:#dcfce7;color:#0f172a;}
      .ct-node--focus{outline:2px solid #f59e0b;outline-offset:1px;font-weight:700}
      .ct-key{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;font-size:11px}
      .ct-call{font-family:monospace;font-size:12px;padding:2px 0}
      .ct-call--perfect{color:#15803d}
      .ct-call--split{color:#1e3a8a}
      .ct-call--empty{color:var(--text-muted)}
      .ct-result{margin:0;font-weight:700;font-size:13px}
    `}</style>
  </div>
}
