// Guided-story scenes for Binary Tree Tilt. Each scene groups the trace frames that run on one kind of step
// (an empty child, a left recursion, a tilt comparison, and so on). Beats come from the real frames in algorithm.js.
import { buildTrace, parseInput } from './algorithm.js'
import { buildTree, computeLayout, buildEdges, collectNodes, TreeSVG } from '../../components/treeUtils'

const SCENES = [
  { id: 'tilt-start', title: 'Set the running total', phases: ['init', 'start'] },
  { id: 'tilt-empty', title: 'Meet an empty child', phases: ['null'] },
  { id: 'tilt-left', title: 'Collect the left sum', phases: ['left'] },
  { id: 'tilt-right', title: 'Collect the right sum', phases: ['right'] },
  { id: 'tilt-compare', title: 'Measure the lean', phases: ['tilt'] },
  { id: 'tilt-accumulate', title: 'Add the tilt to the total', phases: ['accumulate'] },
  { id: 'tilt-return', title: 'Pass the subtree sum up', phases: ['return'] },
  { id: 'tilt-done', title: 'Report the total', phases: ['done'] },
]

const SCENE_BY_ID = Object.fromEntries(SCENES.map(scene => [scene.id, scene]))

// Authored input (not taken from any problem statement). Used only when a run never reaches a scene's phase.
// [1,2,3] is the smallest tree that visits every kind of step.
const FALLBACK_INPUT = '[1,2,3]'

// Narration for each scene: what the recursion is doing at this point and why it matters for the total.
export const SCENE_TEXT = {
  'tilt-start': 'Before any node is visited, the running total of tilts is zero. The helper is then called on the root.',
  'tilt-empty': 'An empty child has no nodes below it, so its sum is zero and it leans in no direction. The helper returns zero to its parent straight away.',
  'tilt-left': 'A real node needs both child sums before its tilt is known. The left side is explored first, and the call waits for its sum.',
  'tilt-right': 'With the left sum in hand, the right side is explored the same way. Both sums must be ready before this node can be measured.',
  'tilt-compare': 'The tilt of a node is the absolute gap between its left and right sums. Direction does not matter, only how far apart they are.',
  'tilt-accumulate': 'The node tilt is added to the running total. The total only grows, so it always holds every tilt found so far.',
  'tilt-return': 'The node reports its whole subtree sum upward: its own value plus both child sums. The parent then uses that number as its own child sum.',
  'tilt-done': 'Every node has been visited once, and the total holds the tilt of every node in the tree.',
}

// Returns the frames for one scene. If the run never reaches that phase, uses the authored fallback input.
function framesFor(run, scene) {
  const own = run.frames.filter(frame => scene.phases.includes(frame.phase))
  if (own.length) return { frames: own, sampleInput: null }
  const fallback = buildTrace(parseInput(FALLBACK_INPUT))
  return { frames: fallback.frames.filter(frame => scene.phases.includes(frame.phase)), sampleInput: FALLBACK_INPUT }
}

// The tree drawn from run.input, with each node labelled by its completed sum and tilt (when known) for the frame.
function TreeSnapshot({ input, frame }) {
  const root = buildTree(input)
  const positions = computeLayout(root, 480, 70)
  const edges = buildEdges(root)
  const nodes = collectNodes(root)
  let maxY = 0
  positions.forEach(p => { maxY = Math.max(maxY, p.y) })
  const height = Math.max(120, maxY + 50)
  const R = 18
  return <div style={{ position: 'relative', width: 480, height, maxWidth: '100%', margin: '0 auto' }} role="img"
    aria-label={`Tree at this step, total tilt ${frame.total}`}>
    <TreeSVG edges={edges} positions={positions} canvasWidth={480} canvasHeight={height} />
    {nodes.map(node => {
      const p = positions.get(node.id)
      const done = frame.sums[node.id] !== undefined
      const current = frame.node === node.id
      return <div key={node.id} style={{
        position: 'absolute', left: p.x - R, top: p.y - R, width: R * 2, height: R * 2, boxSizing: 'border-box',
        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12,
        border: '2px solid #a78bfa', background: current ? '#fbbf24' : done ? '#ede9fe' : 'var(--surface2,#fff)', color: '#0f172a',
      }}>
        {node.val}
        {done && <small style={{ position: 'absolute', top: '100%', whiteSpace: 'nowrap', fontSize: 10, color: '#6d28d9' }}>
          sum {frame.sums[node.id]}{frame.tilts[node.id] !== undefined ? ` · tilt ${frame.tilts[node.id]}` : ''}
        </small>}
      </div>
    })}
  </div>
}

export function getLearningSteps({ scene, run }) {
  const info = SCENE_BY_ID[scene?.id]
  if (!info || !run) return []
  const { frames } = framesFor(run, info)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[info.id]} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const info = SCENE_BY_ID[scene?.id]
  if (!info) return <p>{scene?.title}</p>
  if (!run) return <p>No valid input.</p>
  const { frames, sampleInput } = framesFor(run, info)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    {sampleInput && <p><em>This input never reaches this step, so the example below uses an authored input: {sampleInput}.</em></p>}
    <ol>{frames.map((frame, index) => <li key={index}>
      <TreeSnapshot input={sampleInput ? parseInput(sampleInput) : run.input} frame={frame} />
      <p>{frame.message}</p>
      <p>Total tilt: <code>{frame.total}</code></p>
    </li>)}</ol>
  </>
}

export { SCENES as LEARNING_SCENES }
