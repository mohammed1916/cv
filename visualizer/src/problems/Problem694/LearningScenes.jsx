// Guided-story scenes for Number of Distinct Islands. Every picture is drawn from a frame of buildTrace,
// so the flooded island, its shape key and the table of shapes match the solver exactly.
import { buildTrace } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'Counting shapes, not islands' },
  { id: 'intuition-offsets', title: 'A shape is its cells measured from a corner' },
  { id: 'build-start', title: 'Start scanning the grid' },
  { id: 'build-island', title: 'Flood one island and file its shape' },
  { id: 'done', title: 'Return the number of shapes' },
  { id: 'edge-mirror', title: 'A mirror image is a new shape' },
  { id: 'edge-no-land', title: 'A grid with no land' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'The grid holds land cells (1) and water cells (0). Land cells that touch up, down, left or right join into one island. Two islands count as the same if one can be slid onto the other without turning or flipping it. We want how many different island shapes appear.',
  'intuition-offsets': 'Reason first: sliding an island changes every cell position by the same amount. If we subtract the island\'s smallest row and smallest column from each of its cells, any slid copy produces exactly the same list of offsets. Sorting that list and joining it into a string gives a key, and a set of keys counts each shape once.',
}

// Authored edge inputs (not from the problem statement). Each expected count is checked against the solver.
const EDGE_CASES = {
  'edge-mirror': { input: ['110', '100', '000', '011', '001'], answer: 2 },
  'edge-no-land': { input: ['000', '000'], answer: 0 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function startNarration() {
  return 'The set of shapes starts empty. We read the grid row by row, left to right. Water and land already absorbed into an earlier island are skipped; any other land cell is the first cell of a new island.'
}

// Narration for one island frame, built only from fields the trace records.
function islandNarration(frame) {
  const [r, c] = frame.cell
  const copies = frame.shapes.find(s => s.key === frame.key)?.count ?? 1
  const parts = [`Land at (${r}, ${c}) has not been visited, so a flood fill starts there and gathers ${frame.island.length} connected cell(s).`]
  parts.push(`Measured from the island's top-left corner, its cells give the key "${frame.key}".`)
  if (copies > 1) parts.push(`That key is already in the set (this is copy ${copies}), so the number of distinct shapes stays at ${frame.shapes.length}.`)
  else parts.push(`That key is new, so the set grows to ${frame.shapes.length} shape(s).`)
  return parts.join(' ')
}

function doneNarration(frame) {
  const islands = frame.shapes.reduce((sum, s) => sum + s.count, 0)
  if (!islands) return 'The scan found no land at all, so the set is still empty and the answer is 0.'
  return `Every land cell has been visited. The ${islands} island(s) fall into ${frame.result} distinct key(s), so the answer is ${frame.result}.`
}

function walkBeats(frames, title) {
  return frames.map(frame => ({
    title,
    narration: frame.phase === 'start' ? startNarration(frame) : frame.phase === 'island' ? islandNarration(frame) : doneNarration(frame),
    frame,
  }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return walkBeats(trace.frames, title).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  if (id === 'build-start') return walkBeats(frames.filter(f => f.phase === 'start'), title)
  if (id === 'build-island') return walkBeats(frames.filter(f => f.phase === 'island'), title)
  if (id === 'done') return walkBeats(frames.filter(f => f.phase === 'done'), title)
  // Unknown scene id: show the whole scan so the scene is never empty.
  return walkBeats(frames, title)
}

const SHAPE_COLORS = ['#0369a1', '#c2410c', '#15803d', '#7c3aed', '#be185d', '#a16207', '#0f766e', '#4d7c0f']

// Colour each island already filed by the shape it belongs to, using only the frames up to this one.
function ownerMap(frames, upTo) {
  const owner = new Map()
  const order = []
  for (const f of frames) {
    if (f === upTo) break
    if (f.phase !== 'island') continue
    if (!order.includes(f.key)) order.push(f.key)
    for (const [y, x] of f.island) owner.set(`${y},${x}`, order.indexOf(f.key))
  }
  if (upTo?.phase === 'island') {
    if (!order.includes(upTo.key)) order.push(upTo.key)
  }
  return { owner, order }
}

function GridPicture({ rows, frames, frame }) {
  const { owner, order } = ownerMap(frames, frame)
  const current = new Set((frame?.island ?? []).map(([y, x]) => `${y},${x}`))
  const size = rows[0].length > 15 || rows.length > 15 ? 14 : 26
  const width = rows[0].length * size
  const height = rows.length * size
  return <svg role="img" aria-label="Grid with islands coloured by shape" width={width + 2} height={height + 2} viewBox={`-1 -1 ${width + 2} ${height + 2}`} style={{ maxWidth: '100%' }}>
    {rows.flatMap((row, y) => row.split('').map((ch, x) => {
      const k = `${y},${x}`
      const isCurrent = current.has(k)
      const filed = owner.get(k)
      let fill = ch === '1' ? '#d6d3d1' : 'var(--surface, #fff)'
      if (filed !== undefined) fill = SHAPE_COLORS[filed % SHAPE_COLORS.length]
      if (isCurrent) fill = SHAPE_COLORS[order.indexOf(frame.key) % SHAPE_COLORS.length]
      const start = frame?.cell && frame.cell[0] === y && frame.cell[1] === x
      return <rect key={k} x={x * size} y={y * size} width={size} height={size} fill={fill}
        opacity={filed !== undefined && !isCurrent ? 0.45 : 1}
        stroke={start ? '#111' : 'currentColor'} strokeWidth={start ? 3 : 0.5} />
    }))}
  </svg>
}

// Draw the current island's shape on its own, shifted so its top-left corner sits at (0, 0).
function ShapePicture({ frame, color }) {
  if (!frame?.key) return null
  const cells = frame.key.split(' ').map(p => p.split(',').map(Number))
  const size = 18
  const h = Math.max(...cells.map(p => p[0])) + 1
  const w = Math.max(...cells.map(p => p[1])) + 1
  return <svg role="img" aria-label="Island shape shifted to the origin" width={w * size + 2} height={h * size + 2} viewBox={`-1 -1 ${w * size + 2} ${h * size + 2}`}>
    {cells.map(([y, x]) => <rect key={`${y},${x}`} x={x * size} y={y * size} width={size} height={size} fill={color} stroke="currentColor" strokeWidth="0.5" />)}
  </svg>
}

function BeatView({ beat, run }) {
  const { frame } = beat
  const { order } = ownerMap(run.frames, frame)
  const color = frame?.key ? SHAPE_COLORS[order.indexOf(frame.key) % SHAPE_COLORS.length] : undefined
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame?.message}</strong></p>
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <GridPicture rows={run.input} frames={run.frames} frame={frame} />
      {frame?.key && <figure style={{ margin: 0 }}>
        <ShapePicture frame={frame} color={color} />
        <figcaption>Shape from its corner</figcaption>
      </figure>}
    </div>
    {frame && <table>
      <thead><tr><th>shape key</th><th>islands</th></tr></thead>
      <tbody>
        {frame.shapes.length ? frame.shapes.map(s => <tr key={s.key} style={s.key === frame.key ? { fontWeight: 'bold' } : undefined}>
          <td><code>{s.key}</code></td><td>{s.count}</td>
        </tr>) : <tr><td colSpan="2">no shapes yet</td></tr>}
      </tbody>
    </table>}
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
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} run={beat.run ?? run} />)}</ol>
  </>
}
