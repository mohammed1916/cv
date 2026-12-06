// Scenes for the guided story of problem 775. Every beat is built from a real frame of buildTrace.
// Scene ids are local to this folder; the walkthrough order is wired separately.

const MAX_SCAN_BEATS = 12

export const SCENES = [
  { id: 'setup', title: 'Read the permutation' },
  { id: 'scan', title: 'Check each position' },
  { id: 'verdict', title: 'Decide' },
]

// Picks `cap` frames spread evenly across the list, keeping the first and last.
function spread(list, cap) {
  if (cap <= 0) return []
  if (list.length <= cap) return list
  if (cap === 1) return [list[0]]
  const picked = []
  for (let k = 0; k < cap; k++) picked.push(list[Math.round((k * (list.length - 1)) / (cap - 1))])
  return picked
}

function setupBeat(run, frame) {
  return {
    title: 'Read the permutation',
    narration: `There are ${run.input.length} positions. The question is whether every value stays within one slot of its own index.`,
    frame,
  }
}

function checkBeat(run, frame) {
  const value = run.input[frame.index]
  return {
    title: `Position ${frame.index}`,
    narration: `The value here is ${value}, so it is ${frame.dev} slot${frame.dev === 1 ? '' : 's'} from its home. That is at most 1, so this position passes and the scan moves on.`,
    frame,
  }
}

function violationBeat(run, frame) {
  const value = run.input[frame.index]
  return {
    title: `Position ${frame.index} breaks the rule`,
    narration: `The value ${value} is ${frame.dev} slots from index ${frame.index}. Adjacent swaps can only move a value by one slot, so a jump this large forces a far-apart inversion and the answer is false.`,
    frame,
  }
}

function verdictBeat(run, frame) {
  if (run.result) {
    return {
      title: 'Every position passes',
      narration: 'No value is more than one slot from home, so every inversion is local and the answer is true.',
      frame,
    }
  }
  return {
    title: 'Stop early',
    narration: 'We return false at the first bad position. The positions after it are never needed.',
    frame,
  }
}

// Returns the beats for one scene. Beats come from buildTrace frames; long scans are thinned to a cap.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames) || !Array.isArray(run.input)) return []
  const frames = run.frames

  if (scene === 'setup') {
    return frames.filter(f => f.phase === 'start').slice(0, 1).map(f => setupBeat(run, f))
  }

  if (scene === 'scan') {
    const scanFrames = frames.filter(f => f.phase === 'check' || f.phase === 'violation')
    const violations = scanFrames.filter(f => f.phase === 'violation')
    const checks = scanFrames.filter(f => f.phase === 'check')
    // Violations are always kept; the remaining budget is shared by the passing checks.
    const chosen = new Set([...violations, ...spread(checks, MAX_SCAN_BEATS - violations.length)])
    return scanFrames.filter(f => chosen.has(f)).map(f =>
      f.phase === 'violation' ? violationBeat(run, f) : checkBeat(run, f)
    )
  }

  if (scene === 'verdict') {
    return frames.filter(f => f.phase === 'done').map(f => verdictBeat(run, f))
  }

  return []
}

// Minimal presentation: lists the beats for the chosen scene. The walkthrough supplies `run` and `scene`.
export default function Problem775LearningScenes({ run, scene = 'setup' }) {
  const beats = getLearningSteps({ scene, run })
  const heading = SCENES.find(s => s.id === scene)?.title ?? ''
  return (
    <section aria-label="Learning scene">
      <h3>{heading}</h3>
      <ol>
        {beats.map((beat, i) => (
          <li key={`${beat.frame.phase}-${beat.frame.index}-${i}`}>
            <strong>{beat.title}</strong>
            <p>{beat.narration}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
