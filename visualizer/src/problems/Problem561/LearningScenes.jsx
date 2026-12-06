// Guided-story scenes for Problem 561. Every picture and beat is read from the real trace frames in algorithm.js.
const PHASE_OF_SCENE = { sort: 'sort', iterate: 'iterate', sum_pair: 'sum_pair', done: 'done' }

const NOTE = {
  sort: 'Sorting puts close values next to each other, so each neighbour pair loses as little as possible.',
  iterate: 'Stepping by two means every number belongs to exactly one pair.',
  sum_pair: 'The first value of a sorted pair is the smaller one, so it is the value that the total keeps.',
  done: 'Every pair has contributed its minimum, so the total is the answer.',
}

const TEXT = {
  'problem-goal': [
    'You are given 2n integers, and you must group them into n pairs.',
    'For each pair, only the smaller value counts, and the goal is to make the sum of those minimums as large as possible.',
    'The answer is that largest possible sum.',
  ],
}

// Beats for one scene. Phase scenes come from the trace; text scenes need no run.
export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id].join(' ') }]
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return [{ title: scene.title, narration: `${scene.title}.` }]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return []
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.why} ${NOTE[phase]}`,
    frame,
  }))
}

// Shows the sorted row with pair markers and the counted minimums, drawn from one frame.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!frame) return <p>Enter valid input to see this scene.</p>
  const { original, sorted, index, chosen, total } = frame
  const current = position => index >= 0 && (position === index || position === index + 1)
  return <div className="ap-learn" data-scene={scene?.id}>
    <p>Original: <code>[{original.join(', ')}]</code></p>
    {sorted === null
      ? <p>The numbers are not sorted yet.</p>
      : <div role="img" aria-label="Sorted numbers" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {sorted.map((value, position) => {
          const counted = chosen.includes(position)
          const style = {
            minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
            color: 'var(--text)', border: current(position) ? '2px solid #f97316' : counted ? '2px solid #0ea5e9' : '1px solid var(--border)',
            background: current(position) ? '#ffedd5' : counted ? '#e0f2fe' : 'var(--surface2)',
          }
          return <div key={position} style={style}>
            <div>{value}</div>
            <small style={{ color: 'var(--text-muted)' }}>{position}</small>
          </div>
        })}
      </div>}
    <p>Running total: <strong>{total}</strong></p>
  </div>
}
