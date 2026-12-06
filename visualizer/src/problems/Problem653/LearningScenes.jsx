// Scenes for the guided story. Pictures come from the trace frames produced by buildTrace in algorithm.js.
const PHASE_OF_SCENE = { start: 'start', inspect: 'move', update: 'move', move: 'move', hit: 'hit', done: 'done' }

const NARRATION = {
  start: frame => `The in-order walk lists the tree values from smallest to largest: ${frame.sorted.join(', ')}. The left pointer starts on the smallest value and the right pointer on the largest.`,
  move: frame => frame.sum < frame.k
    ? `The pair sum ${frame.sum} is short of ${frame.k}. The left value cannot reach ${frame.k} with any partner at or left of the right pointer, because those partners are no larger, so it is dropped and the left pointer moves right.`
    : `The pair sum ${frame.sum} is more than ${frame.k}. The right value cannot reach ${frame.k} with any partner at or right of the left pointer, because those partners are no smaller, so it is dropped and the right pointer moves left.`,
  hit: frame => `${frame.sorted[frame.l]} and ${frame.sorted[frame.r]} are two different tree nodes, and together they make ${frame.k}. The answer is true.`,
  done: frame => frame.found
    ? 'A pair was found before the pointers crossed, so the answer is true.'
    : 'The pointers met without a pair summing to the target. The answer is false.',
}

// Sorted values as cells, with l and r marking the live pointers.
function SortedStrip({ sorted, l, r }) {
  return <div role="img" aria-label="Sorted tree values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {sorted.map((value, i) => {
      const inWindow = i >= l && i <= r
      const role = i === l && i === r ? 'l = r' : i === l ? 'l' : i === r ? 'r' : ''
      return <div key={i} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background: inWindow ? 'color-mix(in srgb, var(--success) 25%, var(--surface2))' : 'var(--surface)', opacity: inWindow ? 1 : 0.5 }}>
        <div>{value}</div>
        <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{role}</small>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  return <>
    <SortedStrip sorted={frame.sorted} l={frame.l} r={frame.r} />
    <p>Target k: <strong>{frame.k}</strong></p>
    {frame.sum !== null && frame.sum !== undefined
      ? <p role="status">sorted[{frame.l}] + sorted[{frame.r}] = {frame.sorted[frame.l]} + {frame.sorted[frame.r]} = <strong>{frame.sum}</strong></p>
      : <p role="status">No pair sum is being tested in this step.</p>}
  </>
}

// One beat per relevant trace frame. The scene id selects which phase of the trace it shows.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames) return []
  const phase = PHASE_OF_SCENE[scene.id] ?? PHASE_OF_SCENE[scene.phase]
  if (!phase) return [{ title: scene.title, narration: `${scene.title}.`, frame: null }]
  const frames = run.frames.filter(f => f.phase === phase)
  if (!frames.length) {
    return [{ title: scene.title, narration: 'This input never reaches this step: the search finishes before it.', frame: null }]
  }
  return frames.map(frame => ({ title: scene.title, narration: NARRATION[phase](frame), frame }))
}
