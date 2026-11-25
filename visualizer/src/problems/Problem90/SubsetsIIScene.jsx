import RecursiveCallTree from '../../components/shared/RecursiveCallTree'

// Unique scene for Problem 90: sorted values with the active index, the current path, the
// recorded subsets and the search tree that shows skipped duplicate branches.
export default function SubsetsIIScene({ step }) {
  const { nums = [], activeIndex = -1, path = [], res = [], skipping, chosen, treeNodes = [], activeNodeId = null } = step
  return <div className="s2-scene">
    <section aria-label="Sorted values">
      <h4>Sorted values</h4>
      <div className="s2-row">
        {nums.map((value, index) => {
          const isActive = index === activeIndex
          const cls = isActive ? (skipping ? ' s2-cell--skip' : chosen ? ' s2-cell--choose' : ' s2-cell--active') : ''
          const duplicate = index > 0 && nums[index - 1] === value
          return <div key={index} className={`s2-cell${cls}`}>
            <strong>{value}</strong>
            <small>{isActive && skipping ? 'skipped' : duplicate ? 'repeat' : `i=${index}`}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current path">
      <h4>Current path</h4>
      <div className="s2-row">{path.length === 0 ? <span className="s2-empty">empty</span> : path.map((value, index) => <span key={index} className="s2-path">{value}</span>)}</div>
    </section>
    <section aria-label="Recorded subsets">
      <h4>Recorded subsets ({res.length})</h4>
      <div className="s2-row">{res.length === 0 ? <span className="s2-empty">none yet</span> : res.map((subset, index) => <span key={index} className="s2-result">[{subset.join(', ')}]</span>)}</div>
    </section>
    <section aria-label="Search tree">
      <h4>Search tree</h4>
      <RecursiveCallTree
        nodes={treeNodes}
        activeNodeId={activeNodeId}
        emptyLabel="Press play to build the search tree."
        getTitle={node => (node.parentId == null ? 'root' : `[${node.subset.join(', ')}]`)}
        getSubtitle={node => (node.parentId == null ? 'subset so far: []' : `subset so far: [${node.subset.join(', ')}]`)}
      />
    </section>
    <style>{`
      .s2-scene{display:flex;flex-direction:column;gap:12px;padding:4px}
      .s2-scene h4{margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted)}
      .s2-row{display:flex;flex-wrap:wrap;gap:6px;min-height:36px;align-items:center}
      .s2-cell{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border-radius:6px;border:2px solid var(--border);background:var(--surface2);color:var(--text)}
      .s2-cell small{font-size:10px;color:var(--text-muted)}
      .s2-cell--active{background:#fde047;border-color:#f59e0b;color:#111827}
      .s2-cell--choose{background:#bbf7d0;border-color:#15803d;color:#14532d}
      .s2-cell--skip{background:#fecaca;border-color:#b91c1c;color:#7f1d1d;opacity:.9}
      .s2-path{padding:4px 10px;border-radius:4px;background:#dbeafe;border:1px solid #0ea5e9;color:#1e40af;font-weight:700}
      .s2-result{padding:3px 8px;border-radius:4px;background:#f0fdf4;border:1px solid #86efac;color:#15803d;font-family:monospace;font-size:12px}
      .s2-empty{color:var(--text-muted);font-size:12px;font-style:italic}
    `}</style>
  </div>
}
