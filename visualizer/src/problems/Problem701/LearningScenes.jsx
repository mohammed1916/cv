// Guided-story scenes for inserting into a binary search tree. Every picture comes from a frame of
// buildTrace: the highlighted node, the comparison, the walked path and the new leaf match the solver.
import { buildTrace } from './algorithm.js'
import { layoutTree } from '../../components/shared/treeLayout.js'

// storyGuide.json lists phases only, so the scene ids are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What insertion must keep true' },
  { id: 'intuition-search-path', title: 'Insertion follows the search path' },
  { id: 'walk-start', title: 'Start at the root' },
  { id: 'walk-compare', title: 'Compare and step down' },
  { id: 'attach-leaf', title: 'Attach at the empty slot' },
  { id: 'done', title: 'Return the same root' },
  { id: 'edge-new-min', title: 'A new smallest value' },
  { id: 'edge-new-max', title: 'A new largest value' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'A binary search tree keeps every value in a left subtree below its ancestor and every value in a right subtree above it. We receive such a tree and one value that is not yet in it, and must add that value so the ordering rule still holds everywhere. Any valid placement is accepted; the simplest one adds the value as a brand-new leaf.',
  'intuition-search-path': 'Reason first: if we searched for the missing value, each comparison would send us left or right, and the search would fail at an empty child slot. That slot is exactly where the value would have to be for the search to succeed, and every ancestor on the way already agrees with the side we chose. So hanging the new node there keeps the order intact without moving any existing node. An empty tree is the one special case: the new node simply becomes the root.',
}

// Authored edge inputs (not from the problem statement). Each expected level order is checked against the solver.
const EDGE_CASES = {
  'edge-new-min': { input: { root: [30, 18, 44, 9, 25], val: 2 }, result: [30, 18, 44, 9, 25, 2] },
  'edge-new-max': { input: { root: [30, 18, 44, 9, 25], val: 61 }, result: [30, 18, 44, 9, 25, 61] },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function narrate(frame, run) {
  if (frame.phase === 'start') return `We keep a single pointer called node and set it to the root, which holds ${frame.nodeValue}. The value to insert is ${frame.val}. No node will be moved; the walk only decides where the new leaf hangs.`
  if (frame.phase === 'visit') {
    const side = frame.direction
    const reason = side === 'left' ? `${frame.val} is less than ${frame.nodeValue}, so it belongs somewhere in the left subtree` : `${frame.val} is greater than ${frame.nodeValue}, so it belongs somewhere in the right subtree`
    return `The pointer is at ${frame.nodeValue} (path so far has ${frame.path.length} node${frame.path.length === 1 ? '' : 's'}). ${reason}. Everything on the other side can be ignored from now on.`
  }
  if (frame.phase === 'insert') return `The ${frame.direction} child of ${frame.nodeValue} is empty, so the search would stop here. A new node holding ${frame.val} is created and linked as that ${frame.direction} child. It is a leaf, and every ancestor on the walked path already agrees with the side it sits on.`
  const steps = Math.max(0, frame.path.length - 1)
  return `The loop ends and the original root is returned; only one link changed. The walk took ${steps} downward step${steps === 1 ? '' : 's'}, which is bounded by the tree height. Reading the new tree level by level gives [${(frame.result ?? run?.result ?? []).join(', ')}].`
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
    if (JSON.stringify(trace.result) !== JSON.stringify(result)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(result)}, solver gives ${JSON.stringify(trace.result)}`)
    return beatsFor(trace.frames, title, trace).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'walk-start') return beatsFor(frames.filter(f => f.phase === 'start'), title, run)
  if (id === 'walk-compare') return beatsFor(frames.filter(f => f.phase === 'visit'), title, run)
  if (id === 'attach-leaf') return beatsFor(frames.filter(f => f.phase === 'insert'), title, run)
  if (id === 'done') return beatsFor(frames.filter(f => f.phase === 'done'), title, run)
  // Unknown scene id: show the whole walk so the scene is never empty.
  return beatsFor(frames, title, run)
}

// Draw run.root (the final tree). The new leaf is hidden until the frame that attaches it,
// and drawn as a dashed empty slot while the walk is still deciding.
function TreePicture({ root, frame }) {
  const { positions, edges, width, height, radius } = layoutTree(root)
  const newId = [...positions.values()].reduce((max, p) => Math.max(max, p.node.id), -1)
  const attached = frame && (frame.phase === 'insert' || frame.phase === 'done')
  const onPath = new Set(frame?.path ?? [])
  const pos = id => positions.get(id)
  return <svg role="img" aria-label="Binary search tree with the insertion path highlighted" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {edges.map(({ from, to }) => {
      const p = pos(from)
      const q = pos(to)
      const isNew = to === newId
      const hot = onPath.has(from) && onPath.has(to)
      return <line key={`${from}-${to}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y}
        stroke={hot ? 'var(--primary, #0891b2)' : 'currentColor'} strokeWidth={hot ? 3 : 1.5}
        strokeDasharray={isNew && !attached ? '4 4' : undefined} opacity={isNew && !attached ? 0.35 : hot ? 1 : 0.45} />
    })}
    {[...positions.entries()].map(([id, p]) => {
      const isNew = id === newId
      if (isNew && !attached) {
        return <g key={id}>
          <circle cx={p.x} cy={p.y} r={radius} fill="none" stroke="currentColor" strokeDasharray="4 4" opacity="0.45" />
          <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="10" opacity="0.6">?</text>
        </g>
      }
      const active = frame?.node === id && frame.phase !== 'done'
      const fill = isNew ? '#2e7d32' : active ? 'var(--primary, #0891b2)' : onPath.has(id) ? '#cfeef4' : 'var(--surface, #fff)'
      const text = isNew || active ? '#fff' : '#111'
      return <g key={id}>
        <circle cx={p.x} cy={p.y} r={radius} fill={fill} stroke="currentColor" strokeWidth="1.5" />
        <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="11" fill={text}>{p.node.value}</text>
      </g>
    })}
  </svg>
}

function BeatView({ beat, root }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <TreePicture root={root} frame={frame} />
    <p>Inserting <output>{frame.val}</output>{frame.phase === 'visit' && <> — compare with {frame.nodeValue}, go {frame.direction}</>}</p>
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
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} root={(beat.run ?? run).root} />)}</ol>
  </>
}
