// Scenes for the guided story. Every picture is drawn from the trace frames the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

const MUST_STOP_INPUT = { maze: [[0, 0, 0, 0]], start: [0, 0], destination: [0, 2] }

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
const EDGE_EXAMPLES = [
  { sceneId: 'edge-boxed-in', label: 'Boxed in', input: { maze: [[0, 1, 0], [1, 0, 1], [0, 1, 0]], start: [1, 1], destination: [0, 0] } },
  { sceneId: 'edge-start-is-destination', label: 'Start is the destination', input: { maze: [[0, 0], [0, 0]], start: [0, 0], destination: [0, 0] } },
]

// Each implementation scene shows the trace frames that match one kind of decision.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-pick': frame => frame.phase === 'pick',
  'impl-roll': frame => frame.phase === 'roll',
  'impl-relax': frame => frame.phase === 'relax',
  'impl-finish': frame => frame.phase === 'done' || frame.phase === 'lose',
}

const SCENE_TEXT = {
  'input-output': 'The input is an object with a maze of 0 (empty) and 1 (wall), a start cell and a destination cell. The output is the shortest number of empty cells the ball moves through to stop exactly on the destination, or -1 if it cannot.',
  'req-roll': 'The ball does not choose a stop freely. From a cell it rolls in one chosen direction through empty cells until the next cell is a wall or the edge, and it can stop only at that point. The distance is the number of cells it moved through.',
  'req-must-stop': 'Passing over the destination does not count. The ball must come to rest on the destination. In this maze the ball slides past the destination to the edge, so there is no stop there and the answer is -1.',
  'expected-answer': 'The answer is the distance of the destination once it is finished. If no unfinished stop can be reached, the destination is never finished and the answer is -1.',
  'impl-start': 'Start with the ball at its start cell at distance 0. Every other cell is unknown, shown as inf, because no route to it has been found yet.',
  'impl-pick': 'Each pass of the loop finishes the unfinished stop with the smallest distance. Nothing shorter can reach that stop later, because all remaining distances are at least as large.',
  'impl-roll': 'From the finished stop, the ball rolls in each direction. The roll shows how far it travels before a wall or edge, and the new stop would have the current distance plus those steps.',
  'impl-relax': 'When a roll reaches a stop with a shorter distance than the one recorded, the record is replaced. Otherwise the older, shorter distance stays.',
  'impl-finish': 'The loop ends when the destination is finished, which gives its shortest distance, or when no unfinished stop has a finite distance, which gives -1.',
  'edge-boxed-in': 'Here the start cell has a wall on every side, so the ball cannot roll at all. No other stop is ever reached, and the answer is -1.',
  'edge-start-is-destination': 'When the start is already the destination, the ball is already there with distance 0. The first finished stop is the destination, so the answer is 0 without any roll.',
  'chosen-strategy': 'The method finishes stops in order of distance and rolls from each one, which gives the shortest route to every stop. This visual shows the final distances once the search is over.',
}

const EDGE_TEXT = Object.fromEntries(EDGE_EXAMPLES.map(item => [item.sceneId, item]))

const CELL = {
  base: { width: 46, height: 46, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' },
  wall: { background: 'var(--border)', color: 'transparent' },
  done: { background: 'var(--surface2)', fontWeight: 700 },
  path: { background: 'var(--surface2)', borderStyle: 'dashed' },
  next: { border: '2px solid var(--primary)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

const same = (cell, r, c) => Array.isArray(cell) && cell[0] === r && cell[1] === c

const traceOf = input => buildTrace(parseInput(JSON.stringify(input)))

// The grid for one snapshot. Colours come from the frame, so the picture matches the code line that frame reports.
function Board({ input, frame }) {
  const { maze, start, destination } = input
  const rows = maze.length
  const cols = maze[0].length
  const path = new Set()
  if (frame?.current && frame?.next && (frame.phase === 'roll' || frame.phase === 'relax')) {
    const [r, c] = frame.current
    const [nr, nc] = frame.next
    const dr = Math.sign(nr - r)
    const dc = Math.sign(nc - c)
    for (let k = 1; k <= Math.max(Math.abs(nr - r), Math.abs(nc - c)); k++) path.add(`${r + dr * k},${c + dc * k}`)
  }
  return <div role="img" aria-label={`Maze ${rows} by ${cols} with distances`} style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${cols}, 46px)`, gap: 4, margin: '8px 0' }}>
    {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => {
      const key = `${r},${c}`
      if (maze[r][c] === 1) return <span key={key} style={{ ...CELL.base, ...CELL.wall }} />
      const value = frame ? frame.dist[r][c] : Infinity
      const isCurrent = frame && same(frame.current, r, c)
      const isNext = frame && same(frame.next, r, c)
      const isDone = frame?.done.some(cell => same(cell, r, c))
      const style = { ...CELL.base, ...(isCurrent ? CELL.current : isNext ? CELL.next : path.has(key) ? CELL.path : isDone ? CELL.done : {}) }
      const marker = same(start, r, c) ? 'start' : same(destination, r, c) ? 'goal' : ''
      return <span key={key} style={style} title={`[${r}, ${c}]`}>
        <span>{value === Infinity ? 'inf' : value}</span>
        {marker && <small style={{ fontSize: '0.65em' }}>{marker}</small>}
      </span>
    }))}
  </div>
}

// The comparison used by a roll: the new route against the best distance recorded so far.
function Compare({ frame }) {
  if (!frame?.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Comparison">{left.label} {left.value} {op} {right.label} {right.value}. {verdict}</p>
}

function FrameVisual({ input, frame }) {
  if (!frame) return <p>This step does not run for the current input.</p>
  return <>
    <Board input={input} frame={frame} />
    <output aria-label="Current">{frame.message}</output>
    <Compare frame={frame} />
  </>
}

// Returns the story beats for one scene. Implementation scenes get one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const input = run?.input

  if (IMPLEMENTATION_FILTERS[id]) {
    const frame = beat?.frame ?? run?.frames.find(IMPLEMENTATION_FILTERS[id])
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <FrameVisual input={input} frame={frame} />
    </>
  }

  if (id === 'input-output' || id === 'expected-answer' || id === 'chosen-strategy') {
    const last = run?.frames[run.frames.length - 1]
    const first = run?.frames[0]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {input && <Board input={input} frame={id === 'input-output' ? first : last} />}
      {run && <p>Result for the current input: <output>{run.result}</output></p>}
    </>
  }

  if (id === 'req-roll') {
    const frame = run?.frames.find(f => f.phase === 'roll')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {input && frame && <>
        <Board input={input} frame={frame} />
        <output aria-label="Current">{frame.message}</output>
      </>}
    </>
  }

  if (id === 'req-must-stop') {
    const sample = traceOf(MUST_STOP_INPUT)
    const frame = sample.frames.find(f => f.phase === 'roll' && f.steps === 3)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <Board input={MUST_STOP_INPUT} frame={frame} />
      <p>The ball would stop at [0, 3] with distance 3, not at the destination. Result: <output>{sample.result}</output></p>
    </>
  }

  if (EDGE_TEXT[id]) {
    const example = EDGE_TEXT[id]
    const sample = traceOf(example.input)
    const frame = sample.frames[sample.frames.length - 1]
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p><strong>{example.label}</strong></p>
      <Board input={example.input} frame={frame} />
      <p>Result for this example: <output>{sample.result}</output></p>
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
