// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames of one phase from algorithm.js, so the picture matches the code line.

const SCENES = [
  { id: 'input-output', title: 'Input and result', text: 'The level-order digits build one tree. The answer is the total of every number read from the root down to a leaf.' },
  { id: 'setup', title: 'Start at the root', phases: ['init'], text: 'The walk starts at the root with an empty running number of 0.' },
  { id: 'extend', title: 'Extend the number', phases: ['compute'], text: 'Each node turns the running number into previous × 10 + its digit, so the digits so far shift one place left.' },
  { id: 'empty-child', title: 'Empty child', phases: ['null'], text: 'A missing child returns 0, so it adds nothing to the total.' },
  { id: 'leaf', title: 'Finish a number', phases: ['leaf'], text: 'A node with no children ends its path. Its number joins the total.' },
  { id: 'split', title: 'Pass down to each child', phases: ['recurse-left', 'recurse-right'], text: 'An internal node passes its running number to the left child first, then to the right child.' },
  { id: 'combine', title: 'Combine the branches', phases: ['combine'], text: 'After both children return, the node returns the sum of the two results to its caller.' },
  { id: 'finish', title: 'Final total', phases: ['done'], text: 'Every root-to-leaf number has been counted, so the total is final.' },
]

const framesFor = (run, scene) => {
  if (!run || !Array.isArray(run.frames)) return []
  if (!scene.phases) return []
  return run.frames.filter(frame => scene.phases.includes(frame.phase))
}

// Nested list drawn from the tree. Nodes on the current path are shaded; the node being visited is outlined.
function TreeView({ node, frame }) {
  if (!node) return null
  const onPath = Array.isArray(frame.currentPath) && frame.currentPath.includes(node.id)
  const here = frame.nodeId === node.id
  const style = {
    display: 'inline-block', minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px',
    borderRadius: 6, border: here ? '2px solid var(--primary)' : '1px solid var(--border)',
    background: onPath ? 'var(--primary)' : 'var(--surface)',
    color: onPath ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: here ? 700 : 400,
  }
  const kids = [node.left, node.right].filter(Boolean)
  return <li>
    <span style={style} aria-label={`Node ${node.val}`}>{node.val}</span>
    {kids.length > 0 && <ul style={{ listStyle: 'none', display: 'flex', gap: 16, justifyContent: 'center', margin: 0, padding: 0 }}>
      {kids.map(child => <TreeView key={child.id} node={child} frame={frame} />)}
    </ul>}
  </li>
}

function TreeFigure({ run, frame }) {
  return <figure aria-label="Tree for this step" style={{ margin: '8px 0', overflowX: 'auto' }}>
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', justifyContent: 'center' }}>
      <TreeView node={run.tree} frame={frame} />
    </ul>
  </figure>
}

function CompletedPaths({ frame }) {
  const paths = frame.completedPaths ?? []
  if (!paths.length) return <p>No root-to-leaf number is finished yet.</p>
  return <ul>
    {paths.map((p, i) => <li key={i}>{p.pathString} = <output>{p.value}</output></li>)}
  </ul>
}

// One frame of a phase: the tree, the line's reason, the arithmetic, and the running total.
function FrameCard({ run, frame }) {
  return <section aria-label="Step detail" style={{ margin: '12px 0' }}>
    <TreeFigure run={run} frame={frame} />
    <p>{frame.why}</p>
    {frame.calculation && <p><code>{frame.calculation}</code></p>}
    <p>Running total: <output>{frame.accumulatedSum ?? 0}</output></p>
    <CompletedPaths frame={frame} />
  </section>
}

function InputOutput({ run }) {
  const first = run.frames?.[0]
  return <>
    {first && <TreeFigure run={run} frame={{ ...first, currentPath: [] , nodeId: null }} />}
    <p>Digits read level by level: <code>{JSON.stringify(run.input?.root)}</code></p>
    <p>Result for the current input: <output>{run.totalSum ?? run.result}</output></p>
  </>
}

export const LEARNING_SCENES = SCENES

// Scene list for the walkthrough. Each frame of a phase becomes one narrated step.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') return [{ title: scene.title, narration: scene.text }]
  const frames = framesFor(run, scene)
  return frames.map(frame => ({ title: scene.title, narration: frame.message ?? scene.text, frame }))
}

export default function LearningScenes({ scene, run }) {
  const spec = SCENES.find(item => item.id === scene.id)
  if (!spec) return <p>{scene.title}</p>
  if (spec.id === 'input-output') return <>
    <p>{spec.text}</p>
    <InputOutput run={run} />
  </>
  const frames = framesFor(run, spec)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{spec.text}</p>
    {frames.map((frame, index) => <FrameCard key={index} run={run} frame={frame} />)}
  </>
}
