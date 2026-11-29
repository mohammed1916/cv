// Unique scene for Problem 428: the ordered tree as an outline, the token string
// being written or read, and the tree rebuilt so far. It reads only the frame it is given.

function Outline({ node, current, idRef, built }) {
  if (!node) return <span className="sn-empty">empty tree</span>
  const id = idRef.next++
  const isCurrent = current === id
  return <div className="sn-node">
    <div className={`sn-label${isCurrent ? ' sn-label--current' : ''}`}>
      <strong>{node.val}</strong> <span className="sn-count">{node.children.length} child{node.children.length === 1 ? '' : 'ren'}</span>
    </div>
    {node.children.length > 0 && <div className="sn-children">
      {node.children.map((child, index) => <Outline key={index} node={child} current={current} idRef={idRef} built={built} />)}
    </div>}
  </div>
}

export default function SerializeNaryScene({ run, step }) {
  const tokens = step.tokens ?? []
  const pos = step.tokenPos
  const inputTree = run.input
  const builtTree = step.built
  const showingDecode = step.phase === 'decode' || step.phase === 'read' || step.phase === 'attach' || step.phase === 'done' || step.phase === 'encoded'

  return <div className="sn-scene">
    <section aria-label="Ordered tree">
      <h4>Ordered tree (preorder ids)</h4>
      <Outline node={inputTree} current={step.current} idRef={{ next: 0 }} built={null} />
    </section>
    <section aria-label="Encoded tokens">
      <h4>Tokens: value, child count ({showingDecode ? 'read' : 'written'} {tokens.length})</h4>
      <div className="sn-tokens">
        {tokens.length === 0 ? <span className="sn-empty">no tokens yet</span>
          : tokens.map((token, index) => {
            const isPair = index % 2 === 0 ? 'value' : 'count'
            const cur = pos !== null && pos !== undefined && (index === pos || index === pos + 1)
            return <span key={index} className={`sn-token sn-token--${isPair}${cur ? ' sn-token--current' : ''}`}>
              <small>{isPair}</small>{token}
            </span>
          })}
      </div>
      <p className="sn-note">{step.message}</p>
    </section>
    <section aria-label="Rebuilt tree">
      <h4>Rebuilt so far</h4>
      {builtTree ? <Outline node={builtTree} current={step.current} idRef={{ next: 0 }} built={builtTree} /> : <span className="sn-empty">nothing rebuilt yet</span>}
    </section>
    <style>{`
      .sn-scene{display:flex;flex-direction:column;gap:12px}
      .sn-scene h4{margin:0 0 6px;font-size:12px}
      .sn-node{margin-left:0}
      .sn-children{margin-left:16px;padding-left:8px;border-left:2px solid #c4b5fd}
      .sn-label{display:inline-flex;gap:6px;align-items:baseline;padding:3px 8px;margin:3px 0;border:1px solid #c4b5fd;border-radius:4px;background:#f5f3ff;font-size:12px;color:#0f172a;}
      .sn-label--current{background:#fde68a;border-color:#d97706;color:#0f172a;}
      .sn-count{color:var(--text-muted);font-size:11px}
      .sn-tokens{display:flex;flex-wrap:wrap;gap:6px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .sn-token{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 8px;border-radius:4px;font-family:monospace;font-weight:700;font-size:13px;border:1px solid #c4b5fd;background:#ede9fe;color:#5b21b6}
      .sn-token--count{border-color:#93c5fd;background:#dbeafe;color:#1e40af}
      .sn-token--current{box-shadow:0 0 0 2px #f59e0b}
      .sn-token small{font-size:9px;font-weight:400;text-transform:uppercase}
      .sn-note{margin:6px 0 0;font-size:12px}
      .sn-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
