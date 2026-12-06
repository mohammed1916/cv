// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.
import { code, visitOrder } from './algorithm'

// Scene catalogue for this problem. Each id matches one trace filter below.
export const LEARNING_SCENES = [
  { id: 'matrix-shape', title: 'Measure the matrix', description: 'Count the rows and columns, which gives the number of diagonals.' },
  { id: 'start-diagonal', title: 'Start a diagonal', description: 'Pick the first cell of diagonal d. Its parity sets the walk direction.' },
  { id: 'append-cell', title: 'Append a cell', description: 'Read the current cell, append its value, then step along the diagonal.' },
  { id: 'diagonal-stop', title: 'Stop at the edge', description: 'The walk leaves the matrix, so the diagonal is finished.' },
  { id: 'finish', title: 'Return the result', description: 'Every cell has been appended once, in zigzag order.' },
]

// Each scene shows the trace frames that match one decision in the code.
const FILTERS = {
  'matrix-shape': frame => frame.phase === 'init',
  'start-diagonal': frame => frame.phase === 'start',
  'append-cell': frame => frame.phase === 'visit' && (frame.activeLine === 9 || frame.activeLine === 14),
  'diagonal-stop': frame => frame.phase === 'visit' && (frame.activeLine === 8 || frame.activeLine === 13),
  'finish': frame => frame.phase === 'done',
}

const ARROW = { 'up-right': '↗ up-right', 'down-left': '↙ down-left' }

// One beat per matching trace frame. The narration is the frame's own explanation of the code line.
export function getLearningSteps({ scene, run }) {
  if (!run || !FILTERS[scene.id]) return []
  return run.frames.filter(FILTERS[scene.id]).map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// The matrix as a grid. Cells on the active diagonal are outlined, and visited cells show their append number.
function MatrixGrid({ mat, frame, visitNumber }) {
  const cols = mat.length ? mat[0].length : 0
  if (!cols) return <p><em>The matrix has no cells.</em></p>
  return <div aria-label="Matrix cells" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(40px, 1fr))`, gap: 4, margin: '8px 0', maxWidth: 360 }}>
    {mat.map((row, r) => row.map((value, c) => {
      const key = `${r},${c}`
      const onDiagonal = frame.d !== null && frame.d !== undefined && r + c === frame.d
      const current = frame.r === r && frame.c === c
      const visited = visitNumber.has(key)
      const style = {
        minHeight: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', fontSize: 13,
        background: current ? 'var(--primary)' : 'var(--surface)',
        color: current ? 'var(--on-primary, #fff)' : 'var(--text)',
        outline: onDiagonal && !current ? '2px solid var(--primary)' : 'none',
        opacity: frame.d !== null && frame.d !== undefined && !onDiagonal && !visited ? 0.5 : 1,
        fontWeight: current ? 700 : 400,
      }
      return <div key={key} aria-label={`cell ${r},${c} value ${value}`} style={style}>
        <strong>{value}</strong>
        {visited && <small style={{ fontSize: 10 }}>#{visitNumber.get(key)}</small>}
      </div>
    }))}
  </div>
}

function ResultStrip({ values, latest }) {
  if (!values.length) return <p><em>nothing appended yet</em></p>
  return <div aria-label="Result so far" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, index) => <span key={index} style={{
      padding: '4px 8px', borderRadius: 6, fontFamily: 'monospace', fontWeight: 700,
      border: index === latest ? '2px solid var(--primary)' : '1px solid var(--border)',
      background: index === latest ? 'var(--primary)' : 'var(--surface)',
      color: index === latest ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{value}</span>)}
  </div>
}

// Shows the code line that this frame highlights, so the picture and the code can be matched.
function CodeLine({ activeLine }) {
  const text = code[activeLine - 1]
  if (!text) return null
  return <p><small>Code line {activeLine}:</small> <code>{text.trim()}</code></p>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const frame = beat?.frame ?? run.frames.find(FILTERS[scene.id] ?? (() => false))
  if (!frame) return null
  const mat = run.input
  const rows = mat.length
  const cols = rows ? mat[0].length : 0
  const visitNumber = new Map()
  visitOrder(rows, cols).slice(0, frame.result.length).forEach(([r, c], index) => visitNumber.set(`${r},${c}`, index + 1))
  const latest = frame.result.length - 1
  const diagonals = rows + cols - 1

  return <section aria-label={scene.title} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <CodeLine activeLine={frame.activeLine} />
    {scene.id === 'matrix-shape' && <p>{rows} row(s) and {cols} column(s) give {diagonals > 0 ? diagonals : 0} diagonals, numbered 0 to {diagonals - 1}.</p>}
    <MatrixGrid mat={mat} frame={frame} visitNumber={visitNumber} />
    {frame.d !== null && frame.d !== undefined && <p>Diagonal d = <output>{frame.d}</output>{frame.dir ? <> · direction <output>{ARROW[frame.dir]}</output></> : null}</p>}
    {frame.compare && <p>{frame.compare.left.label} = {frame.compare.left.value}, so {frame.compare.verdict.charAt(0).toLowerCase()}{frame.compare.verdict.slice(1)}</p>}
    {scene.id === 'diagonal-stop' && <p>The walk is now at ({frame.r},{frame.c}), which is outside the matrix.</p>}
    <h4 style={{ margin: '6px 0 0', fontSize: 13 }}>Result ({frame.result.length} of {run.result.length})</h4>
    <ResultStrip values={frame.result} latest={latest} />
    <p>{frame.why}</p>
  </section>
}
