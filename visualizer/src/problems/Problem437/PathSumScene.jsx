// Unique scene for Problem 437: the tree drawn by level, the current root-to-node branch,
// and the prefix-sum table that turns each lookup into a count of downward paths.
export default function PathSumScene({ run, step }) {
  const { tree, target } = run.input
  const rows = []
  for (let start = 0, depth = 0; start < tree.length; start += 2 ** depth, depth++) {
    rows.push(tree.slice(start, start + 2 ** depth).map((value, offset) => ({ index: start + offset, value })))
  }
  const onPath = index => step.path.includes(index)
  return <div className="ps-scene">
    <section aria-label="Tree by level">
      <h4>Tree (level order; blank = no child)</h4>
      <div className="ps-tree">
        {rows.map((row, depth) => <div key={depth} className="ps-level">
          <small>depth {depth}</small>
          {row.map(({ index, value }) => {
            const empty = value === null
            const cls = ['ps-node',
              empty ? 'ps-node--empty' : '',
              onPath(index) ? 'ps-node--path' : '',
              step.node === index ? 'ps-node--current' : '',
            ].join(' ')
            return <span key={index} className={cls}>{empty ? '·' : value}</span>
          })}
        </div>)}
      </div>
    </section>
    <section aria-label="Prefix sums on this branch">
      <h4>Prefix counts on this branch (target {target})</h4>
      <div className="ps-counts">
        {step.counts.length === 0 ? <span className="ps-empty">empty</span>
          : step.counts.map(({ sum, count }) => <span key={sum} className={sum === step.running ? 'ps-count ps-count--now' : 'ps-count'}>
            sum {sum} × {count}
          </span>)}
      </div>
      <p className="ps-note">Running sum: {step.running ?? 0} · Paths found: {step.answer}{step.matches ? ` (+${step.matches} here)` : ''}</p>
    </section>
    <style>{`
      .ps-scene{display:flex;flex-direction:column;gap:12px}
      .ps-scene h4{margin:0 0 6px;font-size:12px}
      .ps-tree{display:flex;flex-direction:column;gap:6px;overflow-x:auto}
      .ps-level{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
      .ps-level small{width:56px;font-size:10px;color:var(--text-muted)}
      .ps-node{min-width:34px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;text-align:center;font-size:12px;background:var(--surface)}
      .ps-node--empty{color:var(--text-muted);border-style:dashed}
      .ps-node--path{background:#e0f2fe;border-color:#0284c7;color:#0f172a;}
      .ps-node--current{background:#fde68a;border:2px solid #b45309;font-weight:700;color:#0f172a;}
      .ps-counts{display:flex;gap:6px;flex-wrap:wrap}
      .ps-count{padding:3px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .ps-count--now{background:#fef3c7;font-weight:700;color:#0f172a;}
      .ps-empty,.ps-note{font-size:12px;color:var(--text-muted);margin:4px 0}
    `}</style>
  </div>
}
