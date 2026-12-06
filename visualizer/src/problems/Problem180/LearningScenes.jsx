// Guided-story scenes for Problem 180. Every picture is drawn from the frames of the same run the walkthrough uses.
// The frames carry the id-ordered rows, the current row, the run length, the compared ids and the answers so far.

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-hit': frame => frame.phase === 'hit',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Sort the rows by id and start with no run. The sorted order puts each row next to its neighbour.',
  'impl-scan': 'For each row, compare its id with the previous id and its num with the previous num. Extend the run only when the id is exactly one higher and the num matches.',
  'impl-hit': 'The run has reached three rows, so the num is recorded as an answer.',
  'impl-done': 'Every row has been checked, so the recorded nums are returned in ascending order.',
}

// Narration for every non-implementation scene.
const SCENE_TEXT = {
  'input-output': 'The input is a list of log rows, each with an integer id and an integer num. The output is every num that appears in at least three rows in a row, where the rows are consecutive by id.',
  'expected-answer': 'A value counts only when three rows with consecutive ids all hold it. Seeing it three times somewhere else in the list is not enough.',
  'req-consecutive': 'Rows are consecutive when their ids differ by exactly one. A gap in the ids breaks the run, even when the nums match on both sides of the gap.',
  'req-sorted': 'Ids are not guaranteed to arrive in order, so the rows are sorted by id first. After sorting, every run is a block of neighbours that one pass can read.',
  'intuition-run-counter': 'Keep one counter for the current run. A matching neighbour adds one, and anything else resets the counter to one.',
}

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

const CELL = {
  base: { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 52, padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  answer: { borderColor: '#16a34a' },
}

// The rows in id order. The current row is highlighted and nums that are already answers get a green border.
function OrderedStrip({ frame }) {
  if (!frame.ordered?.length) return <p><em>no rows</em></p>
  return <div aria-label="Rows in id order" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.ordered.map(row => {
      const style = {
        ...CELL.base,
        ...(row.id === frame.current ? CELL.current : {}),
        ...(frame.answers?.includes(row.num) ? CELL.answer : {}),
      }
      return <span key={row.id} style={style}>
        <small style={{ fontSize: '0.7em' }}>id {row.id}</small>
        <b>{row.num}</b>
      </span>
    })}
  </div>
}

// Three slots show the run length against the threshold of three.
function RunSlots({ run }) {
  return <div aria-label="Run length" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', margin: '8px 0' }}>
    {[1, 2, 3].map(slot => <span key={slot} style={{
      width: 28, height: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      borderRadius: '50%', border: '1px solid var(--border)',
      background: run >= slot ? '#4ade80' : 'var(--surface)', color: run >= slot ? '#052e16' : 'var(--text)', fontWeight: run >= slot ? 700 : 400,
    }}>{slot}</span>)}
    <span>{run > 0 ? `${run} in a row` : 'no run yet'}{run >= 3 ? ' (qualifies)' : ' (need 3)'}</span>
  </div>
}

function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label.toLowerCase()} <output>{compare.right.value}</output>. {compare.verdict}
  </p>
}

function AnswerList({ answers }) {
  if (!answers?.length) return <p><em>no answers yet</em></p>
  return <p>Answers so far: {answers.map(num => <output key={num} style={{ marginRight: 6, fontFamily: 'monospace', fontWeight: 700 }}>{num}</output>)}</p>
}

// The frame for one scan step: the sorted rows, the run counter, the comparison and the answers.
function ScanFrame({ frame }) {
  return <>
    <OrderedStrip frame={frame} />
    <RunSlots run={frame.run} />
    <Compare compare={frame.compare} />
    <AnswerList answers={frame.answers} />
  </>
}

// A small tour through every frame of the run, one step at a time, so each scene matches the code it describes.
function RunTrace({ run, filter }) {
  const frames = run.frames.filter(filter)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <ScanFrame frame={frame} />
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    {run ? <RunTrace run={run} filter={IMPLEMENTATION_FILTERS[id]} /> : <p>Enter valid input to see this step.</p>}
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run ? <>
      <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'none'}</output></p>
    </> : <p>Enter valid input to see the result.</p>}
  </>

  if (id === 'req-consecutive') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Example with a gap: ids 1, 2, 4 all hold the same num. Ids 2 and 4 differ by two, so the run stops at 2 and never reaches three.</p>
  </>

  if (id === 'req-sorted') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run ? <OrderedStrip frame={run.frames[0]} /> : <p>Enter valid input to see the sorted rows.</p>}
  </>

  if (id === 'intuition-run-counter') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run ? <RunTrace run={run} filter={frame => frame.phase === 'scan' || frame.phase === 'hit'} /> : <p>Enter valid input to see the counter move.</p>}
  </>

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}
