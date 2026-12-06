import { useState } from 'react'

// Directed learning scenes for problem 774. Every beat is read from a real frame
// produced by buildTrace in algorithm.js; no state is invented here.

export const SCENES = [
  { id: 'bracket', title: 'Bracket the answer' },
  { id: 'probe', title: 'Test guessed limits' },
  { id: 'converge', title: 'Converged limit' },
]

const MAX_PROBE_BEATS = 6

const fmt = value => Number(value).toFixed(4)

// Pick up to `limit` items spread across the list, always keeping the first and last.
function sample(items, limit) {
  if (items.length <= limit) return items
  const picked = []
  for (let i = 0; i < limit; i++) {
    picked.push(items[Math.round((i * (items.length - 1)) / (limit - 1))])
  }
  return picked
}

function probeBeat(frame) {
  const { compare, mid, feasible, iteration, lo, hi } = frame
  const verdict = feasible ? 'feasible, so the limit can shrink' : 'not feasible, so the limit must grow'
  return {
    title: `Guess ${fmt(mid)} (step ${iteration})`,
    narration: `Allow no gap longer than ${fmt(mid)}. The gaps need ${compare.left.value} extra station(s) against a budget of ${compare.right.value}, so this guess is ${verdict}. The range is now [${fmt(lo)}, ${fmt(hi)}].`,
    frame,
  }
}

// Returns the beats for one scene, built from the frames of a buildTrace result.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  const frames = run.frames
  const start = frames.find(f => f.phase === 'start')
  const done = frames.find(f => f.phase === 'done')
  const checks = frames.filter(f => f.phase === 'check')

  if (scene === 'bracket') {
    if (!start) return []
    return [{
      title: 'Bracket the answer',
      narration: `Start with lo = 0 and hi = ${fmt(start.hi)}, the largest existing gap. Adding stations can only shrink gaps, so the answer cannot be larger than that.`,
      frame: start,
    }]
  }

  if (scene === 'probe') {
    return sample(checks, MAX_PROBE_BEATS).map(probeBeat)
  }

  if (scene === 'converge') {
    if (!done) return []
    return [{
      title: 'Converged limit',
      narration: `After the fixed number of halvings the smallest feasible limit is hi = ${fmt(done.hi)}. That is the answer.`,
      frame: done,
    }]
  }

  return []
}

export default function MinimizeMaxDistanceLearning({ run, initialScene = 'bracket' }) {
  const [scene, setScene] = useState(initialScene)
  const [index, setIndex] = useState(0)
  const steps = getLearningSteps({ scene, run })
  const current = steps[Math.min(index, steps.length - 1)]

  const choose = id => {
    setScene(id)
    setIndex(0)
  }

  return (
    <section aria-label="Learning scenes">
      <nav>
        {SCENES.map(s => (
          <button key={s.id} type="button" aria-pressed={s.id === scene} onClick={() => choose(s.id)}>
            {s.title}
          </button>
        ))}
      </nav>
      {current ? (
        <article>
          <h3>{current.title}</h3>
          <p>{current.narration}</p>
          <p>
            <button type="button" disabled={index === 0} onClick={() => setIndex(i => i - 1)}>Previous</button>
            {` ${index + 1} / ${steps.length} `}
            <button type="button" disabled={index >= steps.length - 1} onClick={() => setIndex(i => i + 1)}>Next</button>
          </p>
        </article>
      ) : (
        <p>No steps for this scene.</p>
      )}
    </section>
  )
}
