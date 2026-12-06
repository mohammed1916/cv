// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import DuplicateEmailsScene from './DuplicateEmailsScene'

// Each implementation scene shows the trace frames for one line group of the pseudocode.
const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-count': frame => frame.phase === 'count',
  'impl-scan': frame => frame.phase === 'scan',
  'impl-decide': frame => frame.phase === 'match' || frame.phase === 'skip',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty count map. Nothing has been read yet, so no email has a count.',
  'impl-count': 'Each row adds one to the count of its email. The loop does this for every row before any email is judged, so each total is complete.',
  'impl-scan': 'Walk the distinct emails in sorted order and read each count. The sorted order makes the output deterministic.',
  'impl-decide': 'Compare the count with 1. A count above one means the email is a duplicate and is added to the result once.',
  'impl-done': 'Every distinct email has been checked, so the result lists each duplicated email exactly once.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a list of Person rows, each with an integer id and a text email. The output is the list of emails that appear in more than one row, with each email listed once. The order of the output is sorted by email.',
  'expected-answer': 'An email is reported when its count is greater than one. Counting the whole table first is what makes this correct, because a row can only be judged after every row has been read.',
}

// Replays the frames of one run for the row-and-count picture.
function frameFor(run, test) {
  return run?.frames?.find(test) ?? null
}

// Shows the final output for the current input.
function Outcome({ run }) {
  const output = run?.result ?? []
  return <p>Result for the current input: <output>{output.length ? output.join(', ') : 'no duplicated email'}</output></p>
}

// Shows the frame that performs the first count increase, so the reader sees the count go up.
function FirstCount({ run }) {
  const frame = frameFor(run, f => f.phase === 'count' && f.counts.some(entry => entry.count > 1))
    ?? frameFor(run, f => f.phase === 'count')
  if (!frame) return <p>This step does not run for the current input.</p>
  return <>
    <p>{frame.message}</p>
    <DuplicateEmailsScene run={run} step={frame} />
  </>
}

// Shows the scan frame that compares one distinct email's count with 1.
function FirstComparison({ run }) {
  const frame = frameFor(run, f => f.phase === 'scan' && f.compare)
  if (!frame) return <p>This step does not run for the current input.</p>
  const { left, right, verdict } = frame.compare
  return <section aria-label="Comparison">
    <p>{frame.message}</p>
    <p>{left.label} is <output>{left.value}</output>, compared with {right.label} <output>{right.value}</output>. {verdict}</p>
    <DuplicateEmailsScene run={run} step={frame} />
  </section>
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

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <DuplicateEmailsScene run={run} step={frame} />
    </li>)}</ol>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'impl-first-count') return <FirstCount run={run} />
  if (id === 'impl-first-comparison') return <FirstComparison run={run} />

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
