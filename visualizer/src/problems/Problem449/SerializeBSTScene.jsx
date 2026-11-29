import BinaryTreeView from '../../components/shared/BinaryTreeView'
import { fromLevelOrder } from '../../components/shared/binaryTree.js'

// Unique scene for Problem 449: the input tree with visited nodes, the preorder string being built or
// read, and the tree rebuilt so far. It reads only the frame it is given.
export default function SerializeBSTScene({ run, step }) {
  const inputRoot = fromLevelOrder(run.input)
  const inputStates = {}
  step.written.forEach(path => { inputStates[path] = 'done' })
  if (step.current !== null && step.phase === 'write_node') inputStates[step.current] = 'current'

  const rebuiltStates = {}
  const rebuiltNodes = collectPaths(step.rebuilt)
  rebuiltNodes.forEach(path => { rebuiltStates[path] = 'built' })
  if (step.current !== null && step.phase === 'build_node') rebuiltStates[step.current] = 'current'

  const readingPhase = ['deserialize_start', 'read_value', 'bound_reject', 'build_node', 'done'].includes(step.phase)
    || (step.phase === 'null_node' && step.pos !== null)
  const hasBounds = ['read_value', 'bound_reject', 'build_node'].includes(step.phase) || (step.phase === 'null_node' && step.pos !== null)
  const tokens = step.out
  return <div className="sb-scene">
    <div className="sb-trees">
      <section aria-label="Input tree">
        <h4>Input tree (preorder: visited in blue)</h4>
        <BinaryTreeView root={inputRoot} states={inputStates} label="Input BST" />
      </section>
      <section aria-label="Rebuilt tree">
        <h4>Rebuilt tree (nodes created so far in green)</h4>
        <BinaryTreeView root={step.rebuilt} states={rebuiltStates} label="Rebuilt BST" />
      </section>
    </div>
    <section aria-label="Serialized string">
      <h4>{readingPhase ? 'String being read (pointer shows the next value)' : 'String being written'}</h4>
      <div className="sb-tokens">
        {tokens.length === 0 ? <span className="sb-empty">empty string</span>
          : tokens.map((token, index) => <span key={index}
              className={`sb-token${readingPhase && index === step.pos ? ' sb-token--next' : ''}${readingPhase && index < (step.pos ?? 0) ? ' sb-token--used' : ''}`}>{token}</span>)}
      </div>
      {hasBounds && <p className="sb-bounds">Bounds: ({step.low ?? '−∞'}, {step.high ?? '+∞'})</p>}
    </section>
    <style>{`
      .sb-scene{display:flex;flex-direction:column;gap:12px}
      .sb-scene h4{margin:0 0 6px;font-size:12px}
      .sb-trees{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
      .sb-tokens{display:flex;gap:4px;flex-wrap:wrap;min-height:30px}
      .sb-token{padding:4px 8px;border:1px solid #cbd5e1;border-radius:4px;background:var(--surface);font-size:12px;font-weight:600}
      .sb-token--used{opacity:.5}
      .sb-token--next{border:2px solid #b45309;background:#fde68a;color:#0f172a;}
      .sb-empty,.sb-bounds{font-size:12px;color:var(--text-muted)}
      .sb-bounds{margin:6px 0 0}
    `}</style>
  </div>
}

function collectPaths(node, path = '', out = []) {
  if (!node) return out
  out.push(path)
  collectPaths(node.left, path + 'L', out)
  collectPaths(node.right, path + 'R', out)
  return out
}
