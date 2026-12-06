// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample inputs for edge scenes. They are original examples, not statement examples.
const EDGE_INPUTS = {
  'edge-single': '[6]',
  'edge-reset': '[1,2,1,3,1,1,1]',
  'edge-ties-cancel': '[-3,8,-3,8,8]',
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of integers, and one value appears more than half the time. The output is that value. The list always has such a value, so there is no empty answer.',
  'req-majority': 'More than half means the count is greater than n divided by 2. Five values with three of one value is a majority, but two of one value out of four is not.',
  'intuition-pairs': 'Think of each different value as cancelling a matching value. Two different values remove one vote each, so they can be dropped as a pair. The majority value cannot be fully removed, because it outnumbers all the others combined.',
  'impl-start': 'Start with no candidate and a count of 0, because nothing has been read yet.',
  'impl-adopt': 'When the count is 0, there is no candidate with support. The value being read becomes the new candidate.',
  'impl-vote': 'Compare the value with the candidate. A match adds one vote. A different value cancels one vote.',
  'impl-done': 'Every value has been read. The candidate that survives is the majority value.',
  'edge-single': 'With one value, it is adopted as the candidate and nothing cancels it, so it is the answer.',
  'edge-reset': 'The count can fall back to 0 in the middle of the list. Then the next value starts over as a new candidate. The guarantee still makes the final candidate the majority.',
  'edge-ties-cancel': 'Values that disagree keep cancelling, so the count stays small. The majority value still survives because it is never fully cancelled.',
  'chosen-strategy': 'The vote keeps one candidate and one count, so it reads the list once with O(1) extra space. A hash count gives the same answer but needs a map of every value seen.',
}

const SCENE_FRAMES = {
  'impl-start': 'start',
  'impl-adopt': 'adopt',
  'impl-vote': 'vote',
  'impl-done': 'done',
}

const EDGE_SCENES = Object.keys(EDGE_INPUTS)

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = SCENE_FRAMES[scene.id]
  if (phase) {
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  if (EDGE_SCENES.includes(scene.id)) {
    const sample = traceFor(EDGE_INPUTS[scene.id])
    return sample.frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

function traceFor(input) {
  return buildTrace(parseInput(input))
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  read: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.6 },
  unread: { background: 'var(--surface)', color: 'var(--text)' },
  pointer: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  candidate: { border: '2px solid var(--primary)', fontWeight: 700 },
}

// The list of values. Values already read are dimmed, the value being read is filled, and the candidate has a thick border.
function ValueStrip({ nums, index, candidate }) {
  return <div aria-label="Input values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {nums.map((value, i) => {
      const state = i === index ? 'pointer' : i < index ? 'read' : 'unread'
      const isCandidate = candidate !== null && candidate !== undefined && value === candidate && i <= index
      return <span key={i} style={{ ...CELL.base, ...CELL[state], ...(isCandidate ? CELL.candidate : null) }}>
        <span>{value}</span>
        <small style={{ fontSize: '0.7em' }}>{i === index ? 'reading' : `#${i}`}</small>
      </span>
    })}
  </div>
}

// Candidate and count, shown as the same two labels the code uses.
function VoteState({ candidate, count }) {
  return <dl aria-label="Vote state" style={{ display: 'grid', gridTemplateColumns: 'max-content 1fr', gap: '6px 16px', margin: '8px 0', color: 'var(--text)' }}>
    <dt style={{ color: 'var(--text-muted)' }}>candidate</dt><dd style={{ margin: 0 }}>{candidate ?? 'none'}</dd>
    <dt style={{ color: 'var(--text-muted)' }}>count</dt><dd style={{ margin: 0 }}>{count}</dd>
  </dl>
}

// One frame of the trace: the values, the vote state, and the comparison the code makes.
function FrameView({ frame, nums }) {
  const { index, candidate, count } = frame.snapshot
  return <figure style={{ margin: '8px 0' }}>
    <ValueStrip nums={nums} index={index} candidate={candidate} />
    <VoteState candidate={candidate} count={count} />
    {frame.compare && <p><output>{frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}</output>: {frame.compare.verdict}</p>}
    <figcaption>{frame.message}</figcaption>
  </figure>
}

// The first value's pair of letters: two different values cancel one vote each.
function CancelPairs() {
  const nums = [4, 9, 4, 4, 1]
  const pairs = [[0, 1], [2, 4]]
  return <>
    <ValueStrip nums={nums} index={-1} candidate={null} />
    <p>Pairs of different values: <output>{pairs.map(([a, b]) => `${nums[a]} and ${nums[b]}`).join(', ')}</output> cancel. The remaining 4 is the majority.</p>
  </>
}

// Counts each value directly, to compare with the single-pass vote.
function HashCount({ run }) {
  const counts = new Map()
  for (const v of run.input) counts.set(v, (counts.get(v) ?? 0) + 1)
  const half = run.input.length / 2
  return <>
    <ul>{[...counts].map(([value, c]) => <li key={value}>{value}: {c} {c > half ? '(majority)' : ''}</li>)}</ul>
    <p>The map needs one entry for each value seen, so it uses more space than the single candidate and count.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (SCENE_FRAMES[id] || EDGE_SCENES.includes(id)) {
    const source = EDGE_SCENES.includes(id) ? traceFor(EDGE_INPUTS[id]) : run
    if (!source) return <p>{SCENE_TEXT[id]}</p>
    const phase = SCENE_FRAMES[id]
    const frames = phase ? source.frames.filter(frame => frame.phase === phase) : source.frames
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ol>{frames.map((frame, index) => <li key={index}>
        <FrameView frame={frame} nums={source.input} />
      </li>)}</ol>
    </>
  }

  if (id === 'input-output' || id === 'req-majority') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <ValueStrip nums={run.input} index={-1} candidate={null} />}
  </>

  if (id === 'intuition-pairs') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CancelPairs />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    {run && <HashCount run={run} />}
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
