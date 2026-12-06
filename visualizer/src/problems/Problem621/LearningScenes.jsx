// Guided story scenes for Task Scheduler (621). Every beat points at a real trace frame from buildTrace.

const SCENE_PHASES = {
  'scene-count': ['counting'],
  'scene-max-frequency': ['max-freq'],
  'scene-tie-count': ['max-count'],
  'scene-skeleton': ['formula'],
  'scene-answer': ['done'],
}

const NARRATION = {
  init: 'Before counting, we set up an empty tally. The cooldown n is fixed for the whole run, so it sets the spacing we will need later.',
  counting: 'Each task letter adds one to its tally. The tally tells us how often each letter must run, and that is all the counting is for.',
  'max-freq': 'The letter that appears most often is the hardest to space out. Its count decides how many full cooldown blocks we must lay down.',
  'max-count': 'Several letters can share the top count. Each of them needs its own slot in the last row, so we count how many there are.',
  formula: 'Lay the top letter as a skeleton: each gap between its copies holds n idle or other slots, and the final row holds one slot per top letter.',
  done: 'If the tasks are more numerous than the skeleton, they fill every gap and no idle time is needed. Otherwise the skeleton is the answer.',
}

// Returns beats {title, narration, frame} for one scene. Frames come from run.frames, never invented.
export function getLearningSteps({ scene, run } = {}) {
  if (!scene || !run?.frames) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({
      title: scene.title ?? frame.message,
      narration: NARRATION[frame.phase] ?? frame.message,
      frame,
    }))
}

function Tally({ freq, highlight = [] }) {
  const letters = Object.keys(freq)
  if (!letters.length) return <p>No letters counted yet.</p>
  return (
    <div role="img" aria-label="Task tally" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {letters.map(letter => {
        const marked = highlight.includes(letter)
        return (
          <div key={letter} style={{
            minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
            color: 'var(--text)', border: '1px solid var(--border)',
            background: marked ? 'color-mix(in srgb, var(--success) 35%, var(--surface2))' : 'var(--surface)',
          }}>
            <div>{letter}</div>
            <small style={{ fontWeight: 700, color: 'var(--text-muted)' }}>{freq[letter]}</small>
          </div>
        )
      })}
    </div>
  )
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">Nothing to show for this step.</p>
  const { freq, current, maxFreq, maxLetters, maxCount, n, slots, result } = frame
  return (
    <>
      {frame.phase === 'counting' && <p>Counting <strong>{current}</strong>. Cooldown n = {n}.</p>}
      <Tally freq={freq} highlight={frame.phase === 'counting' ? [current] : frame.phase === 'max-count' || frame.phase === 'formula' || frame.phase === 'done' ? maxLetters : []} />
      {frame.phase !== 'init' && frame.phase !== 'counting' && <p>Largest count: <strong>{maxFreq}</strong></p>}
      {(frame.phase === 'max-count' || frame.phase === 'formula' || frame.phase === 'done') && <p>Letters at the top count: <strong>{maxLetters.join(', ') || 'none'}</strong> ({maxCount})</p>}
      {(frame.phase === 'formula' || frame.phase === 'done') && <p role="status">Skeleton slots: ({maxFreq} − 1) × ({n} + 1) + {maxCount} = <strong>{slots}</strong></p>}
      {frame.phase === 'done' && <p role="status">Answer: <strong>{result}</strong></p>}
      <p role="status">{frame.message}</p>
    </>
  )
}
