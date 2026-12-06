// Scenes for the guided story. Edge scenes show their authored example; implementation scenes show the trace beat.
import { edgeExamples, EDGE_EXAMPLE } from './learningSteps'
export { getLearningSteps } from './learningSteps'
import { buildTrace } from './algorithm'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

function ExampleTree({ input }) {
  const result = buildTrace(input).result
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example nodes">
      {input.nums.map((value, node) => <span key={node} style={chip}>node {node} · value {value} · answer {result[node]}</span>)}
    </div>
    <output aria-label="Example answers">{`Answers: ${result.join(', ')}`}</output>
  </div>
}

// Nodes in the subtree of `node`, computed from the snapshot's parents array.
function subtreeOf(parents, node) {
  const inside = new Set()
  for (let v = 0; v < parents.length; v++) {
    let u = v, steps = 0
    while (u !== -1 && u !== undefined && u !== node && steps <= parents.length) { u = parents[u]; steps++ }
    if (u === node) inside.add(v)
  }
  return inside
}

// Draws the actual tree: the node being processed is outlined, the climb path is filled,
// and the subtree of the current node is tinted so the value set being checked is visible.
function TreeCanvas({ parents, nums, ans, node, path }) {
  const onPath = new Set(path ?? [])
  const inSubtree = node !== undefined && node !== -1 ? subtreeOf(parents, node) : new Set()
  const depth = v => { let d = 0, u = v; while (parents[u] !== -1 && d <= parents.length) { u = parents[u]; d++ } return d }
  const levels = []
  parents.forEach((_, v) => { const d = depth(v); (levels[d] ??= []).push(v) })
  return <div aria-label="Family tree state" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    {levels.map((row, d) => <div key={d} style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
      {row.map(v => {
        const current = v === node
        const tint = inSubtree.has(v)
        return <div key={v} aria-label={`node ${v}`} style={{
          minWidth: 78, textAlign: 'center', fontFamily: 'monospace', fontSize: 12, padding: '4px 6px', borderRadius: 8,
          border: current ? '2px solid var(--primary)' : '1px solid var(--border)',
          background: onPath.has(v) ? 'var(--primary)' : tint ? 'var(--surface2)' : 'var(--surface)',
          color: onPath.has(v) ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>
          <div>node {v}</div>
          <div>value {nums[v]}</div>
          <div>answer {ans[v]}</div>
        </div>
      })}
    </div>)}
  </div>
}

// Trace beat: the state after this operation, drawn on the tree.
function StepState({ step }) {
  const { parents = [], nums = [], path = [], ans = [], node } = step.snapshot ?? {}
  const values = node !== undefined && node !== -1
    ? [...subtreeOf(parents, node)].map(v => nums[v]).sort((a, b) => a - b)
    : []
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <TreeCanvas parents={parents} nums={nums} ans={ans} node={node} path={path} />
    <p>Path to the root (filled): <strong>{path.length ? path.join(' → ') : 'no path'}</strong></p>
    {values.length > 0 && <p>Values in the current subtree: <output aria-label="Subtree values">{values.join(', ')}</output></p>}
    <output aria-label="Answers so far">{`Answers: ${ans.join(', ')}${node !== undefined && node !== -1 ? ` · node ${node}` : ''}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat }) {
  const id = scene.id
  if (beat?.step) return <StepState step={beat.step} />
  if (EDGE_EXAMPLE[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleTree input={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>
  return <p>{beat?.narration}</p>
}
