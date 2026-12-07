// Guided-learning scenes for Problem 116. Every picture is drawn from frames of the real trace, either for the
// current run or for an authored example tree.
import { buildTrace } from './algorithm'
import { edgeExamples, EXAMPLE_FOR_SCENE, TRACE_SCENES } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

// Node indices grouped by level: level d holds indices 2^d - 1 to 2^(d+1) - 2.
function levelsOf(count) {
  const levels = []
  for (let start = 0, size = 1; start < count; start += size, size *= 2) levels.push(range(start, Math.min(start + size, count)))
  return levels
}

// The tree drawn level by level. Each node shows its value and the value of its next pointer.
// mark optionally names extra nodes to outline (for example the rightmost node of each level).
function TreeDiagram({ frame, mark = [] }) {
  const { values, nxt, leftmost, node, changed } = frame
  const levels = levelsOf(values.length)
  if (!levels.length) return <p><em>The tree is empty, so there are no nodes to link.</em></p>
  return <div aria-label="Tree with next pointers" style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '8px 0' }}>
    {levels.map((ids, depth) => <div key={depth} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <small>level {depth}</small>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        {ids.map(id => {
          const hot = id === node || id === changed
          const next = nxt[id]
          return <span key={id} style={{
            display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 66, padding: '5px 8px',
            borderRadius: 6, fontFamily: 'monospace', border: id === leftmost ? '1px dashed #8b5cf6' : '1px solid var(--border)',
            background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
            boxShadow: id === changed || mark.includes(id) ? '0 0 0 2px #22c55e' : 'none',
          }}>
            <strong>{values[id]}</strong>
            <small>next: {next === -1 ? 'null' : values[next]}</small>
          </span>
        })}
      </div>
    </div>)}
  </div>
}

// Shows the comparison the frame makes, when it makes one.
function Comparison({ compare }) {
  if (!compare) return null
  return <p>
    {compare.left.label} <output>{String(compare.left.value)}</output> {compare.op} {compare.right.label} <output>{String(compare.right.value)}</output>.
    {' '}{compare.verdict}
  </p>
}

// The final frame of a trace: the tree with every pointer set.
const finalFrame = values => buildTrace(values).frames.at(-1)

// Each level as a left-to-right chain of values, read from the final pointers.
function Chains({ frame }) {
  const levels = levelsOf(frame.values.length)
  return <ol aria-label="Each level as a chain" style={{ fontFamily: 'monospace' }}>
    {levels.map((ids, depth) => {
      const chain = []
      for (let id = ids[0]; id !== -1; id = frame.nxt[id]) chain.push(frame.values[id])
      return <li key={depth}>{chain.join(' → ')} → null</li>
    })}
  </ol>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const values = Array.isArray(run?.input) ? run.input : edgeExamples.seven
  const last = run?.frames?.at(-1) ?? finalFrame(values)

  if (id === 'input-output') return <section aria-label={scene.title}>
    <p>Input: a perfect tree in level order. Output: the same tree with each next pointer set.</p>
    <TreeDiagram frame={run?.frames?.[0] ?? finalFrame(values)} />
  </section>
  if (id === 'expected-answer') return <section aria-label={scene.title}>
    <p>For the current input, the final next pointers are:</p>
    <TreeDiagram frame={last} />
    <Chains frame={last} />
  </section>

  const exampleKey = EXAMPLE_FOR_SCENE[id]
  if (exampleKey) {
    const frame = finalFrame(edgeExamples[exampleKey])
    const levels = levelsOf(frame.values.length)
    const mark = id === 'edge-rightmost-null' ? levels.map(ids => ids.at(-1))
      : id === 'edge-cross-parent' ? [4, 5] : []
    return <section aria-label={scene.title}>
      <p>Example tree, after every pointer is set.</p>
      <TreeDiagram frame={frame} mark={mark} />
      {frame.values.length > 0 && <Chains frame={frame} />}
    </section>
  }

  if (id === 'level-by-level' || id === 'bfs-queue' || id === 'next-pointer-walk' || id === 'chosen-strategy') return <section aria-label={scene.title}>
    <p>{id === 'bfs-queue' ? 'A queue would take the nodes in this order, one level at a time.' : 'Once linked, each level is a chain that can be walked from left to right.'}</p>
    <Chains frame={last} />
    <TreeDiagram frame={last} />
  </section>
  if (id === 'use-links-above' || id === 'two-kinds-of-link' || id === 'recursive-pairs') {
    const links = run?.frames?.filter(frame => frame.phase === 'link' && frame.changed !== null) ?? []
    const sample = id === 'two-kinds-of-link' ? links.find(frame => frame.activeLine === 7) ?? links[0] : links[0]
    if (!sample) return <section aria-label={scene.title}>
      <p>The current input has no level below the root, so no link is made. Here is the final tree.</p>
      <TreeDiagram frame={last} />
    </section>
    return <section aria-label={scene.title}>
      <p>{sample.message}</p>
      <TreeDiagram frame={sample} />
    </section>
  }

  if (TRACE_SCENES[id]) {
    const frame = beat?.frame
    if (!frame) return <section aria-label={scene.title}>
      <p>{TRACE_SCENES[id].text} This step does not run for the current input.</p>
      <TreeDiagram frame={last} />
    </section>
    return <section aria-label={scene.title}>
      <p>{frame.message}</p>
      <TreeDiagram frame={frame} />
      <Comparison compare={frame.compare} />
      {frame.why && <p>{frame.why}</p>}
    </section>
  }
  return null
}
