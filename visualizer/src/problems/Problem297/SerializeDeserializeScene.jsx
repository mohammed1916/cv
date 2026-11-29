import { fromLevelOrder } from '../../components/shared/binaryTree.js'
import BinaryTreeView from '../../components/shared/BinaryTreeView'

// Unique scene for Problem 297: the tree, the token string being written or read, and the nodes
// rebuilt so far. Serialize marks the visited slots; deserialize marks the built nodes and the current token.
export default function SerializeDeserializeScene({ run, step }) {
  const root = fromLevelOrder(run.input)
  const deserializing = step.phase === 'deserialize' || step.phase === 'done'
  const states = {}
  if (deserializing) {
    for (const node of step.built) states[node.path] = 'built'
  } else {
    for (const path of step.visited) states[path] = 'done'
  }
  if (step.current !== null && !step.currentMissing) states[step.current] = 'current'

  const tokens = step.serialized !== null ? step.serialized.split(',') : step.tokens
  const readIndex = step.pointer

  return <div className="p297-scene">
    <section aria-label="Tree">
      <h4>{deserializing ? 'Rebuilding nodes (green = built)' : 'Visiting nodes in preorder (blue = visited)'}</h4>
      <BinaryTreeView root={root} states={states} label="Tree being serialized" />
    </section>

    <section aria-label="Token string">
      <h4>{deserializing ? 'Tokens read (pointer in amber)' : 'Tokens written'}</h4>
      <div className="p297-tokens">
        {tokens.length === 0 ? <span className="p297-empty">no tokens yet</span>
          : tokens.map((token, index) => {
            const active = deserializing ? index === readIndex : index === tokens.length - 1 && step.serialized === null
            const consumed = deserializing && readIndex !== null && index < readIndex
            return <span key={index} className={`p297-token${active ? ' p297-token--active' : ''}${consumed ? ' p297-token--consumed' : ''}`}>{token}</span>
          })}
      </div>
    </section>

    {step.phase === 'done' && (
      <p className="p297-status">Rebuilt level order: <strong>{JSON.stringify(step.rebuilt)}</strong></p>
    )}

    <style>{`
      .p297-scene{display:flex;flex-direction:column;gap:12px}
      .p297-scene h4{margin:0 0 6px;font-size:12px}
      .p297-tokens{display:flex;flex-wrap:wrap;gap:5px;min-height:30px;align-items:center}
      .p297-token{padding:4px 8px;border:1px solid var(--border,#d1d5db);border-radius:4px;font-family:ui-monospace,monospace;font-size:12px}
      .p297-token--consumed{opacity:.5}
      .p297-token--active{border:2px solid #d97706;background:#fef3c7;font-weight:700;color:#0f172a;}
      .p297-empty{color:var(--text-muted,#6b7280);font-size:12px}
      .p297-status{margin:0;font-size:12px}
    `}</style>
  </div>
}
