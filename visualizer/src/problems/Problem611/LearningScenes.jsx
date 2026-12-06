// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.

const SCENE_PHASES = {
  sort: ['start'],
  fix: ['fix'],
  compare: ['hit', 'miss'],
  done: ['done'],
}

const NARRATION = {
  start: frame => `The ${frame.sorted.length} side lengths are sorted into ${frame.sorted.join(', ')}. Once sorted, every side smaller than a fixed largest side sits to its left.`,
  fix: frame => `The longest side is now a[${frame.k}] = ${frame.sorted[frame.k]}. The left pointer starts at index ${frame.i} and the right pointer at index ${frame.j}.`,
  hit: frame => `The pair ${frame.sorted[frame.i]} and ${frame.sorted[frame.j]} sums past ${frame.sorted[frame.k]}. Because the list is sorted, every left index from ${frame.i} to ${frame.j - 1} forms a triangle with that right index too, so ${frame.j - frame.i} triples are counted at once. The right pointer moves in.`,
  miss: frame => `The pair ${frame.sorted[frame.i]} and ${frame.sorted[frame.j]} does not sum past ${frame.sorted[frame.k]}. Even the largest partner left cannot rescue this left index, so the left pointer moves right.`,
  done: frame => `Every largest side has been swept. The running total is ${frame.result}, and that is the number of triangles.`,
}

function Strip({ frame }) {
  return (
    <div role="img" aria-label="Sorted side lengths with pointers" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {frame.sorted.map((value, index) => {
        const isLeft = index === frame.i
        const isRight = index === frame.j
        const isLongest = index === frame.k
        const marks = [isLeft && 'i', isRight && 'j', isLongest && 'k'].filter(Boolean).join(' ')
        return (
          <div key={index} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: isLongest ? '2px solid var(--accent, #0d9488)' : '1px solid var(--border)', background: isLeft || isRight ? 'color-mix(in srgb, var(--accent, #0d9488) 25%, var(--surface2))' : 'var(--surface)' }}>
            <div>{value}</div>
            <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{marks}</small>
          </div>
        )
      })}
    </div>
  )
}

// One beat per trace frame that belongs to the scene. Each beat carries the real frame it draws.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const phases = SCENE_PHASES[scene.id]
  if (!phases) return [{ title: scene.title, narration: `${scene.title}.` }]
  if (!run?.frames) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({
      title: scene.title,
      narration: NARRATION[frame.phase](frame),
      frame,
    }))
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? (run ? run.frames.find(f => SCENE_PHASES[scene?.id]?.includes(f.phase)) : null)
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  return (
    <>
      <Strip frame={frame} />
      <p role="status">{beat?.narration ?? NARRATION[frame.phase](frame)}</p>
      <p>Valid triangles counted so far: <strong>{frame.count}</strong></p>
    </>
  )
}
