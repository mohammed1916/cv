// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows the frames of one kind of decision in algorithm.js, so the picture matches the code line.

const SCENE_TEXT = {
  'input-output': 'The input is two matrices. The answer is their product, with one row per row of mat1 and one column per column of mat2.',
  'expected-answer': 'The result is the product matrix after every non-zero product has been added into its cell.',
  'impl-start': 'Start with a result matrix of zeros, one cell for every row of mat1 and column of mat2.',
  'impl-skip': 'Read each entry of mat1. A zero entry adds nothing to the result, so the rest of its row in mat2 is skipped.',
  'impl-multiply': 'For a non-zero entry of mat1, look along the matching row of mat2. Each non-zero entry there gives one product, which is added to one result cell.',
  'impl-done': 'Every row of mat1 has been read, so the result holds the full product.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-multiply': frame => frame.phase === 'multiply',
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_ORDER = ['input-output', 'impl-start', 'impl-skip', 'impl-multiply', 'impl-done', 'expected-answer']

export const SCENE_IDS = SCENE_ORDER

// Learning steps: one step per frame that the scene's filter selects, or one text step for a plain scene.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = {
  base: { minWidth: 30, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', borderRadius: 4, border: '1px solid var(--border)', fontVariantNumeric: 'tabular-nums' },
  zero: { color: 'var(--text-muted)', opacity: 0.55 },
  row: { background: 'color-mix(in srgb, var(--primary) 14%, var(--surface2))' },
  cell: { background: 'color-mix(in srgb, var(--warning, #f59e0b) 30%, var(--surface2))', fontWeight: 700, outline: '2px solid var(--warning, #f59e0b)' },
}

// A matrix as a grid. Zeros are dimmed. The active row and cell are highlighted.
function Matrix({ label, values, activeRow = -1, activeCol = -1, activeCell = null }) {
  return <figure style={{ margin: 0 }} aria-label={label}>
    <figcaption style={{ fontSize: 12, fontWeight: 600, textAlign: 'center', marginBottom: 4 }}>{label}</figcaption>
    <table style={{ borderCollapse: 'separate', borderSpacing: 3 }}><tbody>
      {values.map((row, r) => <tr key={r}>
        {row.map((value, c) => {
          const isCell = activeCell && activeCell[0] === r && activeCell[1] === c
          const style = {
            ...CELL.base,
            ...(value === 0 ? CELL.zero : {}),
            ...(r === activeRow || c === activeCol ? CELL.row : {}),
            ...(isCell ? CELL.cell : {}),
          }
          return <td key={c} style={style}>{value}</td>
        })}
      </tr>)}
    </tbody></table>
  </figure>
}

// Shows the matrices with the current frame's positions marked. Zero entries of mat1 are shown dimmed.
function ProductPicture({ run, frame }) {
  const { mat1, mat2 } = run.input
  const r = frame.r ?? -1
  const k = frame.k ?? -1
  const c = frame.c ?? -1
  const multiplying = frame.phase === 'multiply'
  const skipping = frame.phase === 'skip'
  const resultCell = multiplying ? [r, c] : null
  return <div role="img" aria-label="Matrix product step" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'center' }}>
    <Matrix label="mat1" values={mat1} activeRow={r} activeCell={skipping || multiplying ? [r, k] : null} />
    <span aria-hidden="true" style={{ fontSize: 20, color: 'var(--text-muted)' }}>×</span>
    <Matrix label="mat2" values={mat2} activeRow={multiplying ? k : -1} activeCell={multiplying ? [k, c] : null} />
    <span aria-hidden="true" style={{ fontSize: 20, color: 'var(--text-muted)' }}>=</span>
    <Matrix label="result" values={frame.result} activeCell={resultCell} />
  </div>
}

// A comparison line that states the check the code makes at this frame.
function Check({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p style={{ fontSize: 13 }}>
    <code>{left.label} = {left.value}</code> {op} <code>{right.label} = {right.value}</code>. {verdict}
  </p>
}

// Frame-driven scene: draws each selected frame of the run, in order.
function FrameList({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol style={{ paddingLeft: 18, margin: 0 }}>
    {frames.map((frame, index) => <li key={index} style={{ marginBottom: 10 }}>
      <p>{frame.message}</p>
      <ProductPicture run={run} frame={frame} />
      <Check frame={frame} />
    </li>)}
  </ol>
}

// The input and the answer for the current run, with no step selected.
function Overview({ run }) {
  const { mat1, mat2 } = run.input
  const final = run.frames.at(-1)
  return <div role="img" aria-label="Input and answer" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'center' }}>
    <Matrix label="mat1" values={mat1} />
    <span aria-hidden="true" style={{ fontSize: 20, color: 'var(--text-muted)' }}>×</span>
    <Matrix label="mat2" values={mat2} />
    <span aria-hidden="true" style={{ fontSize: 20, color: 'var(--text-muted)' }}>=</span>
    <Matrix label="result" values={final ? final.result : run.result} />
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const filter = IMPLEMENTATION_FILTERS[id]

  if (filter) return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} filter={filter} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Overview run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
