// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const IMPLEMENTATION_FILTERS = {
  'impl-init': frame => frame.phase === 'init',
  'impl-match': frame => frame.phase === 'match',
  'impl-adopt': frame => frame.phase === 'adopt',
  'impl-cancel': frame => frame.phase === 'cancel',
  'impl-verify': frame => frame.phase === 'verify' && frame.activeLine === 11,
  'impl-done': frame => frame.phase === 'done',
}

const SCENE_TEXT = {
  'input-output': 'The input is a JSON array of integers. The output is every value that occurs more than n/3 times, in ascending order. The output may be empty.',
  'req-two-candidates': 'A value that occurs more than n/3 times must fill more than a third of the array. At most two values can do that, so the method only needs to track two candidates.',
  'expected-answer': 'The answer is the list of verified candidates. A candidate that survives the voting pass is not yet an answer until its full count is checked.',
  'impl-init': 'Start with two empty candidate slots, each with zero votes. Neither slot names a value yet.',
  'impl-match': 'When the element equals a candidate that is already in a slot, that slot gains one vote. The code checks slot 1 first, then slot 2.',
  'impl-adopt': 'When the element matches neither candidate and a slot is empty, the element takes that slot with one vote.',
  'impl-cancel': 'When the element matches neither candidate and both slots hold votes, each slot loses one vote. This is how a value that is not frequent gets cancelled out.',
  'impl-verify': 'Voting alone does not prove a count. Each surviving candidate is counted across the whole array, and it is kept only when three times its count is more than n.',
  'impl-done': 'Every element has been read and every candidate has been verified, so the verified values are returned in ascending order.',
}

const CELL_HINT = 'Shows the array as tiles. The current element is highlighted, and elements already read are shaded.'

// Authored edge input, used when the current run has no frame for a scene.
const SAMPLE_INPUT = '[6, 6, 1, 6, 2, 2, 3]'

// Narration beats for one scene. Frame-based scenes produce one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function Tiles({ values, current, processed, hits = [] }) {
  return <div aria-label="Array elements" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0' }}>
    {values.map((value, index) => {
      const isCurrent = index === current
      const isDone = index < processed
      const isHit = hits.includes(index)
      return <div key={index} aria-label={`index ${index} value ${value}`} style={{
        minWidth: 40, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', borderRadius: 6,
        border: '1px solid var(--border)',
        background: isCurrent ? '#fbbf24' : isHit ? '#dcfce7' : isDone ? '#e0f2fe' : 'var(--surface)',
        color: isCurrent || isDone || isHit ? '#0f172a' : 'var(--text)',
        fontWeight: isCurrent ? 700 : 400,
      }}>
        <small style={{ display: 'block' }}>{index}</small>
        <strong>{value}</strong>
      </div>
    })}
  </div>
}

function Slots({ frame }) {
  const text = (candidate, votes) => (candidate === null ? 'empty' : `${candidate} with ${votes} vote${votes === 1 ? '' : 's'}`)
  return <div aria-label="Candidate slots" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '8px 0' }}>
    <div style={{ padding: 8, border: '1px solid var(--border)', borderRadius: 6 }}>
      <span>Slot 1</span> <output>{text(frame.cand1, frame.votes1)}</output>
    </div>
    <div style={{ padding: 8, border: '1px solid var(--border)', borderRadius: 6 }}>
      <span>Slot 2</span> <output>{text(frame.cand2, frame.votes2)}</output>
    </div>
  </div>
}

function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}. {compare.verdict}
  </p>
}

// One frame of the voting pass: the tiles, the two slots, and the comparison for this element.
function VotingFrame({ run, frame }) {
  return <>
    <Tiles values={run.input} current={frame.index} processed={frame.processed} />
    <Slots frame={frame} />
    <Compare compare={frame.compare} />
  </>
}

// Verification: each surviving candidate is counted against n/3.
function VerifyFrame({ run, frame }) {
  const n = run.input.length
  const hits = run.input.map((value, index) => (frame.result.includes(value) ? index : -1)).filter(index => index >= 0)
  return <>
    <Tiles values={run.input} current={-1} processed={n} hits={hits} />
    <Slots frame={frame} />
    <ul aria-label="Verification counts" style={{ margin: '8px 0', paddingLeft: 18 }}>
      {frame.checks.map(check => <li key={check.value} style={{ color: check.keep ? '#15803d' : '#b91c1c', fontWeight: check.keep ? 700 : 400 }}>
        {check.value} occurs {check.count} times, so three times the count is {3 * check.count} against n = {n}: {check.keep ? 'kept' : 'discarded'}
      </li>)}
    </ul>
    <p>Result so far: <output>{frame.result.length ? frame.result.join(', ') : 'none yet'}</output></p>
  </>
}

function Outcome({ run }) {
  const n = run.input.length
  return <>
    <Tiles values={run.input} current={-1} processed={n} hits={run.input.map((v, i) => i).filter(i => run.result.includes(run.input[i]))} />
    <p>n = {n}. Result: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
  </>
}

function SampleOutcome() {
  const sample = buildTrace(parseInput(SAMPLE_INPUT))
  return <>
    <p>Example input: <code>{SAMPLE_INPUT}</code></p>
    <Outcome run={sample} />
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.description ?? scene.title

  if (IMPLEMENTATION_FILTERS[id]) {
    const frame = beat?.frame
    if (!frame) return <p>This step does not run for the current input.</p>
    return <>
      <p>{frame.message}</p>
      {id === 'impl-verify' ? <VerifyFrame run={run} frame={frame} /> : <VotingFrame run={run} frame={frame} />}
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{text}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-two-candidates') return <>
    <p>{text}</p>
    <p>{CELL_HINT}</p>
    <SampleOutcome />
  </>

  return <p>{text}</p>
}
