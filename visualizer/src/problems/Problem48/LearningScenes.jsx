// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

const SCENE_TEXT = {
  start: 'A clockwise turn is done in two passes. The first pass transposes the matrix across its main diagonal. The second pass reverses every row. Transposing first is what makes the row reversal finish the turn.',
  'impl-swap': 'The first pass swaps each cell above the diagonal with its mirror. Cell (i, j) and cell (j, i) trade values, and each cell is visited once because j starts at i + 1.',
  'impl-reverse': 'The second pass reverses one row at a time. Each row is already in transposed order, so reversing it gives the clockwise order for that row.',
  'impl-done': 'Every row has been reversed, so the matrix now holds its clockwise rotation. The work was done inside the same matrix, with no second matrix allocated.',
}

// Own sample input, used when the current run has no frames to draw.
const FALLBACK_INPUT = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

const CELL = {
  base: { minWidth: 36, height: 34, textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 6px' },
  diagonal: { outline: '2px dashed var(--text-muted, #94a3b8)', outlineOffset: -3 },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  row: { background: 'var(--surface-alt, #dbeafe)', fontWeight: 600 },
}

// Draws the grid of one frame. The pair being swapped, or the row being reversed, is highlighted.
function Grid({ matrix, hi = null, hj = null, row = null, label }) {
  const n = matrix.length
  return <table aria-label={label} style={{ borderCollapse: 'separate', borderSpacing: 4, margin: '8px 0' }}>
    <tbody>
      {matrix.map((cells, r) => <tr key={r}>
        <th style={{ fontSize: 11, color: 'var(--text-muted)', padding: '0 4px' }}>{r}</th>
        {cells.map((value, c) => {
          const isPair = hi !== null && ((r === hi && c === hj) || (r === hj && c === hi))
          const style = {
            ...CELL.base,
            ...(r === c ? CELL.diagonal : null),
            ...(row === r ? CELL.row : null),
            ...(isPair ? CELL.pair : null),
          }
          return <td key={c} style={{ padding: 0 }}><span style={style} title={`matrix[${r}][${c}] = ${value}`}>{value}</span></td>
        })}
      </tr>)}
    </tbody>
    <tfoot>
      <tr>
        <th />
        {Array.from({ length: n }, (_, c) => <th key={c} style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c}</th>)}
      </tr>
    </tfoot>
  </table>
}

function frameOf(run, phases) {
  return run?.frames?.filter(frame => phases.includes(frame.phase)) ?? []
}

function fallbackRun() {
  return buildTrace(parseInput(JSON.stringify(FALLBACK_INPUT)))
}

// Start: the untouched grid and the reason the transpose must come first.
function StartScene({ run }) {
  const start = frameOf(run, ['start'])[0] ?? fallbackRun().frames[0]
  return <>
    <p>{SCENE_TEXT.start}</p>
    <Grid matrix={start.matrix} label="Matrix before the transpose" />
    <p>{start.why}</p>
  </>
}

// Each swap: the mirror pair before and after the exchange, with the swap line named.
function SwapScenes({ run }) {
  const frames = frameOf(run, ['swap-pre', 'swap-post'])
  const source = frames.length ? frames : frameOf(fallbackRun(), ['swap-pre', 'swap-post'])
  return <>
    <p>{SCENE_TEXT['impl-swap']}</p>
    <ol>
      {source.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <Grid matrix={frame.matrix} hi={frame.hi} hj={frame.hj} label={`Transpose step ${index + 1}`} />
      </li>)}
    </ol>
  </>
}

// Each row reversal: the row before and after, then the matrix as it stands.
function ReverseScenes({ run }) {
  const frames = frameOf(run, ['reverse-pre', 'reverse-post'])
  const source = frames.length ? frames : frameOf(fallbackRun(), ['reverse-pre', 'reverse-post'])
  return <>
    <p>{SCENE_TEXT['impl-reverse']}</p>
    <ol>
      {source.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <Grid matrix={frame.matrix} row={frame.row} label={`Reverse step ${index + 1}`} />
      </li>)}
    </ol>
  </>
}

function DoneScene({ run }) {
  const done = frameOf(run, ['done'])[0] ?? fallbackRun().frames.at(-1)
  return <>
    <p>{SCENE_TEXT['impl-done']}</p>
    <Grid matrix={done.matrix} label="Rotated matrix" />
    <p>{done.why}</p>
  </>
}

// Steps for the guided story: one narrated step per scene, or per frame for the implementation scenes.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = run.frames ?? []
  if (scene.id === 'impl-swap') {
    return frames.filter(f => f.phase === 'swap-pre' || f.phase === 'swap-post')
      .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT['impl-swap']} ${frame.message}`, frame }))
  }
  if (scene.id === 'impl-reverse') {
    return frames.filter(f => f.phase === 'reverse-pre' || f.phase === 'reverse-post')
      .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT['impl-reverse']} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene?.id
  if (id === 'start') return <StartScene run={run} />
  if (id === 'impl-swap') return <SwapScenes run={run} />
  if (id === 'impl-reverse') return <ReverseScenes run={run} />
  if (id === 'impl-done') return <DoneScene run={run} />
  return <p>{SCENE_TEXT[id] ?? scene?.title}</p>
}
