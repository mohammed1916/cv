// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-turn': frame => frame.phase === 'vertex',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-set': frame => frame.phase === 'set',
  'impl-match': frame => frame.phase === 'match',
  'impl-mismatch': frame => frame.phase === 'mismatch',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with the sign unset, because no real turn has been seen yet.',
  'impl-turn': 'At each vertex, take the two edges that meet there and compute their cross product. Its sign is the direction of the turn.',
  'impl-skip': 'A zero cross product means the two edges are straight. That is not a turn, so the loop skips it.',
  'impl-set': 'The first non-zero turn fixes the sign that every later turn must match.',
  'impl-match': 'This turn has the expected sign, so the polygon is still possibly convex.',
  'impl-mismatch': 'This turn goes the other way, so the loop returns false.',
  'impl-done': 'Every vertex has been checked and no turn disagreed, so the loop returns true.',
}

// Narration for the concept scenes. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is the list of vertices in the order you walk around the boundary. The output is true when the polygon is convex and false otherwise.',
  'expected-answer': 'A polygon is convex when it turns in one direction only. Walking the boundary, every real turn must be a left turn, or every real turn must be a right turn.',
  'req-turn-sign': 'At each vertex, the two edges that meet there give a turn. The cross product of those two edges is positive for one turn direction and negative for the other.',
  'req-collinear': 'When three neighbouring vertices lie on one straight line, the cross product is zero. That is a straight continuation, not a reversed turn, so it does not break convexity.',
  'edge-triangle': 'A triangle is always convex. Every vertex gives a turn with the same sign, so the loop finishes with true.',
  'edge-concave': 'In this shape, one vertex is pushed inwards. Its turn points the other way, so the loop stops at that vertex and returns false.',
  'edge-collinear': 'Here two vertices lie in the middle of straight sides. Their cross products are zero and are skipped, and the remaining turns all agree, so the answer is true.',
  'intuition-cross': 'The cross product of two consecutive edges measures how far and which way the path bends. One number per vertex is enough to decide the direction of the bend.',
  'chosen-strategy': 'The loop checks each vertex once, using one cross product per vertex. It keeps only the sign seen so far, so the time is O(n) and the extra space is O(1).',
}

// Authored sample inputs for the concept scenes. Each one is an original example.
const SAMPLE_INPUT = {
  'edge-triangle': '[[1,1],[7,2],[3,8]]',
  'edge-concave': '[[0,0],[6,0],[6,6],[3,2],[0,6]]',
  'edge-collinear': '[[0,0],[2,0],[4,0],[4,4],[0,4]]',
}

const SIZE = 240
const PAD = 22

// Maps polygon coordinates into the square, flipping y so the drawing uses the usual orientation.
function makeProjector(points) {
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const minX = Math.min(...xs)
  const minY = Math.min(...ys)
  const span = Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY, 1)
  const scale = (SIZE - 2 * PAD) / span
  return ([x, y]) => [PAD + (x - minX) * scale, SIZE - PAD - (y - minY) * scale]
}

// Draws the polygon, and when a turn is given, highlights the two edges that meet at that vertex.
function PolygonFigure({ points, turn, label }) {
  const project = makeProjector(points)
  const projected = points.map(project)
  const polygon = projected.map(([x, y]) => `${x},${y}`).join(' ')
  const edge = (a, b, className) => <line x1={projected[a][0]} y1={projected[a][1]} x2={projected[b][0]} y2={projected[b][1]} className={className} />
  return <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={label} style={{ width: 'min(100%,260px)', height: 'auto', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6 }}>
    <polygon points={polygon} style={{ fill: 'rgba(14,165,233,.12)', stroke: '#0284c7', strokeWidth: 2 }} />
    {turn && <>
      {edge(turn.prev, turn.vertex, 'learning-edge-in')}
      {edge(turn.vertex, turn.next, 'learning-edge-out')}
    </>}
    {projected.map(([x, y], index) => {
      const current = turn && index === turn.vertex
      const participant = turn && (index === turn.prev || index === turn.next)
      return <g key={index}>
        <circle cx={x} cy={y} r={current ? 7 : 5} fill={current ? '#dc2626' : participant ? '#f59e0b' : '#64748b'} />
        <text x={x + 8} y={y - 8} style={{ fontSize: 11, fontFamily: 'monospace', fill: 'var(--text)' }}>{index}</text>
      </g>
    })}
    <style>{`.learning-edge-in{stroke:#f59e0b;stroke-width:3}.learning-edge-out{stroke:#dc2626;stroke-width:3}`}</style>
  </svg>
}

const signWord = value => (value > 0 ? 'left turn (+)' : 'right turn (-)')

// Shows one frame: the polygon, the two edges at the vertex, and the cross product compared with zero.
function TurnFrame({ points, frame }) {
  const sign = frame.cross === null || frame.cross === undefined ? null : frame.cross
  return <section aria-label="Turn at a vertex" style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
    <PolygonFigure points={points} turn={frame.vertex === null || frame.vertex === undefined ? null : { prev: frame.prev, vertex: frame.vertex, next: frame.next }} label={`Polygon, turn at vertex ${frame.vertex}`} />
    {sign !== null && <p>Cross product at vertex {frame.vertex}: <output>{sign}</output>, which is {sign === 0 ? 'zero, so the edges are straight' : signWord(sign)}.</p>}
    <p role="status">{frame.message}</p>
  </section>
}

// Walks the frames of the run that match one implementation decision.
function ImplementationScene({ id, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {frames.map((frame, index) => <li key={index}>
        {frame.vertex === null || frame.vertex === undefined
          ? <>
            <PolygonFigure points={frame.points} label="Polygon in boundary order" />
            <p role="status">{frame.message}</p>
          </>
          : <TurnFrame points={frame.points} frame={frame} />}
      </li>)}
    </ol>
  </>
}

// Concept scenes show a fixed sample polygon, with its own run, so the idea is visible without a frame.
function SampleScene({ id, run }) {
  const input = SAMPLE_INPUT[id]
  const sample = input ? buildTrace(parseInput(input)) : run
  const turn = sample.frames.find(frame => frame.phase === 'vertex' && frame.cross !== 0) ?? sample.frames.find(frame => frame.vertex !== null && frame.vertex !== undefined)
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <PolygonFigure points={sample.input} turn={turn ? { prev: turn.prev, vertex: turn.vertex, next: turn.next } : null} label={`Sample polygon for ${id}`} />
    <p>Result for this sample: <output>{String(sample.result)}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationScene id={id} run={run} />

  if (SCENE_TEXT[id]) return <SampleScene id={id} run={run} />

  return <p>{scene.description || 'This operation is not needed for the current input.'}</p>
}

// Narration for every scene. Implementation scenes use one beat per matching frame, so the text matches the drawing.
export function getLearningSteps({ scene, run }) {
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
