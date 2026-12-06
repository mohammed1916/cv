// Scenes for the guided story. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-impossible', label: 'Two digits that sum to 1', input: { k: 2, n: 1 } },
  { sceneId: 'edge-exact-pair', label: 'Two digits that sum to 3', input: { k: 2, n: 3 } },
  { sceneId: 'edge-all-digits', label: 'Nine digits that sum to 45', input: { k: 9, n: 45 } },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-enter': frame => frame.phase === 'enter',
  'impl-check': frame => frame.phase === 'record' || frame.phase === 'reject' || frame.phase === 'prune',
  'impl-choose': frame => frame.phase === 'choose',
  'impl-unchoose': frame => frame.phase === 'unchoose',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty path and the full target. Nothing has been chosen yet.',
  'impl-enter': 'Each call first compares the path length with k and checks the remaining sum. The next digit must be at least the start digit.',
  'impl-check': 'A call stops here when the path is full, or when the remaining sum is not positive. A full path is recorded only when its remaining sum is exactly 0.',
  'impl-choose': 'The loop appends one digit, then the deeper call may use only larger digits. This is why each set is built in ascending order.',
  'impl-unchoose': 'After the deeper call returns, the digit is removed so the next digit in the loop can be tried.',
  'impl-done': 'The loop over all digits is finished, so the recorded sets are the answer.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is k and n. The output lists every set of k different digits from 1 to 9 whose sum is n. Each set is listed once, with its digits in ascending order.',
  'rule-distinct': 'A digit can be used at most once. Digits are chosen in ascending order, so the set {3, 5} is produced from the choice 3 followed by 5, and never again from 5 followed by 3.',
  'rule-prune': 'Every digit is positive, so adding a digit lowers the remaining sum. Once the remaining sum is 0 or less with digits still to add, no later digit can help, so that branch is cut off.',
  'edge-impossible': 'With k = 2 and n = 1 the smallest possible sum is 1 + 2 = 3, so no set can match. The search runs, every branch is cut off, and the result is empty.',
  'edge-exact-pair': 'With k = 2 and n = 3 the only set is {1, 2}. The first digit 1 leaves a remaining sum of 2, and the second digit 2 makes it exactly 0.',
  'edge-all-digits': 'With k = 9 the only set is all digits from 1 to 9, and its sum is 45. This tests the case where the path grows to the full length of the digit range.',
  'intuition-backtrack': 'Backtracking tries one digit, explores every completion that uses it, then removes it and tries the next digit. One shared path is changed one digit at a time, so no copies are made during the search.',
  'chosen-strategy': 'The search tries digits in ascending order, prunes when the remaining sum is not positive, and records only full paths that sum to n. It explores at most 2^9 digit subsets, each with at most 9 loop steps.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const DIGITS = Array.from({ length: 9 }, (_, index) => index + 1)

// The keypad 1-9. Used digits are on the path, the current digit is being appended or removed,
// and digits below the start are not allowed in this call.
function Keypad({ path = [], digit = null, start = null }) {
  return <div aria-label="Digits 1 to 9" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {DIGITS.map(value => {
      const used = path.includes(value)
      const current = digit === value
      const skipped = start !== null && value < start
      return <span key={value} style={{
        width: 32, height: 32, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'monospace', fontWeight: 700, borderRadius: 6, border: '1px solid var(--border)',
        background: current ? '#fbbf24' : used ? 'var(--primary)' : 'var(--surface)',
        color: current ? '#111827' : used ? 'var(--on-primary, #fff)' : 'var(--text)',
        opacity: skipped ? 0.35 : 1,
      }}>{value}</span>
    })}
  </div>
}

// Shows one frame: the keypad, the path chips, the remaining sum, and the comparison that decides the step.
function FrameView({ run, frame }) {
  return <figure style={{ margin: '8px 0' }}>
    <Keypad path={frame.path} digit={frame.digit} start={frame.start} />
    <div aria-label="Current path" style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
      <span>Path:</span>
      {frame.path.length === 0 ? <small>empty</small>
        : frame.path.map((value, index) => <span key={`${index}-${value}`} style={{ padding: '4px 8px', border: '1px solid var(--primary)', borderRadius: 4, fontFamily: 'monospace', fontWeight: 700 }}>{value}</span>)}
    </div>
    <p style={{ margin: '6px 0 0' }}>
      Digits chosen: <b>{frame.path.length}</b> of k = {run.input.k}. Remaining sum: <b>{frame.remaining ?? run.input.n}</b> (target {run.input.n}).
    </p>
    {frame.compare && <p style={{ margin: '4px 0 0' }}>
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
    {frame.result.length > 0 && <p style={{ margin: '4px 0 0' }}>Recorded so far: {frame.result.map(combo => `[${combo.join(', ')}]`).join(' ')}</p>}
  </figure>
}

// Edge examples run their own trace, so the scene shows that run and not the current input.
function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(JSON.stringify(example.input)))
  const last = sample.frames.at(-1)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <p>Result for this example: <output>{sample.result.length === 0 ? 'no combinations' : sample.result.map(combo => `[${combo.join(', ')}]`).join(' ')}</output></p>
    <p>{last.why}</p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <FrameView run={run} frame={frame} />
      <p>{frame.why}</p>
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <EdgeExample scene={scene} />

  if (id === 'rule-distinct') return <>
    <Keypad path={[3]} digit={5} start={4} />
    <p>After choosing 3, the deeper call starts at 4, so digits 1 to 3 are not offered again in this branch. Choosing 5 next gives the set {3, 5}.</p>
  </>

  if (id === 'rule-prune') return <>
    <p>Example: with n = 7 and a path of [6], the remaining sum is 1. Appending 2 makes the remaining sum -1 with the path not yet full, so the deeper call is pruned at once.</p>
  </>

  if (id === 'intuition-backtrack' || id === 'chosen-strategy' || id === 'input-output') {
    const frame = run.frames.find(f => f.phase === 'choose') ?? run.frames[0]
    return <>
      {frame && <FrameView run={run} frame={frame} />}
      <p>{SCENE_TEXT[id]}</p>
    </>
  }

  return null
}
