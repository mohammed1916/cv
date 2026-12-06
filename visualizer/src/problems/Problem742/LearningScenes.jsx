// Guided-story scenes for finding the closest leaf to a target node. Every picture comes from a frame of
// buildTrace: the dequeued node, its distance, the seen set and the queue match the solver step for step.
import { buildTrace } from './algorithm.js'
import { layoutTree } from '../../components/shared/treeLayout.js'

// This folder has no storyGuide.json, so the scene ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What "closest leaf" means' },
  { id: 'intuition-graph', title: 'Turn the tree into a graph' },
  { id: 'bfs-start', title: 'Seed the queue with the target' },
  { id: 'bfs-expand', title: 'Expand one ring at a time' },
  { id: 'found-leaf', title: 'The first leaf dequeued wins' },
  { id: 'edge-target-is-leaf', title: 'The target is already a leaf' },
  { id: 'edge-go-up', title: 'The nearest leaf is above the target' },
  { id: 'edge-single-node', title: 'A tree with one node' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'We are handed a binary tree with distinct values and the value of one node in it, the target. A leaf is a node with no children. Among all leaves, we want the one that needs the fewest edge hops to reach from the target, where a hop may go down to a child or up to a parent. If several leaves tie, any of them is acceptable.',
  'intuition-graph': 'Reason first: a plain downward walk from the target only sees leaves inside its own subtree, but the nearest leaf may sit in a sibling branch, reached by climbing first. Recording each node\'s parent lets us step upward as easily as downward, so the tree behaves like an undirected graph. Breadth-first search on that graph visits nodes in order of their hop distance from the target, so the very first leaf it removes from the queue is a closest one.',
}

// Authored edge inputs (not from the problem statement). Each expected answer is checked against the solver.
const EDGE_CASES = {
  'edge-target-is-leaf': { input: { arr: [10, 4, 12], k: 4 }, result: 4 },
  'edge-go-up': { input: { arr: [8, 3, 9, 5, null, null, null, 6, null, 2], k: 3 }, result: 9 },
  'edge-single-node': { input: { arr: [7], k: 7 }, result: 7 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
const list = values => values.length ? values.join(', ') : 'nothing'

function narrate(frame, run) {
  const k = run?.input?.k ?? frame.nodeValue
  if (frame.phase === 'start') return `Before searching, every node gets a link to its parent. The queue starts holding only the target ${frame.nodeValue}, at distance 0, and it is marked seen so it is never queued twice.`
  if (frame.phase === 'expand') {
    const added = frame.addedValues.length
    return `We remove ${frame.nodeValue} from the front of the queue; it is ${plural(frame.distance, 'hop')} from ${k}. It has a child, so it is not a leaf. Its children and its parent are its neighbours; ${added ? `the unseen ones (${list(frame.addedValues)}) are marked seen and appended at distance ${frame.distance + 1}` : 'all of them were already seen, so nothing new is queued'}. The queue is now [${frame.queue.join(', ')}].`
  }
  return `We remove ${frame.nodeValue} from the queue and it has no children, so it is a leaf. It is ${plural(frame.distance, 'hop')} from ${k}. Because the queue hands out nodes in non-decreasing distance, no leaf can be closer, so ${frame.nodeValue} is returned${frame.queue.length ? ` even though [${frame.queue.join(', ')}] are still waiting` : ''}.`
}

function beatsFor(frames, title, run) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, result } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== result) throw new Error(`Edge scene ${id} expects ${result}, solver gives ${trace.result}`)
    return beatsFor(trace.frames, title, trace).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'bfs-start') return beatsFor(frames.filter(f => f.phase === 'start'), title, run)
  if (id === 'bfs-expand') return beatsFor(frames.filter(f => f.phase === 'expand'), title, run)
  if (id === 'found-leaf') return beatsFor(frames.filter(f => f.phase === 'found'), title, run)
  // Unknown scene id: show the whole search so the scene is never empty.
  return beatsFor(frames, title, run)
}

// Colour by search status: the dequeued node, the answer leaf, queued (seen, still waiting), done, untouched.
function TreePicture({ root, frame, target }) {
  const { positions, edges, width, height, radius } = layoutTree(root)
  const seen = new Set(frame.visited)
  const queued = new Set(frame.queue)
  const pos = id => positions.get(id)
  return <svg role="img" aria-label="Binary tree coloured by breadth-first search status" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {edges.map(({ from, to }) => {
      const p = pos(from)
      const q = pos(to)
      const both = seen.has(from) && seen.has(to)
      return <line key={`${from}-${to}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y}
        stroke={both ? 'var(--primary, #15803d)' : 'currentColor'} strokeWidth={both ? 2.5 : 1.5} opacity={both ? 0.9 : 0.4} />
    })}
    {[...positions.entries()].map(([id, p]) => {
      const value = p.node.value
      const current = frame.node === id
      const found = current && frame.phase === 'found'
      const waiting = !current && seen.has(id) && queued.has(value)
      const done = !current && seen.has(id) && !queued.has(value)
      const fill = found ? '#15803d' : current ? 'var(--primary, #0891b2)' : waiting ? '#fde68a' : done ? '#d1d5db' : 'var(--surface, #fff)'
      const text = found || current ? '#fff' : '#111'
      return <g key={id}>
        <circle cx={p.x} cy={p.y} r={radius} fill={fill} stroke="currentColor" strokeWidth={value === target ? 3 : 1.5}
          strokeDasharray={!seen.has(id) ? '3 3' : undefined} />
        <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11" fill={text}>{value}</text>
      </g>
    })}
  </svg>
}

function BeatView({ beat, run }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <TreePicture root={run.root} frame={frame} target={run.input.k} />
    <p>
      Dequeued <output>{frame.nodeValue}</output> at distance <output>{frame.distance}</output>
      {frame.phase === 'expand' && <> — queued {list(frame.addedValues)}</>}
    </p>
    <p aria-label="Queue">Queue: [{frame.queue.join(', ')}]</p>
    <p>{beat.narration}</p>
  </li>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  if (!beats.length) return <p>{run ? 'This step does not occur for the current input.' : 'No valid input.'}</p>
  const pictured = beats.filter(beat => beat.frame)
  if (!pictured.length) return <>{beats.map((beat, index) => <p key={index}>{beat.narration}</p>)}</>
  return <>
    <h3>{beats[0].title}</h3>
    {beats[0].run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <p><small>Blue: just dequeued. Yellow: queued. Grey: finished. Green: the answer. Thick ring: the target.</small></p>
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={beat.run ?? run} />)}</ol>
  </>
}
