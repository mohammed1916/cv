// Guided-story scenes for Number of Distinct Islands II. Every picture is drawn from a frame of buildTrace,
// so the collected island, its canonical key and the stored shapes match the solver exactly.
import { buildTrace, symmetricCopies } from './algorithm.js'

// Scene ids. This folder has no storyGuide.json yet, so the ids are declared here and exported.
export const SCENES = [
  { id: 'problem-goal', title: 'Shapes that match after turning or flipping' },
  { id: 'intuition-symmetry', title: 'Eight copies, keep the smallest key' },
  { id: 'build-start', title: 'Start scanning the grid' },
  { id: 'build-explore', title: 'Collect the cells of one island' },
  { id: 'build-classify', title: 'Compare the island key with stored shapes' },
  { id: 'done', title: 'Return the number of shapes' },
  { id: 'edge-rotated', title: 'A turned copy is the same shape' },
  { id: 'edge-no-land', title: 'A grid with no land' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'Land cells (1) that touch up, down, left or right form one island. Here two islands count as the same shape if one can be moved onto the other after any mix of sliding, turning by quarter turns and flipping over. We want how many genuinely different shapes the grid contains.',
  'intuition-symmetry': 'Reason first: a square grid has exactly eight ways to turn or flip a shape (four quarter turns, each optionally mirrored). For each of the eight copies we slide the cells so the smallest row and column become zero, then write the sorted cells as a string. Every orientation of the same island produces the same set of eight strings, so picking the smallest one gives a single key that all of them share.',
}

// Authored edge inputs (not from the problem statement). Each expected count is checked against the solver.
const EDGE_CASES = {
  'edge-rotated': { input: ['110', '100', '000', '011', '001'], answer: 1 },
  'edge-no-land': { input: ['000', '000'], answer: 0 },
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

function storedKeys(frames, upTo) {
  const keys = []
  for (const f of frames) {
    if ((f.phase === 'new' || f.phase === 'repeat') && !keys.includes(f.key)) keys.push(f.key)
    if (f === upTo) break
  }
  return keys
}

function narrate(frame) {
  if (frame.phase === 'start') return 'The set of shape keys starts empty. We read the grid row by row, left to right. Water and cells already placed in an island are skipped; any other land cell begins a new island.'
  if (frame.phase === 'explore') {
    const [r, c] = frame.cell
    return frame.island.length === 1
      ? `Unvisited land at row ${r + 1}, column ${c + 1} starts a new island. It is marked as seen and its four neighbours are tried next.`
      : `Row ${r + 1}, column ${c + 1} touches the island, so it is marked as seen and added. The island now has ${frame.island.length} cells.`
  }
  if (frame.phase === 'new' || frame.phase === 'repeat') {
    const head = `The island has ${frame.island.length} cell(s). Of its eight turned and flipped copies, the smallest key is "${frame.key}".`
    return frame.phase === 'new'
      ? `${head} No stored shape has that key, so it is added and the count becomes ${frame.shapes}.`
      : `${head} That key is already stored, so this island is a turned or flipped copy of an earlier one and the count stays at ${frame.shapes}.`
  }
  if (frame.shapes === 0) return 'The scan found no land, so no key was ever stored and the answer is 0.'
  return `Every cell has been scanned. The set holds ${frame.shapes} distinct key(s), so the answer is ${frame.shapes}.`
}

function walkBeats(frames, title) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame }))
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
  if (id === 'build-explore') return walkBeats(frames.filter(f => f.phase === 'explore'), title)
  if (id === 'build-classify') return walkBeats(frames.filter(f => f.phase === 'new' || f.phase === 'repeat'), title)
  if (id === 'done') return walkBeats(frames.filter(f => f.phase === 'done'), title)
  // Unknown scene id: show the whole scan so the scene is never empty.
  return walkBeats(frames, title)
}

const SHAPE_COLORS = ['#0369a1', '#c2410c', '#15803d', '#7c3aed', '#be185d', '#a16207', '#0f766e', '#4d7c0f']

// Colour each finished island by its shape, using only frames before this one.
function ownerMap(frames, upTo) {
  const owner = new Map()
  const order = []
  for (const f of frames) {
    if (f === upTo) break
    if (f.phase !== 'new' && f.phase !== 'repeat') continue
    if (!order.includes(f.key)) order.push(f.key)
    for (const [y, x] of f.island) owner.set(`${y},${x}`, order.indexOf(f.key))
  }
  if (upTo?.key && !order.includes(upTo.key)) order.push(upTo.key)
  return { owner, order }
}

function GridPicture({ grid, frames, frame }) {
  const { owner, order } = ownerMap(frames, frame)
  const current = new Set((frame?.island ?? []).map(([y, x]) => `${y},${x}`))
  const currentColor = frame?.key ? SHAPE_COLORS[order.indexOf(frame.key) % SHAPE_COLORS.length] : '#f59e0b'
  const size = 26
  const width = grid[0].length * size
  const height = grid.length * size
  return <svg role="img" aria-label="Grid with islands coloured by shape" width={width + 2} height={height + 2} viewBox={`-1 -1 ${width + 2} ${height + 2}`} style={{ maxWidth: '100%' }}>
    {grid.flatMap((row, y) => row.map((v, x) => {
      const k = `${y},${x}`
      const filed = owner.get(k)
      let fill = v === 1 ? '#d6d3d1' : 'var(--surface, #fff)'
      if (filed !== undefined) fill = SHAPE_COLORS[filed % SHAPE_COLORS.length]
      if (current.has(k)) fill = currentColor
      const active = frame?.cell && frame.cell[0] === y && frame.cell[1] === x
      return <rect key={k} x={x * size} y={y * size} width={size} height={size} fill={fill}
        opacity={filed !== undefined && !current.has(k) ? 0.45 : 1}
        stroke={active ? '#111' : 'currentColor'} strokeWidth={active ? 3 : 0.5} />
    }))}
  </svg>
}

function MiniShape({ cells, color, size = 12 }) {
  const h = Math.max(...cells.map(p => p[0])) + 1
  const w = Math.max(...cells.map(p => p[1])) + 1
  return <svg role="img" aria-label="Island copy" width={w * size + 2} height={h * size + 2} viewBox={`-1 -1 ${w * size + 2} ${h * size + 2}`}>
    {cells.map(([y, x]) => <rect key={`${y},${x}`} x={x * size} y={y * size} width={size} height={size} fill={color} stroke="currentColor" strokeWidth="0.5" />)}
  </svg>
}

// The eight symmetric copies of the island, with the winning (smallest) key outlined.
function SymmetryStrip({ frame, color }) {
  const copies = symmetricCopies(frame.island)
  return <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'flex-end' }}>
    {copies.map((copy, i) => {
      const chosen = copy.key === frame.key
      return <figure key={i} style={{ margin: 0, padding: 4, border: chosen ? '2px solid currentColor' : '1px dashed #a8a29e' }}>
        <MiniShape cells={copy.cells} color={chosen ? color : '#a8a29e'} />
        <figcaption style={{ fontSize: '0.75em' }}>{chosen ? 'smallest' : `copy ${i + 1}`}</figcaption>
      </figure>
    })}
  </div>
}

function BeatView({ beat, run }) {
  const { frame } = beat
  const { order } = ownerMap(run.frames, frame)
  const color = frame?.key ? SHAPE_COLORS[order.indexOf(frame.key) % SHAPE_COLORS.length] : undefined
  const keys = storedKeys(run.frames, frame)
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <GridPicture grid={run.grid} frames={run.frames} frame={frame} />
      {frame.key && <SymmetryStrip frame={frame} color={color} />}
    </div>
    {frame.phase !== 'explore' && <table>
      <thead><tr><th>stored shape key</th></tr></thead>
      <tbody>
        {keys.length ? keys.map(k => <tr key={k} style={k === frame.key ? { fontWeight: 'bold' } : undefined}><td><code>{k}</code></td></tr>)
          : <tr><td>no shapes yet</td></tr>}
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
