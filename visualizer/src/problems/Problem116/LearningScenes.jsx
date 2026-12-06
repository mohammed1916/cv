// Guided-learning scenes for Problem 116. Every picture is drawn from the frames of the same trace the code view steps through.

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

// Each scene picks the trace frames that run one code line (or one phase), so the picture matches the line being explained.
const SCENES = [
  {
    id: 'start',
    title: 'Start at the root',
    match: frame => frame.phase === 'start',
    text: 'No next pointers exist yet. The walk begins at the root, which is the only node on the top level.',
  },
  {
    id: 'level-check',
    title: 'Does a lower level exist?',
    match: frame => frame.activeLine === 3,
    text: 'The outer loop asks whether the leftmost node has a left child. The child index must be inside the stored nodes for another level to exist.',
  },
  {
    id: 'level-start',
    title: 'Start linking a level',
    match: frame => frame.activeLine === 4,
    text: 'The inner walk starts at the leftmost node of the level and follows next pointers across that level.',
  },
  {
    id: 'link-siblings',
    title: 'Link the two children',
    match: frame => frame.activeLine === 6,
    text: 'The two children of one parent are siblings, so the left child points directly to the right child.',
  },
  {
    id: 'link-across',
    title: 'Link across parents',
    match: frame => frame.activeLine === 7,
    text: 'The right child points to the left child of the next parent. When the parent has no next node, the right child keeps a null pointer.',
  },
  {
    id: 'advance',
    title: 'Walk along the level',
    match: frame => frame.activeLine === 8,
    text: 'The inner loop moves to node.next. When that pointer is null, the level has been fully linked.',
  },
  {
    id: 'move-down',
    title: 'Move to the next level',
    match: frame => frame.activeLine === 9,
    text: 'The leftmost node moves to its left child, which is the first node of the level below.',
  },
  {
    id: 'done',
    title: 'Every level is linked',
    match: frame => frame.phase === 'done',
    text: 'The outer loop stops when the leftmost node has no left child. Every node now points to its right neighbour, and the last node on each level points to null.',
  },
]

const SCENE_BY_ID = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))

// Narration = what the line does here (message) plus why it matters for this input (why).
export function getLearningSteps({ scene, run }) {
  const definition = SCENE_BY_ID[scene.id]
  if (!definition) return []
  if (!run) return [{ title: scene.title, narration: definition.text }]
  const frames = run.frames.filter(definition.match)
  if (!frames.length) return [{ title: scene.title, narration: `${definition.text} This step does not run for the current input.` }]
  return frames.map(frame => ({
    title: scene.title,
    narration: [frame.message, frame.why].filter(Boolean).join(' '),
    frame,
  }))
}

// The tree drawn level by level. Each node shows its value and the value of its next pointer.
function TreeDiagram({ frame }) {
  const { values, nxt, leftmost, node, changed } = frame
  const levels = []
  for (let start = 0, size = 1; start < values.length; start += size, size *= 2) {
    levels.push(range(start, Math.min(start + size, values.length)))
  }
  if (!levels.length) return <p><em>The tree is empty, so there are no nodes to link.</em></p>
  return <div aria-label="Tree with next pointers" style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '8px 0' }}>
    {levels.map((ids, depth) => <div key={depth} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <small>level {depth}</small>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
        {ids.map(id => {
          const current = id === node
          const isChanged = id === changed
          const isLeftmost = id === leftmost
          const hot = current || isChanged
          const next = nxt[id]
          return <span key={id} style={{
            display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 66, padding: '5px 8px',
            borderRadius: 6, fontFamily: 'monospace', border: isLeftmost ? '1px dashed #8b5cf6' : '1px solid var(--border)',
            background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
            boxShadow: isChanged ? '0 0 0 2px #22c55e' : 'none',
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

export default function LearningScenes({ scene, run, beat }) {
  const definition = SCENE_BY_ID[scene.id]
  const text = definition?.text ?? scene.description ?? ''
  if (!run) return <p>{text}</p>
  const frame = beat?.frame ?? (definition ? run.frames.find(definition.match) : null)
  if (!frame) return <p>{text} This step does not run for the current input.</p>
  return <section aria-label={scene.title}>
    <p>{frame.message}</p>
    <TreeDiagram frame={frame} />
    <Comparison compare={frame.compare} />
    {frame.why && <p>{frame.why}</p>}
  </section>
}
