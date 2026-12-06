// Scenes for the guided story. Every picture is drawn from the trace frames produced by buildTrace.
import { buildTrace, parseInput } from './algorithm.js'

const IMPLEMENTATION_FILTERS = {
  'impl-scan': frame => frame.phase === 'scan',
  'impl-mark': frame => frame.phase === 'mark',
  'impl-clear': frame => frame.phase === 'zero',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-scan': 'Pass 1 reads each cell of the original grid and asks only whether it equals 0.',
  'impl-mark': 'A zero found in pass 1 records its row and its column in the two sets.',
  'impl-clear': 'Pass 2 sets a cell to 0 when its row or its column is in a set. The sets are not changed in this pass.',
  'impl-done': 'Both passes are finished, so the grid holds the final values.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a grid of integers. The output is the same grid after every cell that shares a row or a column with an original zero has been set to 0. The change is made in place.',
  'expected-answer': 'The answer is the grid where whole rows and whole columns are cleared exactly when they contained a zero at the start. Cells that are not in such a row or column keep their values.',
  'req-row-col': 'One zero is enough to clear its entire row and its entire column. In this small grid the single zero in the middle decides the result for five cells, and the corners keep their values.',
  'req-original-only': 'Only zeros that were in the grid at the start may mark a row or column. If a cell is cleared during the work and then read as 0, it must not clear anything else. The naive version below shows the wrong result this would cause.',
  'edge-no-zero': 'With no zero in the grid there are no marks, so nothing is cleared. The grid comes back unchanged, and the code must not invent marks.',
  'edge-single-cell': 'A one-by-one grid holds one cell. If that cell is 0 it marks its row and column, which are the same cell, so the result is still 0. A non-zero value stays as it is.',
  'chosen-strategy': 'Two passes with two sets use O(m + n) extra space and O(m × n) time. The first pass records marks from the original values, so the second pass can clear cells without spreading zeros further.',
}

const EDGE_INPUTS = {
  'edge-no-zero': '[[1,2],[3,4]]',
  'edge-single-cell': '[[0]]',
}

const DEMO_ROW_COL = '[[1,1,1],[1,0,1],[1,1,1]]'
const DEMO_ORIGINAL = '[[0,1,1],[1,1,1],[1,1,1]]'

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Builds a trace for an authored demo grid, so the scene never depends on the learner's input.
function demoTrace(text) {
  return buildTrace(parseInput(text))
}

// The naive version: scan row by row and clear the row and column of any cell that is 0 at the moment it is read.
// Cells cleared earlier then count as zeros, which is the spreading the real rule forbids.
function naiveSpread(grid) {
  const out = grid.map(row => [...row])
  for (let r = 0; r < out.length; r++) {
    for (let c = 0; c < out[0].length; c++) {
      if (out[r][c] === 0) {
        out[r].fill(0)
        for (const row of out) row[c] = 0
      }
    }
  }
  return out
}

function GridView({ matrix, rows = [], cols = [], active = null }) {
  const rowSet = new Set(rows)
  const colSet = new Set(cols)
  return <div role="region" aria-label="Matrix" tabIndex={0} style={{ overflow: 'auto', maxWidth: '100%' }}>
    <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontVariantNumeric: 'tabular-nums' }}>
      <tbody>
        {matrix.map((row, r) => <tr key={r}>
          {row.map((value, c) => {
            const marked = rowSet.has(r) || colSet.has(c)
            const isActive = active && active.r === r && active.c === c
            return <td key={c} style={{
              border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'center', minWidth: 28,
              background: isActive ? 'var(--primary)' : marked ? '#fef2f2' : 'var(--surface)',
              color: isActive ? 'var(--on-primary, #fff)' : 'var(--text)',
              fontWeight: value === 0 ? 700 : 400,
            }}>{value}</td>
          })}
        </tr>)}
      </tbody>
    </table>
  </div>
}

function MarkSets({ rows, cols }) {
  return <p>rows to clear: <output>{'{' + rows.join(', ') + '}'}</output> · columns to clear: <output>{'{' + cols.join(', ') + '}'}</output></p>
}

function ResultLine({ label, matrix }) {
  return <p>{label}: <output>{matrix.map(row => '[' + row.join(',') + ']').join(' ')}</output></p>
}

// Shows the first pass-1 mark frame and the final grid of the demo, using the frames the trace produced.
function RowColDemo() {
  const trace = demoTrace(DEMO_ROW_COL)
  const mark = trace.frames.find(frame => frame.phase === 'mark')
  return <>
    <GridView matrix={mark.matrix} rows={mark.rows} cols={mark.cols} active={{ r: mark.r, c: mark.c }} />
    <MarkSets rows={mark.rows} cols={mark.cols} />
    <ResultLine label="Final grid" matrix={trace.result} />
  </>
}

function OriginalOnlyDemo() {
  const trace = demoTrace(DEMO_ORIGINAL)
  const naive = naiveSpread(JSON.parse(DEMO_ORIGINAL))
  return <>
    <ResultLine label="Input" matrix={JSON.parse(DEMO_ORIGINAL)} />
    <ResultLine label="Correct result (marks from the original zeros only)" matrix={trace.result} />
    <ResultLine label="Naive result (cleared cells also trigger clearing)" matrix={naive} />
  </>
}

function EdgeDemo({ input }) {
  const trace = demoTrace(input)
  return <>
    <ResultLine label="Input" matrix={JSON.parse(input)} />
    <ResultLine label="Result" matrix={trace.result} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <GridView matrix={frame.matrix} rows={frame.rows} cols={frame.cols} active={frame.r >= 0 ? { r: frame.r, c: frame.c } : null} />
      <MarkSets rows={frame.rows} cols={frame.cols} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ResultLine label="Input" matrix={run.input} />
    <ResultLine label="Result for the current input" matrix={run.result} />
  </>

  if (id === 'req-row-col') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RowColDemo />
  </>

  if (id === 'req-original-only') return <>
    <p>{SCENE_TEXT[id]}</p>
    <OriginalOnlyDemo />
  </>

  if (EDGE_INPUTS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeDemo input={EDGE_INPUTS[id]} />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <GridView matrix={run.result} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
