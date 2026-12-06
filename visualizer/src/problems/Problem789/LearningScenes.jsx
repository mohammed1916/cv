import { useState } from 'react'
import { buildTrace, parseInput } from './algorithm'

export const SCENES = [
  { id: 'distance', title: 'Your distance' },
  { id: 'ghosts', title: 'Check each ghost' },
  { id: 'verdict', title: 'Verdict' },
]

const MAX_GHOST_BEATS = 6
const DEFAULT_INPUT = { ghosts: [[1, 0], [0, 3]], target: [0, 1] }

function capGhostFrames(frames) {
  if (frames.length <= MAX_GHOST_BEATS) return frames
  // Keep the opening checks and always keep the final (deciding) ghost frame.
  return [...frames.slice(0, MAX_GHOST_BEATS - 1), frames[frames.length - 1]]
}

export function getLearningSteps({ scene, run }) {
  const frames = run.frames
  const mineFrame = frames.find(f => f.phase === 'start')
  const ghostFrames = frames.filter(f => f.phase === 'safe' || f.phase === 'caught')
  const doneFrame = frames.find(f => f.phase === 'done')
  const pick = {
    distance: () => [mineFrame],
    ghosts: () => capGhostFrames(ghostFrames),
    verdict: () => [doneFrame],
  }[scene]
  if (!pick) throw new Error(`Unknown scene: ${scene}`)
  return pick().map(f => {
    if (f === mineFrame) {
      return {
        title: 'Measure your own trip',
        narration: `Your walk to [${run.input.target}] takes ${f.mine} moves, counting each step along the grid lines.`,
        frame: f,
      }
    }
    if (f === doneFrame) {
      return {
        title: run.result ? 'No ghost got there first' : 'A ghost wins the race',
        narration: run.result
          ? `Every ghost needs strictly more moves than your ${f.mine}, so you can escape.`
          : 'One ghost matches or beats your move count, so it can wait at the target and catch you.',
        frame: f,
      }
    }
    const i = f.current
    const d = f.compare.left.value
    return {
      title: f.phase === 'caught' ? `Ghost ${i} blocks you` : `Ghost ${i} is too far`,
      narration: f.phase === 'caught'
        ? `Ghost ${i} needs ${d} moves to reach the target, which is not more than your ${f.mine}. The check stops here.`
        : `Ghost ${i} needs ${d} moves, strictly more than your ${f.mine}, so it cannot win this race.`,
      frame: f,
    }
  })
}

export default function EscapeTheGhostsLearning({ run = buildTrace(parseInput(JSON.stringify(DEFAULT_INPUT))) }) {
  const [sceneId, setSceneId] = useState(SCENES[0].id)
  const [index, setIndex] = useState(0)
  const steps = getLearningSteps({ scene: sceneId, run })
  const step = steps[Math.min(index, steps.length - 1)]
  return (
    <section aria-label="Learning scenes">
      <nav aria-label="Scenes">
        {SCENES.map(s => (
          <button key={s.id} type="button" aria-pressed={s.id === sceneId}
            onClick={() => { setSceneId(s.id); setIndex(0) }}>{s.title}</button>
        ))}
      </nav>
      <h3>{step.title}</h3>
      <p>{step.narration}</p>
      <p>Beat {Math.min(index, steps.length - 1) + 1} of {steps.length}</p>
      <button type="button" disabled={index <= 0} onClick={() => setIndex(i => i - 1)}>Previous</button>{' '}
      <button type="button" disabled={index >= steps.length - 1} onClick={() => setIndex(i => i + 1)}>Next</button>
    </section>
  )
}
