// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses,
// except the two edge scenes, which use fixed authored inputs so the edge case is always visible.
import { buildTrace } from './algorithm.js'

const SAMPLE_TREE = [5, 3, 8, 1, 4, null, 9]
const EMPTY_EDGE_TREE = []
const NEGATIVE_EDGE_TREE = [-3, -1, -2]

const SCENE_TEXT = {
  'tree-layout': 'The input is a heap-style array: the children of position i sit at 2i+1 and 2i+2, and null marks a missing node. Drawing it as a tree shows which values share a row, and the answer groups values by row.',
  'start-root': 'The queue begins with the root only, and the result list is empty. The queue always holds the nodes of the row about to be processed, so it starts with the top row.',
  'row-start': 'A row begins by reading the queue size. Only those nodes belong to this row; children added while the row runs wait for the next one. levelMax starts empty, so the first value in the row replaces it.',
  'visit-max': 'Each dequeued node is compared with levelMax, and the larger value is kept. The comparison repeats for every node in the row, so the row ends holding its largest value.',
  'enqueue-children': 'After a node is checked, its children that exist are queued at the back. They sit one row lower, so they are processed only after the current row is finished.',
  'record-row': 'The row loop stops after the fixed number of nodes, so every node in the row has been visited. levelMax is final and is appended to the result.',
  'done': 'The queue is empty, so no row is left. The result holds one maximum per row, from the top row down.',
  'edge-empty': 'An empty array has no root, so the early return gives an empty list and the row loop never starts.',
  'edge-negative': 'levelMax starts as an empty value rather than zero, so negative numbers are compared correctly. A row of negative values keeps its largest negative value, here -1 rather than -2.',
}

export const SCENES = [
  { id: 'tree-layout', title: 'Heap array as a tree' },
  { id: 'start-root', title: 'Queue the root' },
  { id: 'row-start', title: 'Start a row' },
  { id: 'visit-max', title: 'Fold each node into the row maximum' },
  { id: 'enqueue-children', title: 'Children wait for the next row' },
  { id: 'record-row', title: 'Record the finished row' },
  { id: 'done', title: 'Return one maximum per row' },
  { id: 'edge-empty', title: 'Edge: empty tree' },
  { id: 'edge-negative', title: 'Edge: all values negative' },
]

// Frame tests for each scene. The first matching frame of the run is drawn.
const FRAME_TESTS = {
  'start-root': [f => f.phase === 'init' && f.activeLine === 3],
  'row-start': [f => f.phase === 'level' && f.activeLine === 4 && f.depth === 1, f => f.phase === 'level' && f.activeLine === 4],
  'visit-max': [f => f.phase === 'visit' && f.activeLine === 8 && f.compare, f => f.phase === 'visit' && f.activeLine === 8],
  'enqueue-children': [f => f.phase === 'visit' && f.activeLine === 9, f => f.phase === 'visit' && f.activeLine === 10],
  'record-row': [f => f.phase === 'record' && f.depth === 1, f => f.phase === 'record'],
  'done': [f => f.phase === 'done' && f.activeLine === 12],
}

// Edge scenes always use their own fixed input.
const EDGE_INPUTS = {
  'edge-empty': { tree: EMPTY_EDGE_TREE, test: f => f.activeLine === 2 },
  'edge-negative': { tree: NEGATIVE_EDGE_TREE, test: f => f.phase === 'visit' && f.activeLine === 8 && f.compare && f.depth === 1 },
}

function pickRun(run, sceneId) {
  const tests = FRAME_TESTS[sceneId] ?? []
  for (const test of tests) {
    const frame = run?.frames.find(test)
    if (frame) return { tree: run.tree, frame }
  }
  // The user's run may not reach this moment, so an authored sample run stands in.
  const sample = buildTrace(SAMPLE_TREE)
  for (const test of tests) {
    const frame = sample.frames.find(test)
    if (frame) return { tree: SAMPLE_TREE, frame, sample: true }
  }
  return { tree: SAMPLE_TREE, frame: null }
}

function pickEdge(sceneId) {
  const { tree, test } = EDGE_INPUTS[sceneId]
  const built = buildTrace(tree)
  return { tree, frame: built.frames.find(test) ?? built.frames[built.frames.length - 1] }
}

function reachableIndices(arr) {
  const present = new Set()
  if (arr.length === 0 || arr[0] === null) return present
  const stack = [0]
  while (stack.length) {
    const index = stack.pop()
    present.add(index)
    for (const child of [2 * index + 1, 2 * index + 2]) {
      if (child < arr.length && arr[child] !== null) stack.push(child)
    }
  }
  return present
}

function layout(index) {
  const depth = Math.floor(Math.log2(index + 1))
  const offset = index + 1 - 2 ** depth
  return { depth, x: (offset + 0.5) / 2 ** depth, y: depth }
}

const NODE_COLORS = {
  current: { fill: '#fbcfe8', stroke: '#db2777' },
  visited: { fill: '#fce7f3', stroke: '#f472b6' },
  queued: { fill: '#e0f2fe', stroke: '#0284c7' },
  idle: { fill: 'var(--surface2)', stroke: 'var(--border)' },
}

// Draws the tree with the queue state of one frame. With no frame, the tree is drawn plainly.
function TreeFrame({ tree, frame }) {
  const present = reachableIndices(tree)
  if (present.size === 0) return <p><em>The tree is empty, so there are no nodes to draw.</em></p>
  const maxDepth = Math.max(...[...present].map(index => layout(index).depth))
  const width = 480
  const height = 60 + maxDepth * 70
  const position = index => {
    const { x, y } = layout(index)
    return { cx: 30 + x * (width - 60), cy: 30 + y * 70 }
  }
  const queued = new Set(frame?.queue ?? [])
  const visited = new Set(frame?.levelNodes ?? [])
  const colorFor = index => {
    if (frame?.current === index) return NODE_COLORS.current
    if (visited.has(index)) return NODE_COLORS.visited
    if (queued.has(index)) return NODE_COLORS.queued
    return NODE_COLORS.idle
  }
  return <figure aria-label="Binary tree" style={{ margin: '8px 0' }}>
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label="Binary tree with queue state">
      {[...present].filter(index => index > 0).map(index => {
        const a = position(Math.floor((index - 1) / 2))
        const b = position(index)
        return <line key={`e-${index}`} x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy} stroke="var(--border)" strokeWidth="2" />
      })}
      {[...present].map(index => {
        const { cx, cy } = position(index)
        const { fill, stroke } = colorFor(index)
        const current = frame?.current === index
        return <g key={`n-${index}`}>
          <circle cx={cx} cy={cy} r={current ? 24 : 21} fill={fill} stroke={stroke} strokeWidth={current ? 3 : 2} />
          <text x={cx} y={cy} textAnchor="middle" dy="0.35em" fontFamily="monospace" fontSize="13" fontWeight="700" fill="#111827">{tree[index]}</text>
          <text x={cx} y={cy + 34} textAnchor="middle" fontSize="10" fill="#4b5563">[{index}]</text>
        </g>
      })}
    </svg>
    <figcaption>Pink outline: current node. Light pink: visited in this row. Blue: queued.</figcaption>
  </figure>
}

function QueueState({ tree, frame }) {
  if (!frame) return null
  const queueText = frame.queue.length === 0 ? 'empty' : frame.queue.map(index => tree[index]).join(', ')
  const rowText = frame.levelNodes.length === 0 ? 'no nodes visited yet' : frame.levelNodes.map(index => tree[index]).join(', ')
  return <div aria-label="Queue state" style={{ fontFamily: 'monospace', fontSize: 13 }}>
    <p>Queue (front first): {queueText}</p>
    <p>Row {frame.depth} visited: {rowText}</p>
    <p>levelMax = {frame.levelMax === null ? 'no value yet' : frame.levelMax}</p>
    <p>Row maxima so far: [{frame.maxValues.join(', ')}]</p>
  </div>
}

function CompareState({ frame }) {
  if (!frame?.compare) return null
  return <p aria-label="Comparison"><output>{frame.compare.left.value}</output> {frame.compare.op} <output>{frame.compare.right.value}</output>? {frame.compare.verdict}</p>
}

function Visual({ sceneId, run }) {
  if (sceneId === 'tree-layout') {
    const tree = run?.tree ?? SAMPLE_TREE
    return <TreeFrame tree={tree} frame={null} />
  }
  if (sceneId.startsWith('edge-')) {
    const { tree, frame } = pickEdge(sceneId)
    return <>
      <TreeFrame tree={tree} frame={frame} />
      <QueueState tree={tree} frame={frame} />
      <CompareState frame={frame} />
    </>
  }
  const { tree, frame, sample } = pickRun(run, sceneId)
  return <>
    {sample && <p><em>Your input does not reach this step, so an authored sample tree is shown.</em></p>}
    <TreeFrame tree={tree} frame={frame} />
    <QueueState tree={tree} frame={frame} />
    <CompareState frame={frame} />
  </>
}

// One step per scene. The narration pairs the scene text with the reason from the matching frame, when there is one.
export function getLearningSteps({ scene, run }) {
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  if (scene.id === 'tree-layout' && !run) return []
  if (scene.id.startsWith('edge-') || !run) return [{ title: scene.title, narration: text }]
  const { frame } = pickRun(run, scene.id)
  return [{ title: scene.title, narration: frame?.why ? `${text} ${frame.why}` : text, frame }]
}

export default function LearningScenes({ scene, run }) {
  return <section aria-label={scene.title} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
    <Visual sceneId={scene.id} run={run} />
  </section>
}
