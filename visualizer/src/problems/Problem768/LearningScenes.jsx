// Guided-story scenes for Problem 768. Every picture is a real trace frame from buildTrace, drawn with the same
// IndexedSequence and StackLane components the interactive view uses, so the highlighted value and the stack of
// chunk maxima always match the code line the frame names.
import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace } from './algorithm.js'

// Implementation scenes show only the frames of one phase. Both "impl-<phase>" ids and bare phase ids are accepted.
const PHASE_BY_SCENE = {
  'impl-start': 'start', 'impl-init': 'start',
  'impl-push': 'push', 'impl-new-chunk': 'push',
  'impl-merge': 'merge', 'impl-pop': 'merge',
  'impl-done': 'done', 'impl-return': 'done',
}
const PHASES = new Set(['start', 'push', 'merge', 'done'])

// Authored inputs for edge scenes; chosen for this visualizer, not taken from any problem statement.
const EDGE_INPUTS = {
  'edge-single': [7],
  'edge-single-element': [7],
  'edge-equal': [3, 3, 3],
  'edge-duplicates': [3, 3, 3],
  'edge-descending': [9, 6, 4, 1],
  'edge-ascending': [1, 4, 6, 9],
  'edge-cascade': [2, 5, 8, 1],
}
const SAMPLE = [2, 5, 3, 8, 6, 1, 9]

const TEXT = {
  'input-output': 'The input is a list of whole numbers. The output is the largest number of consecutive pieces we can cut it into so that sorting each piece separately and gluing them back in order gives the fully sorted list.',
  'expected-answer': 'The stack size in the final picture is the answer for the current input.',
  'intuition-stack': 'A cut is safe only if everything to its left is no larger than everything to its right. Keeping one maximum per chunk on a stack lets a new small value find every chunk it would violate: those chunks sit on top, and merging them keeps only the biggest maximum.',
  'chosen-strategy': 'The monotonic stack is chosen. Each value is pushed once and popped at most once, so the pass is linear and equal values never force a merge.',
  'alt-sorted-compare': 'Another approach sorts a copy and cuts wherever the prefix of the original and the prefix of the sorted copy hold the same multiset of values. It is correct but needs a sort, so it costs O(n log n).',
  'alt-prefix-suffix': 'Another approach precomputes prefix maxima and suffix minima and cuts after position i when the prefix maximum is at most the suffix minimum to its right. It is linear too but uses two extra arrays.',
  'edge-single': 'A single value is already one sorted chunk, so the answer is 1.',
  'edge-single-element': 'A single value is already one sorted chunk, so the answer is 1.',
  'edge-equal': 'Equal values never force a merge because the check is "at least the top", so every copy becomes its own chunk.',
  'edge-duplicates': 'Equal values never force a merge because the check is "at least the top", so every copy becomes its own chunk.',
  'edge-descending': 'When the values only fall, every new value is smaller than the single chunk maximum, so everything merges into one chunk.',
  'edge-ascending': 'When the values only rise, each value starts its own chunk and nothing is ever merged.',
  'edge-cascade': 'A very small value near the end can sweep away several earlier chunks in one merge, leaving only the largest maximum behind.',
}

function phaseFor(id) {
  if (PHASE_BY_SCENE[id]) return PHASE_BY_SCENE[id]
  if (PHASES.has(id)) return id
  return null
}

// Beat title from the frame itself, so the caption names the operation that just happened.
function titleFor(frame, input) {
  const x = input && frame.index >= 0 ? input[frame.index] : undefined
  switch (frame.phase) {
    case 'start': return 'Start with an empty stack of chunk maxima'
    case 'push': return `Value ${x} starts a new chunk`
    case 'merge':
      if (frame.held !== undefined && frame.compare?.op === '<') return `Value ${x} pops chunk maximum ${frame.held}`
      if (frame.held !== undefined) return `Merge another chunk into ${frame.held}`
      return `Push merged maximum ${frame.stack[frame.stack.length - 1]} back`
    default: return `Return ${frame.stack.length} chunk${frame.stack.length === 1 ? "" : "s"}`
  }
}

const toBeat = input => frame => ({
  title: titleFor(frame, input),
  narration: `${frame.message} ${frame.why ?? ''}`.trim(),
  frame,
  step: frame,
})

// Beats for the guided story, built from the real trace frames of the current run (or an authored run for edge scenes).
export function getLearningSteps({ scene, run } = {}) {
  const id = scene?.id ?? scene
  const edge = EDGE_INPUTS[id]
  if (edge) {
    const last = buildTrace(edge).frames.at(-1)
    return [{ title: scene?.title ?? titleFor(last, edge), narration: `${TEXT[id]} ${last.message}`, frame: last, step: last, input: edge }]
  }
  const active = run?.frames?.length ? run : buildTrace(SAMPLE)
  const { frames, input } = active
  const phase = phaseFor(id)
  if (phase) {
    const picked = frames.filter(frame => frame.phase === phase)
    if (picked.length) return picked.map(toBeat(input))
    return [{ title: scene?.title ?? phase, narration: 'This operation does not happen for the current input.', frame: null }]
  }
  if (TEXT[id]) {
    const frame = id === 'intuition-stack' || id === 'chosen-strategy'
      ? frames.find(f => f.phase === 'merge') ?? frames.at(-1)
      : frames.at(-1)
    return [{ title: scene?.title ?? titleFor(frame, input), narration: TEXT[id], frame, step: frame }]
  }
  // Unknown scene id: walk the whole run one frame at a time.
  return frames.map(toBeat(input))
}

export default function LearningScenes({ scene, beat, run, step }) {
  const frame = beat?.frame ?? step ?? run?.frames?.at(-1)
  if (!frame) return <p role="status">{beat?.narration ?? scene?.title ?? 'Enter valid input to see this scene.'}</p>
  const input = beat?.input ?? run?.input ?? []
  const compare = frame.compare
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <IndexedSequence label="Array" length={input.length} active={frame.index} valueAt={i => input[i]} roleAt={i => (i < frame.index ? 'seen' : '')} />
    <StackLane title="Chunk maxima stack" items={frame.stack} note={frame.held !== undefined ? `held: ${frame.held}` : undefined} />
    {compare && <p aria-label="Comparison" style={{ margin: 0 }}>
      <strong>{compare.left.label} {compare.op} {compare.right.label}</strong>: {compare.left.value} {compare.op} {compare.right.value}. {compare.verdict}
    </p>}
    <output aria-label="Chunk count">{frame.phase === 'done' ? 'Maximum chunks' : 'Chunks so far'}: {frame.stack.length}</output>
    <p role="status" style={{ margin: 0 }}>{frame.message}</p>
  </div>
}
