// Scenes for the guided story of 657. Every picture is drawn from the trace frames of the run the walkthrough
// uses, or from an authored sample move string for the edge scenes.
import { buildTrace } from './algorithm.js'

// Authored sample move strings for the edge scenes. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-one-axis': { label: 'One unmatched axis', moves: 'UUD' },
  'edge-repeated-loops': { label: 'Repeated closed loops', moves: 'URDLURDL' },
  'edge-one-move': { label: 'One move', moves: 'L' },
}

// Only the move frames change the position, so each one is narrated as a beat of the walk.
const MOVE_PHASES = ['move']

const SCENE_TEXT = {
  'input-output': 'The input is a string made of the letters U, D, L and R. Each letter is one step: U and D move up and down, L and R move left and right. The output is true when the walk ends on the starting cell, and false otherwise.',
  'expected-answer': 'The robot is home exactly when its up steps cancel its down steps and its right steps cancel its left steps. Any leftover step on either axis leaves the robot away from the start.',
  'axis-split': 'Vertical and horizontal steps never change each other. The walk therefore keeps two separate totals, one for y and one for x, and each total only needs to end at zero.',
  'edge-one-axis': 'Here the vertical steps balance, but the horizontal total does not. Two up steps and one down step leave the robot one row away from the start, so the answer is false even though one axis is fine.',
  'edge-repeated-loops': 'This walk goes around a small square twice. Each loop returns the robot to where it began, so the final totals are both zero and the answer is true.',
  'edge-one-move': 'A single move always moves the robot off the start, so the answer is false. The check still runs on the final position, not on the number of moves.',
  'done-check': 'All moves are finished, so the loop has stopped. The robot is home only if both totals are zero. The comparison below shows the final distance from the origin.',
}

// Beats for a step. Move scenes produce one beat per move frame; other scenes produce one beat.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'walk-moves') {
    return run.frames.filter(frame => MOVE_PHASES.includes(frame.phase)).map(frame => ({
      title: scene.title,
      narration: `${frame.why} ${frame.message}`,
      frame,
    }))
  }
  if (scene.id === 'done-check') {
    const frame = run.frames.find(item => item.phase === 'done')
    return frame ? [{ title: scene.title, narration: `${SCENE_TEXT['done-check']} ${frame.message}`, frame }] : []
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Grid of the walked cells. Each cell is labelled with the step order that first reached it.
function WalkGrid({ path }) {
  const xs = path.map(p => p[0]), ys = path.map(p => p[1])
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys)
  const width = maxX - minX + 1
  const cells = Array.from({ length: (maxY - minY + 1) * width }, () => ({ label: '', visited: false }))
  path.forEach(([x, y], order) => {
    const index = (maxY - y) * width + (x - minX)
    if (!cells[index].visited) cells[index] = { label: order === 0 ? 'S' : String(order), visited: true }
  })
  const current = path[path.length - 1]
  const currentIndex = (maxY - current[1]) * width + (current[0] - minX)
  return <div role="grid" aria-label="Walked cells" style={{ display: 'grid', gridTemplateColumns: `repeat(${width}, 34px)`, gap: 4, margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{
      ...CELL.base,
      ...(index === currentIndex ? CELL.current : cell.visited ? CELL.visited : CELL.empty),
    }}>{cell.label}</span>)}
  </div>
}

const CELL = {
  base: { width: 34, height: 34, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', boxSizing: 'border-box' },
  empty: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.4, borderStyle: 'dashed' },
  visited: { background: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--primary)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// Replays the walk one frame at a time, with each frame's explanation under the grid.
function Walk({ run, phases }) {
  const frames = run.frames.filter(frame => !phases || phases.includes(frame.phase))
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <WalkGrid path={frame.path} />
    <output aria-label="Position">{`Position (${frame.x}, ${frame.y})${frame.move ? ` after ${frame.move}` : ''}`}</output>
    <p>{frame.why}</p>
  </li>)}</ol>
}

// Two totals, one per axis. Shows how each move changes exactly one of them.
function AxisTotals({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <table>
    <thead><tr><th>Axis</th><th>Final total</th><th>Needed</th></tr></thead>
    <tbody>
      <tr><td>Vertical (y)</td><td>{last.y}</td><td>0</td></tr>
      <tr><td>Horizontal (x)</td><td>{last.x}</td><td>0</td></tr>
    </tbody>
  </table>
}

function EdgeScene({ id }) {
  const example = EDGE_EXAMPLES[id]
  const sample = buildTrace(example.moves)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: moves = "{example.moves}"</p>
    <Walk run={sample} phases={['move']} />
    <AxisTotals run={sample} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (EDGE_EXAMPLES[id]) return <EdgeScene id={id} />

  if (id === 'walk-moves') return <Walk run={run} phases={MOVE_PHASES} />

  if (id === 'axis-split') return <>
    <p>{SCENE_TEXT['axis-split']}</p>
    <AxisTotals run={run} />
  </>

  if (id === 'done-check') {
    const frame = run.frames.find(item => item.phase === 'done')
    return <>
      <p>{SCENE_TEXT['done-check']}</p>
      {frame?.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}</p>}
      <p>Result for the current input: <output>{String(run.result)}</output></p>
    </>
  }

  const text = SCENE_TEXT[id]
  return text ? <p>{text}</p> : <p>This scene has no picture for the current input.</p>
}
