// Guided-story scenes for Flood Fill. Every picture is drawn from a frame of buildTrace,
// so the grid colours, the current cell, the painted region and the stack match the solver.
import { buildTrace } from './algorithm.js'

// Scene ids. storyGuide.json lists no scene ids, so they are declared and exported here.
export const SCENES = [
  { id: 'problem-goal', title: 'What gets repainted' },
  { id: 'intuition-stack', title: 'A stack of cells still to check' },
  { id: 'build-start', title: 'Remember the old colour' },
  { id: 'build-paint', title: 'Paint matching neighbours' },
  { id: 'build-visit', title: 'Pop a cell and look around it' },
  { id: 'done', title: 'Return the repainted image' },
  { id: 'edge-same-colour', title: 'The new colour is already there' },
  { id: 'edge-diagonal', title: 'Corners do not connect' },
]

const SCENE_TITLES = Object.fromEntries(SCENES.map(scene => [scene.id, scene.title]))

const TEXT = {
  'problem-goal': 'The image is a grid of colour numbers. Starting from one chosen pixel, every pixel that can be reached by stepping up, down, left or right through pixels of the same colour as the start must take the new colour. Pixels of other colours, and pixels that only touch the region at a corner, keep their colour.',
  'intuition-stack': 'Reason first: painting a pixel at the moment it is found does two jobs. It changes its colour, and it also marks it as handled, because a painted pixel no longer has the old colour and will never be picked up again. The stack holds painted pixels whose four neighbours have not been checked yet. When the stack is empty, no pixel of the region can still be waiting, so the fill is complete.',
}

// Authored edge inputs (not from the problem statement). Each expected result is checked against the solver.
const EDGE_CASES = {
  'edge-same-colour': { input: { image: [[6, 6], [6, 1]], sr: 0, sc: 0, color: 6 }, answer: [[6, 6], [6, 1]] },
  'edge-diagonal': { input: { image: [[2, 0, 0], [0, 2, 0], [0, 0, 2]], sr: 1, sc: 1, color: 8 }, answer: [[2, 0, 0], [0, 8, 0], [0, 0, 2]] },
}

const PHASE_BY_SCENE = {
  'build-start': 'start',
  'build-paint': 'paint',
  'build-visit': 'visit',
  done: 'done',
}

function sceneTitle(scene) {
  return SCENE_TITLES[scene.id] ?? scene.title ?? scene.id
}

const at = cell => `(${cell[0]}, ${cell[1]})`
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

// Narration for one frame, built only from fields the trace records.
function narrate(frame, input) {
  const original = input.image[input.sr][input.sc]
  const color = input.color
  switch (frame.phase) {
    case 'start':
      return `The fill starts at ${at(frame.cell)}, whose colour is ${original}. That value is saved before anything changes, because it decides which pixels belong to the region: only pixels of colour ${original} can be repainted ${color}.`
    case 'paint':
      if (frame.painted.length === 1) return `The old colour ${original} differs from ${color}, so the start pixel is painted ${color} and pushed onto the stack. It is now the only cell waiting to have its neighbours checked.`
      return `${at(frame.cell)} still had colour ${original} and shares a side with the cell being checked, so it is part of the region. It is painted ${color} straight away and pushed, so the stack now holds ${plural(frame.stack.length, 'cell')}. ${plural(frame.painted.length, 'pixel')} painted so far.`
    case 'visit':
      return `${at(frame.cell)} comes off the top of the stack. Its neighbours above, below, left and right are tested in that order; any that fall outside the image or have a colour other than ${original} are skipped. Cells still waiting underneath: ${frame.stack.length}.`
    case 'done':
      if (frame.result && original === color && frame.painted.length === 0) return `The old colour and the new colour are both ${color}. Repainting would change nothing, and painting could no longer tell handled pixels apart from unhandled ones, so the image is returned as it is.`
      return `The stack is empty, so every painted pixel has had its neighbours checked. ${plural(frame.painted.length, 'pixel')} changed from ${original} to ${color}; every other pixel keeps its colour.`
    default:
      return frame.message
  }
}

function toBeats(frames, title, input) {
  return frames.map(frame => ({ title, narration: narrate(frame, input), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run, or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  const title = sceneTitle(scene ?? {})
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id]
    const trace = buildTrace(input)
    if (JSON.stringify(trace.result) !== JSON.stringify(answer)) throw new Error(`Edge scene ${id} expects ${JSON.stringify(answer)}, solver gives ${JSON.stringify(trace.result)}`)
    return toBeats(trace.frames, title, input).map(beat => ({ ...beat, run: trace }))
  }
  const frames = run?.frames ?? []
  const input = run?.input
  if (!input?.image) return []
  const phase = PHASE_BY_SCENE[id]
  if (phase) return toBeats(frames.filter(f => f.phase === phase), title, input)
  // Unknown scene id: show the whole run so the scene is never empty.
  return toBeats(frames, title, input)
}

const PALETTE = ['#e0e0e0', '#90caf9', '#a5d6a7', '#ffcc80', '#ce93d8', '#80deea', '#ef9a9a', '#fff59d', '#bcaaa4', '#b0bec5']

function GridPicture({ frame, input }) {
  const grid = frame.grid
  const rows = grid.length
  const cols = grid[0].length
  const size = Math.max(18, Math.min(40, Math.floor(360 / Math.max(rows, cols))))
  const painted = new Set(frame.painted.map(([r, c]) => r * cols + c))
  const stacked = new Set(frame.stack.map(([r, c]) => r * cols + c))
  const width = cols * size + 2
  const height = rows * size + 2
  return <svg role="img" aria-label="Image grid with the current cell, painted region and waiting stack cells" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
    {grid.map((row, r) => row.map((value, c) => {
      const key = r * cols + c
      const active = frame.cell && frame.cell[0] === r && frame.cell[1] === c
      const isPainted = painted.has(key)
      const fill = isPainted ? '#0891b2' : PALETTE[value % PALETTE.length]
      return <g key={key}>
        <rect x={1 + c * size} y={1 + r * size} width={size} height={size} fill={fill}
          stroke={active ? 'var(--primary, #6d28d9)' : stacked.has(key) ? '#f9a825' : 'rgba(0,0,0,0.25)'}
          strokeWidth={active ? 3 : stacked.has(key) ? 2.5 : 1} />
        <text x={1 + c * size + size / 2} y={1 + r * size + size / 2 + 4} textAnchor="middle" fontSize="11" fill={isPainted ? '#fff' : '#222'}>{value}</text>
        {r === input.sr && c === input.sc && <circle cx={1 + c * size + 5} cy={1 + r * size + 5} r={3} fill="#222" />}
      </g>
    }))}
  </svg>
}

function BeatView({ beat, input }) {
  const { frame } = beat
  return <li style={{ marginBottom: 12 }}>
    <p><strong>{frame.message}</strong></p>
    <GridPicture frame={frame} input={input} />
    <p>
      Stack (bottom to top): <output>{frame.stack.length ? frame.stack.map(at).join(' ') : 'empty'}</output>; painted so far: {frame.painted.length}
      {frame.compare && <> ; {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}</>}
    </p>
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
    {beats[0].run && <p><em>This scene uses a separate authored image so the case can be seen on its own.</em></p>}
    <p><small>Teal cells are painted, an amber border marks a cell waiting on the stack, a purple border marks the current cell, and the dot marks the start pixel.</small></p>
    <ol>{pictured.map((beat, index) => <BeatView key={index} beat={beat} input={(beat.run ?? run).input} />)}</ol>
  </>
}
