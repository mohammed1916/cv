// Unique scene for Problem 388: the indented file tree, the path-length table by depth and the best file path.
// It reads only the frame it is given, so seeking backward needs no history.
export default function FilePathTreeScene({ run, step }) {
  const lines = run.input.split('\n')
  return <div className="fpt-scene">
    <section aria-label="File structure">
      <h4>File structure</h4>
      <ol className="fpt-tree">
        {lines.map((line, index) => {
          const depth = line.length - line.replace(/^\t+/, '').length
          const name = line.slice(depth)
          const isFile = name.includes('.')
          const current = step.lineIndex === index
          return <li key={index} style={{ marginLeft: depth * 18 }}
            className={`fpt-node${current ? ' fpt-node--current' : ''}${isFile ? ' fpt-node--file' : ' fpt-node--dir'}`}>
            <span className="fpt-kind">{isFile ? 'file' : 'dir'}</span> <code>{name}</code>
            {current && step.candidate != null && <span className="fpt-note"> path {step.candidate}</span>}
          </li>
        })}
      </ol>
    </section>
    <section aria-label="Path length by depth">
      <h4>Path length by depth</h4>
      <div className="fpt-depths">
        {step.pathLen.map((length, depth) => (
          <div key={depth} className={`fpt-depth${step.changedDepth === depth ? ' fpt-depth--changed' : ''}`}>
            depth {depth}: <b>{length}</b>
          </div>
        ))}
      </div>
    </section>
    <section aria-label="Longest file path">
      <h4>Longest file path</h4>
      <div className={`fpt-best${step.phase === 'update' ? ' fpt-best--new' : ''}`}>
        best {step.best}
      </div>
    </section>
    <style>{`
      .fpt-scene{display:flex;flex-direction:column;gap:12px}
      .fpt-scene h4{margin:0 0 6px;font-size:12px}
      .fpt-tree{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
      .fpt-node{padding:6px 10px;border:1px solid var(--border);border-radius:4px;font-size:12px;background:var(--surface2)}
      .fpt-node--file{border-style:dashed}
      .fpt-node--current{background:#fed7aa;border:2px solid #f59e0b;color:#0f172a;}
      .fpt-kind{font-size:10px;text-transform:uppercase;color:var(--text-muted);margin-right:4px}
      .fpt-note{color:#92400e;font-weight:600}
      .fpt-depths{display:flex;gap:6px;flex-wrap:wrap}
      .fpt-depth{padding:6px 10px;border-radius:4px;border:1px solid #10b981;background:#f0fdf4;color:#047857;font-size:12px}
      .fpt-depth--changed{border:2px solid #047857;background:#bbf7d0;color:#0f172a;}
      .fpt-best{padding:8px 12px;border-radius:4px;background:var(--surface);font-weight:700;font-size:13px}
      .fpt-best--new{background:#dcfce7;border:2px solid #10b981;color:#0f172a;}
    `}</style>
  </div>
}
