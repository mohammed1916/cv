// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene reads only frame fields that algorithm.js already emits: diff, result, cursor, mark,
// currentUpdate, running, phase, why and message.

const SCENE_TEXT = {
  'input-output': 'The input is an object with length and updates. Each update [start, end, inc] adds inc to every index from start to end inclusive. Start with zeros, apply every update, and return the array.',
  'expected-answer': 'The answer is the array after all updates. Index i holds the sum of every inc whose range covers i. Nothing is applied to a cell that a range does not reach.',
  'intuition-two-marks': 'Adding inc to a whole range one index at a time repeats work. Instead, record two marks: +inc at the start, and -inc just after the end. A running sum later turns the marks back into the full range.',
  'edge-end-marker': 'When an update ends at the last index, its stop mark falls at position length. That is why the difference array has one spare cell. The extra cell is never added to the result.',
}

const CELL = {
  base: { minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '6px 4px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface)', color: 'var(--text)' },
  mark: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  update: { outline: '2px solid var(--primary)' },
  cursor: { fontWeight: 700, borderColor: 'var(--primary)' },
  empty: { opacity: 0.5, borderStyle: 'dashed' },
}

// A row of numbers. Each cell has a caption under it, and optional style flags.
function NumberStrip({ label, cells }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{ ...CELL.base, ...(cell.style || {}) }}>
      <span>{cell.value === null ? '·' : cell.value}</span>
      <small style={{ fontSize: '0.7em' }}>{cell.caption}</small>
    </span>)}
  </div>
}

// The difference array as it stands in one frame. The mark and the update's bounds are highlighted.
function DifferenceArray({ frame, length }) {
  const cells = frame.diff.map((value, index) => {
    const style = {}
    if (frame.mark === index) Object.assign(style, CELL.mark)
    if (frame.currentUpdate && (index === frame.currentUpdate[0] || index === frame.currentUpdate[1] + 1)) Object.assign(style, CELL.update)
    if (frame.cursor === index) Object.assign(style, CELL.cursor)
    return { value, style, caption: index === length ? `${index} end` : `${index}` }
  })
  return <NumberStrip label="Difference array" cells={cells} />
}

// Shows the running sum and the values already written to the result.
function ResultStrip({ frame, length }) {
  const cells = Array.from({ length }, (_, index) => {
    const value = frame.result[index]
    const style = frame.cursor === index ? CELL.cursor : (value === null || value === undefined ? CELL.empty : {})
    return { value: value ?? null, style, caption: `${index}` }
  })
  return <>
    <p>Running sum: <output>{frame.running ?? '—'}</output></p>
    <NumberStrip label="Result" cells={cells} />
  </>
}

// One scene per kind of decision: the marks written for each update, then the prefix pass, then the finish.
function FrameStory({ frames, length, showResult }) {
  return <>
    {frames.map((frame, index) => <figure key={index} style={{ margin: '8px 0' }}>
      <DifferenceArray frame={frame} length={length} />
      {showResult && <ResultStrip frame={frame} length={length} />}
      <figcaption>{frame.message}</figcaption>
    </figure>)}
  </>
}

function InitialZeros({ run }) {
  const frame = run.frames.find(f => f.phase === 'init')
  if (!frame) return null
  return <>
    <DifferenceArray frame={frame} length={run.input.length} />
    <p>The extra cell at the end is the spare position for a stop mark.</p>
  </>
}

function FinalValues({ run }) {
  const frame = run.frames[run.frames.length - 1]
  return <>
    <NumberStrip label="Final values" cells={run.result.map((value, index) => ({ value, style: CELL.mark, caption: `${index}` }))} />
    <p>Returned array: <output>[{run.result.join(', ')}]</output></p>
    {frame && <p>{frame.why}</p>}
  </>
}

const isMarkFrame = f => f.phase === 'update' || f.phase === 'mark-start' || f.phase === 'mark-end'
const isPrefixFrame = f => f.phase === 'prefix' || f.phase === 'accumulate' || f.phase === 'emit'

// Each frame becomes one beat with its own narration taken from the real frame's reason.
const IMPLEMENTATION = {
  'impl-init': { filter: f => f.phase === 'init', text: 'Create the difference array first. Every cell starts at zero, so nothing is added yet.' },
  'impl-update': { filter: isMarkFrame, text: 'For each update, write only two marks into the difference array. The cells between them are not touched.' },
  'impl-prefix': { filter: isPrefixFrame, text: 'Walk the array from left to right with a running sum. Each step adds one difference, and the sum is that index\'s final value.' },
  'impl-done': { filter: f => f.phase === 'done', text: 'Every index has its value, so the result is complete and is returned.' },
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (text) return [{ title: scene.title, narration: text }]
  const spec = IMPLEMENTATION[scene.id]
  if (!spec) return []
  const frames = run.frames.filter(spec.filter)
  return frames.map(frame => ({ title: scene.title, narration: `${spec.text} ${frame.why}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>No valid input.</p>
  const length = run.input.length

  if (SCENE_TEXT[scene.id]) {
    if (scene.id === 'intuition-two-marks') {
      const frame = run.frames.find(f => f.phase === 'mark-start') || run.frames[0]
      return <>
        <DifferenceArray frame={frame} length={length} />
        <p>{SCENE_TEXT[scene.id]}</p>
      </>
    }
    if (scene.id === 'edge-end-marker') {
      const frame = run.frames.find(f => f.phase === 'mark-end' && f.mark === length) || run.frames.find(f => f.phase === 'mark-end')
      return frame
        ? <><DifferenceArray frame={frame} length={length} /><p>{SCENE_TEXT[scene.id]}</p></>
        : <p>{SCENE_TEXT[scene.id]}</p>
    }
    if (scene.id === 'expected-answer') return <><FinalValues run={run} /><p>{SCENE_TEXT[scene.id]}</p></>
    return <p>{SCENE_TEXT[scene.id]}</p>
  }

  if (scene.id === 'impl-init') return <InitialZeros run={run} />
  if (scene.id === 'impl-update') return <FrameStory frames={run.frames.filter(isMarkFrame)} length={length} showResult={false} />
  if (scene.id === 'impl-prefix') return <FrameStory frames={run.frames.filter(isPrefixFrame)} length={length} showResult />
  if (scene.id === 'impl-done') return <FinalValues run={run} />
  return null
}
