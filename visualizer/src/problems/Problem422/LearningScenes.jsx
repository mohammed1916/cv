// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Scene ids are listed in SCENES so the story wiring can refer to them; the shared story
// guide is not edited here.

export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'req-mirror-cell', title: 'Mirror cell rule' },
  { id: 'req-missing-mirror', title: 'Missing mirror' },
  { id: 'impl-start', title: 'Start' },
  { id: 'impl-row', title: 'Next row' },
  { id: 'impl-check', title: 'Check a cell' },
  { id: 'impl-match', title: 'Matching pair' },
  { id: 'impl-stop', title: 'Stop early' },
  { id: 'impl-done', title: 'Finish' },
]

const TEXT = {
  'input-output': 'The input is a JSON array of lowercase words. The output is true when the words form a square, and false otherwise. A square means the k-th word reads the same as the k-th column.',
  'expected-answer': 'Read the grid row by row, then read the same index down the columns. If the row and the column match for every index, the answer is true. One mismatched letter is enough to answer false.',
  'req-mirror-cell': 'Cell (i, j) is the letter at row i, position j. Its mirror is cell (j, i), which is the letter at row j, position i. The square holds only when every cell equals its mirror.',
  'req-missing-mirror': 'Rows can have different lengths, so some mirror cells may not exist. If the row index j is past the last word, or word j is too short, there is nothing to compare with. That case is a failure.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-row': frame => frame.phase === 'row',
  'impl-check': frame => frame.phase === 'check_cell',
  'impl-match': frame => frame.phase === 'match',
  'impl-stop': frame => frame.phase === 'mismatch' || frame.phase === 'shape_fail',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start by reading the number of words. Nothing is compared yet, so the check begins from the top row.',
  'impl-row': 'Move to the next row. Its cells are checked one at a time, from the first column.',
  'impl-check': 'For the current cell, look at its mirror. The two letters must be equal for the square to hold.',
  'impl-match': 'The cell and its mirror agree, so the loop keeps going with the next cell.',
  'impl-stop': 'The loop stops at this cell because the square fails here. There is no need to check anything else.',
  'impl-done': 'Every row was checked, and every cell matched its mirror. The answer is true.',
}

// Fixed teaching examples, written for this page. They are not statement examples.
const SQUARE = ['abc', 'bdx', 'cxz']
const RAGGED = ['abc', 'b']

// Replays nothing: the grid only needs the cell being checked, its mirror and the word list.
function Grid({ words, i = null, j = null, mirror = null }) {
  const width = Math.max(...words.map(word => word.length))
  return <div aria-label="Word grid" style={{ display: 'inline-grid', gap: 4, gridTemplateColumns: `repeat(${width}, minmax(30px, auto))`, margin: '8px 0' }}>
    {words.map((word, row) => Array.from({ length: width }, (_, col) => {
      const letter = word[col]
      if (letter === undefined) return <span key={`${row}-${col}`} />
      const current = row === i && col === j
      const pair = i !== null && row === j && col === i
      const style = {
        minWidth: 30, textAlign: 'center', fontFamily: 'monospace', fontWeight: current || pair ? 700 : 400,
        padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)',
        background: current ? 'var(--primary)' : pair ? 'var(--surface-strong, var(--surface))' : 'var(--surface)',
        color: current ? 'var(--on-primary, #fff)' : 'var(--text)',
        outline: pair ? '2px solid var(--primary)' : 'none',
      }
      return <span key={`${row}-${col}`} style={style} aria-label={`cell ${row},${col} ${letter}`}>{letter}</span>
    }))}
    {i !== null && mirror !== null && <p style={{ gridColumn: '1 / -1', margin: 0 }}>
      Cell ({i}, {j}) = <output>{words[i]?.[j]}</output> against mirror ({j}, {i}) = <output>{mirror}</output>
    </p>}
  </div>
}

function Outcome({ run }) {
  return <>
    <Grid words={run.input} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

function MirrorExample() {
  return <>
    <Grid words={SQUARE} i={0} j={2} mirror={SQUARE[2][0]} />
    <p>In this grid, cell (0, 2) is compared with (2, 0). Both hold the letter c, so the pair agrees.</p>
  </>
}

function MissingMirrorExample() {
  return <>
    <Grid words={RAGGED} i={0} j={2} mirror={null} />
    <p>Row 0 has a third cell, but there is no row 2, so cell (0, 2) has no mirror. The answer is false.</p>
  </>
}

// Shows the frames of one kind for the current run, each with the grid at that moment.
function ImplementationFrames({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <Grid words={run.input} i={frame.i} j={frame.j} mirror={frame.mirror} />
  </li>)}</ol>
}

// Narration beats for the story. Implementation scenes add one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationFrames run={run} filter={IMPLEMENTATION_FILTERS[id]} />

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-mirror-cell') return <>
    <p>{TEXT[id]}</p>
    <MirrorExample />
  </>

  if (id === 'req-missing-mirror') return <>
    <p>{TEXT[id]}</p>
    <MissingMirrorExample />
  </>

  return <p>{TEXT[id] ?? scene.title}</p>
}
