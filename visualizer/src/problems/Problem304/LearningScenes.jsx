// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes.
import { buildTrace, parseInput } from './algorithm.js'

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'expected-answer'] },
  { id: 'requirements', label: 'Requirements', title: 'Understand the requirements', scenes: ['req-rectangle', 'req-inclusive', 'req-many-queries', 'edge-single', 'edge-one-row', 'edge-negative', 'edge-whole'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-block-sum', 'intuition-inclusion-exclusion'] },
  { id: 'alternatives', label: 'Alternatives', title: 'Explore approaches', scenes: ['alt-brute-force', 'alt-row-prefix'] },
  { id: 'selection', label: 'Selection', title: 'Select an approach', scenes: ['chosen-strategy'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-build', 'impl-query', 'impl-finish'] },
]

// Authored sample inputs for the edge scenes. They are not taken from the problem statement.
export const EDGE_EXAMPLES = {
  'edge-single': { label: 'One cell', input: '{"matrix":[[7]]}' },
  'edge-one-row': { label: 'One row, middle columns', input: '{"matrix":[[1,2,3,4]],"row1":0,"col1":1,"row2":0,"col2":2}' },
  'edge-negative': { label: 'Negative values', input: '{"matrix":[[-3,5],[6,-8]],"row1":0,"col1":0,"row2":1,"col2":0}' },
  'edge-whole': { label: 'Whole matrix', input: '{"matrix":[[2,-1,4],[3,0,5]]}' },
}

// Implementation scenes show the trace frames that match one phase of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-build': frame => frame.phase === 'build',
  'impl-query': frame => frame.phase === 'query',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Create the padded table with an extra row and column of zeros, so the empty prefix needs no special case.',
  'impl-build': 'Fill one cell at a time from its own value and the three cells already known: the cell above, the cell to the left and the shared corner.',
  'impl-query': 'Answer the query from four corners of the table: the bottom-right block, minus the strip above, minus the strip to the left, plus the corner.',
  'impl-finish': 'Return the value computed by the query. Queries never change the table, so the same table answers any later query.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a matrix of integers and four bounds for one query: the top row, left column, bottom row and right column of a rectangle. The output is the sum of every cell inside that rectangle, including its edges.',
  'expected-answer': 'The answer is a single integer: the total of the highlighted cells. The matrix never changes between queries, so each answer is computed from the same fixed data.',
  'req-rectangle': 'A query names a rectangle by its corners. Every cell whose row lies between the top and bottom rows and whose column lies between the left and right columns belongs to the sum.',
  'req-inclusive': 'Both ends are included. A rectangle from row 1 to row 3 has three rows, not two, so the count of rows is the bottom row minus the top row plus one.',
  'req-many-queries': 'The matrix is fixed while many queries arrive. Work done once for the matrix can be shared by every query, and that is the reason to precompute a table.',
  'edge-single': 'With one cell, the only query is that cell. The padded table still works, because its bottom-right entry is the cell itself.',
  'edge-one-row': 'A query inside one row has no rows above or below it to subtract. The formula still applies, and the strips that lie outside the query simply cancel out in the table.',
  'edge-negative': 'Values can be negative. Subtracting a strip that holds negative numbers raises the total, but the same formula still gives the right answer.',
  'edge-whole': 'When the query covers the whole matrix, nothing lies above or to the left of it. The answer is the bottom-right entry of the finished table.',
  'intuition-block-sum': 'Each table entry stores the sum of a whole block that starts at the top-left corner, not a single cell. Any rectangle that reaches that corner is then one lookup.',
  'intuition-inclusion-exclusion': 'Any other rectangle is the big top-left block minus two strips. The strips overlap in the top-left corner, so that corner was removed twice and must be added back once.',
  'alt-brute-force': 'Add the cells of the rectangle one by one for each query. This is simple and correct, but each query costs time proportional to its area, which can be large when many queries arrive.',
  'alt-row-prefix': 'Precompute prefix sums along each row. A query then takes one difference per row, so it costs time proportional to the number of rows. That is faster than brute force, but it is still not constant time.',
  'chosen-strategy': 'Build the padded 2D prefix table once, in O(m n) time. Each query is then four lookups and a few additions or subtractions, which is O(1) per query.',
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id ?? scene
  if (!run && !SCENE_TEXT[id]) return []
  const filter = IMPLEMENTATION_FILTERS[id]
  if (filter) {
    const frames = run ? run.frames.filter(filter) : []
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k)

const CELL = { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 4, padding: '2px 6px' }

const TONE = {
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  muted: { background: 'var(--surface)', color: 'var(--text-muted)', opacity: 0.55 },
  inside: { background: 'color-mix(in srgb, var(--primary) 18%, var(--surface))', color: 'var(--text)' },
  side: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, outline: '2px solid var(--primary)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// A grid of values. mark(r, c) returns the tone of a cell and an optional note written under its value.
function Grid({ label, rows, cols, value, mark = () => ({ tone: 'plain', note: '' }) }) {
  return <div style={{ overflow: 'auto' }}>
    <table aria-label={label} style={{ borderCollapse: 'separate', borderSpacing: 3, margin: '8px 0' }}>
      <tbody>
        {range(0, rows).map(r => <tr key={r}>
          {range(0, cols).map(c => {
            const { tone, note } = mark(r, c)
            return <td key={c} style={{ ...CELL, ...TONE[tone] }}>
              <div>{value(r, c)}</div>
              {note && <div style={{ fontSize: '0.65em' }}>{note}</div>}
            </td>
          })}
        </tr>)}
      </tbody>
    </table>
  </div>
}

// The padded prefix table: row 0 and column 0 are the empty prefix.
function PrefixTable({ label, sums, mark }) {
  return <Grid label={label} rows={sums.length} cols={sums[0].length} value={(r, c) => sums[r][c]} mark={mark} />
}

// The input matrix with the query rectangle shaded.
function MatrixView({ matrix, row1, col1, row2, col2 }) {
  const inside = (r, c) => r >= row1 && r <= row2 && c >= col1 && c <= col2
  return <Grid label="Matrix with the query rectangle" rows={matrix.length} cols={matrix[0].length}
    value={(r, c) => matrix[r][c]} mark={(r, c) => ({ tone: inside(r, c) ? 'inside' : 'plain', note: '' })} />
}

// Labels the four table entries that the query formula reads.
function queryMark({ row1, col1, row2, col2 }) {
  return (r, c) => {
    if (r === row2 + 1 && c === col2 + 1) return { tone: 'hot', note: 'big' }
    if (r === row1 && c === col2 + 1) return { tone: 'side', note: '- above' }
    if (r === row2 + 1 && c === col1) return { tone: 'side', note: '- left' }
    if (r === row1 && c === col1) return { tone: 'side', note: '+ corner' }
    return { tone: 'plain', note: '' }
  }
}

// Labels the new cell and the three cells its formula reads.
function buildMark({ active: { row, column } }) {
  return (r, c) => {
    if (r === row && c === column) return { tone: 'hot', note: 'new' }
    if (r === row - 1 && c === column) return { tone: 'side', note: 'above' }
    if (r === row && c === column - 1) return { tone: 'side', note: 'left' }
    if (r === row - 1 && c === column - 1) return { tone: 'side', note: 'corner' }
    return { tone: 'plain', note: '' }
  }
}

function frameMark(frame) {
  if (frame.phase === 'build' && frame.active) return buildMark(frame)
  if (frame.phase === 'init') return undefined
  return queryMark(frame)
}

// One sample run for an edge scene. Its matrix, table and answer come from the authored input.
function SampleRun({ id }) {
  const example = EDGE_EXAMPLES[id]
  const sample = buildTrace(parseInput(example.input))
  const final = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <MatrixView {...sample.input} />
    <PrefixTable label="Padded table for the example" sums={final.sums} mark={queryMark(final)} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

// One line per frame. The table is shown for short runs, and only for the last frame of long ones.
function FramesList({ frames }) {
  return <ol>{frames.map((frame, k) => <li key={k}>
    <p>{frame.message}</p>
    {(frames.length <= 3 || k === frames.length - 1) && <PrefixTable label={`Padded table after step ${k + 1}`} sums={frame.sums} mark={frameMark(frame)} />}
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id ?? scene

  if (EDGE_EXAMPLES[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <SampleRun id={id} />
  </>

  const filter = IMPLEMENTATION_FILTERS[id]
  if (filter) {
    const frames = run ? run.frames.filter(filter) : []
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FramesList frames={frames} />
    </>
  }

  if (!run) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  const { matrix, row1, col1, row2, col2 } = run.input
  const final = run.frames.at(-1)
  const lastBuild = run.frames.filter(frame => frame.phase === 'build').at(-1)
  const query = run.frames.find(frame => frame.phase === 'query')
  let body = null

  if (id === 'input-output' || id === 'expected-answer') {
    body = <>
      <MatrixView {...run.input} />
      <p>Query rows {row1}..{row2}, columns {col1}..{col2}. Result: <output>{run.result}</output></p>
    </>
  } else if (id === 'req-rectangle') {
    body = <MatrixView {...run.input} />
  } else if (id === 'req-inclusive') {
    body = <>
      <MatrixView {...run.input} />
      <p>Rows {row1} through {row2} give {row2 - row1 + 1} rows. Columns {col1} through {col2} give {col2 - col1 + 1} columns.</p>
    </>
  } else if (id === 'req-many-queries') {
    body = <PrefixTable label="Table shared by every query" sums={final.sums} />
  } else if (id === 'intuition-block-sum') {
    body = <>
      <PrefixTable label="Block sums" sums={lastBuild.sums}
        mark={(r, c) => (r === row2 + 1 && c === col2 + 1 ? { tone: 'hot', note: 'block' } : { tone: 'plain', note: '' })} />
      <p>The highlighted entry covers rows 0 to {row2} and columns 0 to {col2}.</p>
    </>
  } else if (id === 'intuition-inclusion-exclusion') {
    body = <>
      <PrefixTable label="Inclusion-exclusion corners" sums={query.sums} mark={queryMark(run.input)} />
      <p>{query.message}</p>
    </>
  } else if (id === 'alt-brute-force') {
    const area = (row2 - row1 + 1) * (col2 - col1 + 1)
    body = <>
      <MatrixView {...run.input} />
      <p>This query reads {area} cells, one at a time. Every later query repeats that work.</p>
    </>
  } else if (id === 'alt-row-prefix') {
    const rowPrefix = matrix.map(row => {
      const prefix = [0]
      for (const value of row) prefix.push(prefix[prefix.length - 1] + value)
      return prefix
    })
    body = <>
      <Grid label="Prefix sums along each row" rows={matrix.length} cols={matrix[0].length + 1}
        value={(r, c) => rowPrefix[r][c]}
        mark={(r, c) => {
          if (r < row1 || r > row2) return { tone: 'muted', note: '' }
          if (c === col1) return { tone: 'side', note: '- start' }
          if (c === col2 + 1) return { tone: 'hot', note: '+ end' }
          return { tone: 'plain', note: '' }
        }} />
      <p>Each row in the query costs one subtraction, so a query takes time proportional to the number of rows.</p>
    </>
  } else if (id === 'chosen-strategy') {
    body = <>
      <PrefixTable label="Chosen table" sums={final.sums} mark={queryMark(run.input)} />
      <p>The table is built once. The query reads four entries, so each query is constant time.</p>
    </>
  }

  return <>
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    {body}
  </>
}
