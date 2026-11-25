// Unique scene for Problem 92: the linked chain, the window shading and the prev/curr/moved pointers.
// It reads only the frame it is given.
export default function ReverseLinkedListIIScene({ run, step }) {
  const { left, right } = run.input
  const chain = step.chain
  const pointerLabel = id => [
    step.prevId === id && 'prev',
    step.currId === id && 'curr',
    step.movedId === id && 'moved',
  ].filter(Boolean)
  return <div className="rll-scene">
    <div className="rll-chain" role="list" aria-label="Linked list">
      <div className="rll-node rll-node--dummy" role="listitem">
        <span className="rll-pointers">{pointerLabel('dummy').map(label => <b key={label}>{label}</b>)}</span>
        <div className="rll-box">dummy</div>
        <small>head</small>
      </div>
      {chain.map((node, index) => {
        const position = index + 1
        const inWindow = position >= left && position <= right
        const labels = pointerLabel(node.id)
        const cls = ['rll-box', inWindow ? 'rll-box--window' : '', step.movedId === node.id ? 'rll-box--moved' : '', step.currId === node.id ? 'rll-box--curr' : ''].join(' ')
        return <div className="rll-node" role="listitem" key={node.id}>
          <span className="rll-pointers">{labels.map(label => <b key={label}>{label}</b>)}</span>
          <div className={cls}>{node.val}</div>
          <small className={inWindow ? 'rll-pos--window' : ''}>pos {position}</small>
        </div>
      })}
    </div>
    <p className="rll-window">Window: positions {left} to {right}{step.phase === 'done' ? ' (reversed)' : ''}</p>
    <style>{`
      .rll-scene{display:flex;flex-direction:column;gap:10px}
      .rll-chain{display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px;padding:10px;border-radius:8px;background:var(--code-bg);border:1px solid var(--surface2);min-height:90px}
      .rll-node{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:44px}
      .rll-pointers{display:flex;gap:3px;min-height:16px;font-size:10px}
      .rll-pointers b:nth-child(1){color:#7e56f8}
      .rll-box{min-width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:10px;border:2px solid var(--border);font-weight:700;padding:0 6px}
      .rll-node--dummy .rll-box{border:2px dashed var(--text-muted);color:var(--text-muted);font-size:11px;font-weight:600}
      .rll-box--window{background:#0e2a3f;color:#e5e7eb}
      .rll-box--curr{border:3px solid #38bdf8}
      .rll-box--moved{border:3px solid #f59e0b;background:#3b2708;color:#fde68a}
      .rll-node small{font-size:10px;color:var(--text-muted)}
      .rll-pos--window{color:#38bdf8!important}
      .rll-window{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
