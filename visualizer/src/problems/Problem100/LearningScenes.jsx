// Guided-story scenes for Same Tree. Each scene is one line of the pseudocode, and it draws every
// frame the run produces on that line, using the tree snapshots stored in those frames.
import { buildTrace, parseInput } from './algorithm.js'

// The scene ids match the pseudocode lines in code (line 1 is the header).
const LINE_SCENES = [
  { id: 'line-1-start', line: 1, title: 'Start the walk from both roots' },
  { id: 'line-2-both-empty', line: 2, title: 'Are both positions empty?' },
  { id: 'line-3-one-empty', line: 3, title: 'Is exactly one position empty?' },
  { id: 'line-4-values', line: 4, title: 'Do the values differ?' },
  { id: 'line-5-left', line: 5, title: 'Check the left children' },
  { id: 'line-6-right', line: 6, title: 'Check the right children' },
  { id: 'line-7-return', line: 7, title: 'Return the combined answer' },
]

const SCENE_BY_ID = Object.fromEntries(LINE_SCENES.map(scene => [scene.id, scene]))

// Authored inputs (not taken from the problem statement). Used only when a run never reaches a line.
const FALLBACK_INPUT = '{"p":[4,2,5],"q":[4,2,6]}'
const FALLBACK_BY_LINE = {
  3: '{"p":[4,2],"q":[4,null,2]}',
}

// Narration for each line. Each one says what the line checks and what the call does with the answer.
export const SCENE_TEXT = {
  'line-1-start': 'Both walks begin at the roots, so each pair of positions is compared at the same moment. The first pair is the two root positions.',
  'line-2-both-empty': 'This line asks whether both positions are empty. If they are, nothing is left to compare here, so the call returns true.',
  'line-3-one-empty': 'This line asks whether exactly one position is empty. A filled position facing an empty one means the shapes differ, so the call returns false.',
  'line-4-values': 'Both positions hold nodes, so their values are compared. A different value at a matching position means the trees differ, and the call returns false.',
  'line-5-left': 'The values match, so the left children form the next pair. This call waits for that pair to report a boolean before it can continue.',
  'line-6-right': 'When the left result comes back, the right children are compared the same way. Both results are needed before this position can be decided.',
  'line-7-return': 'This line returns true only when both child results are true. The value returned by the first call, at the roots, is the answer to the problem.',
}

const SHAPES = { p: 'p', q: 'q' }

// Returns the frames that run on one pseudocode line. If the run never reaches that line, uses an authored input.
function framesFor(run, line) {
  const own = run.frames.filter(frame => frame.activeLine === line)
  if (own.length) return { frames: own, sampleInput: null }
  const fallback = buildTrace(parseInput(FALLBACK_BY_LINE[line] ?? FALLBACK_INPUT))
  return { frames: fallback.frames.filter(frame => frame.activeLine === line), sampleInput: FALLBACK_BY_LINE[line] ?? FALLBACK_INPUT }
}

const valueOf = (nodes, id) => {
  if (id === null || id === undefined) return null
  const node = nodes.find(item => item.id === id)
  return node ? node.val : null
}

const show = value => (value === null || value === undefined ? 'empty' : String(value))

// One tree, drawn from the snapshot in the frame. The active node is blue, a mismatch is red, a tentative match is green.
function TreeDrawing({ label, nodes, edges, positions, activeId, nodeStates }) {
  if (!nodes.length) return <figure style={{ margin: 0 }}><figcaption>{label}: empty tree</figcaption></figure>
  const xs = [...positions.values()].map(pos => pos.x)
  const ys = [...positions.values()].map(pos => pos.y)
  const width = Math.max(...xs) + 40
  const height = Math.max(...ys) + 40
  return <figure style={{ margin: 0 }}>
    <svg role="img" aria-label={`Tree ${label}`} width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
      <g fill="none" stroke="currentColor" opacity=".5">
        {edges.map(edge => {
          const from = positions.get(edge.fromId)
          const to = positions.get(edge.toId)
          return <line key={`${edge.fromId}-${edge.toId}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
        })}
      </g>
      {nodes.map(node => {
        const pos = positions.get(node.id)
        const state = nodeStates?.[node.id]
        const active = node.id === activeId
        const fill = active ? 'var(--primary)' : state === 'mismatch' ? '#c0392b' : state === 'match' ? '#2e7d32' : 'var(--surface)'
        const textFill = active || state ? '#fff' : 'currentColor'
        return <g key={node.id}>
          <circle cx={pos.x} cy={pos.y} r="16" fill={fill} stroke="currentColor" strokeWidth="1.5" />
          <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="12" fill={textFill}>{node.val}</text>
        </g>
      })}
    </svg>
    <figcaption>{label}</figcaption>
  </figure>
}

// Both trees for one frame, side by side, with the compared positions highlighted.
function PairDrawing({ frame }) {
  return <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {Object.keys(SHAPES).map(key => {
      const isP = key === 'p'
      return <TreeDrawing key={key} label={key}
        nodes={isP ? frame.pNodes : frame.qNodes}
        edges={isP ? frame.pEdges : frame.qEdges}
        positions={isP ? frame.pPositions : frame.qPositions}
        activeId={isP ? frame.activePId : frame.activeQId}
        nodeStates={frame.nodeStates} />
    })}
  </div>
}

// One frame of the line: what is compared, what the call does next, and the value it returns, if any.
function FrameBeat({ frame }) {
  const pVal = valueOf(frame.pNodes, frame.activePId)
  const qVal = valueOf(frame.qNodes, frame.activeQId)
  return <li>
    <p><strong>{frame.message}</strong></p>
    {frame.phase !== 'done' && <p>Current positions: p = {show(pVal)}, q = {show(qVal)}.</p>}
    <PairDrawing frame={frame} />
    {frame.kind === 'call' && <p>Next pair ({frame.side}): p = {show(valueOf(frame.pNodes, frame.childP))}, q = {show(valueOf(frame.qNodes, frame.childQ))}.</p>}
    {frame.compare && <p>{frame.compare.left.label} = {show(frame.compare.left.value)}, {frame.compare.right.label} = {show(frame.compare.right.value)}: {frame.compare.verdict}</p>}
    {frame.returned !== null && frame.returned !== undefined && <p>Boolean: <output>{String(frame.returned)}</output></p>}
    {frame.why && <p>{frame.why}</p>}
  </li>
}

export function getLearningSteps({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info || !run) return []
  const { frames } = framesFor(run, info.line)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[info.id]} ${frame.explanation}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const info = SCENE_BY_ID[scene.id]
  if (!info) return <p>{scene.title}</p>
  if (!run) return <p>No valid input.</p>
  const { frames, sampleInput } = framesFor(run, info.line)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[info.id]}</p>
    {sampleInput && <p><em>This input never reaches this line, so the example below uses an authored input: {sampleInput}.</em></p>}
    <ol>{frames.map((frame, index) => <FrameBeat key={index} frame={frame} />)}</ol>
  </>
}

export { LINE_SCENES }
