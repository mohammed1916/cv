import { useState } from 'react'
import { buildTrace, parseInput } from './algorithm.js'

export const SCENES = [
  { id: 'seed', title: 'Seed the heap' },
  { id: 'pop', title: 'Pop the smallest fraction' },
  { id: 'push', title: 'Push the successor' },
  { id: 'skip', title: 'Column exhausted' },
  { id: 'done', title: 'Read the k-th fraction' },
]

const PHASE_FOR_SCENE = { seed: 'start', pop: 'pop', push: 'push', skip: 'skip', done: 'done' }
const MAX_BEATS_PER_SCENE = 8
const DEFAULT_INPUT = { arr: [1, 2, 3, 5], k: 3 }

const ordinal = n => {
  const suffix = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] ?? 'th')
  return `${n}${suffix}`
}

// Evenly sample at most `cap` items, always keeping the first and last.
function capBeats(items, cap) {
  if (items.length <= cap) return items
  const picked = []
  for (let s = 0; s < cap; s++) {
    picked.push(items[Math.round((s * (items.length - 1)) / (cap - 1))])
  }
  return picked.filter((item, idx, arr) => arr.indexOf(item) === idx)
}

function narrate(frame, arr) {
  const fmt = ([i, j]) => `${arr[i]}/${arr[j]}`
  switch (frame.phase) {
    case 'start':
      return {
        title: 'Seed the heap with each column head',
        narration: 'Every denominator column starts at numerator index 0. Those first fractions go into a min-heap, so its root is the smallest of them.',
      }
    case 'pop':
      return {
        title: `Pop the ${ordinal(frame.round)} smallest`,
        narration: `The heap root ${frame.current ? fmt(frame.current) : ''} is the smallest fraction not yet taken. Removing it counts as one step toward k.`,
      }
    case 'push':
      return {
        title: 'Push the next fraction in the same column',
        narration: `The popped fraction had numerator index ${frame.current[0] - 1}, so its column still has an unused entry. The new candidate is ${fmt(frame.current)}.`,
      }
    case 'skip':
      return {
        title: 'Nothing to push for this column',
        narration: 'The next numerator index would reach the denominator index, so this column has no fraction left. The heap is not changed.',
      }
    case 'done':
      return {
        title: `Heap top is the ${ordinal(frame.round)} smallest`,
        narration: `After ${frame.round - 1} pops the root holds the answer. Its numerator and denominator form the result.`,
      }
    default:
      return { title: frame.phase, narration: frame.message }
  }
}

// Beats for one scene (or all scenes when `scene` is omitted), built only from buildTrace frames.
export function getLearningSteps({ scene, run } = {}) {
  const input = run?.input ?? DEFAULT_INPUT
  const trace = run?.frames ? run : buildTrace(parseInput(JSON.stringify(input)))
  const arr = trace.input.arr
  const sceneIds = scene ? [scene] : SCENES.map(s => s.id)
  const beats = []
  for (const id of sceneIds) {
    const phase = PHASE_FOR_SCENE[id]
    if (!phase) continue
    const frames = trace.frames.filter(f => f.phase === phase)
    for (const frame of capBeats(frames, MAX_BEATS_PER_SCENE)) {
      const { title, narration } = narrate(frame, arr)
      beats.push({ title, narration, frame })
    }
  }
  return beats
}

export default function LearningScenes({ input = DEFAULT_INPUT }) {
  const [sceneId, setSceneId] = useState(SCENES[0].id)
  const [index, setIndex] = useState(0)
  const beats = getLearningSteps({ scene: sceneId, run: buildTrace(parseInput(JSON.stringify(input))) })
  const beat = beats[Math.min(index, beats.length - 1)]

  return (
    <section aria-label="Learning scenes">
      <div role="group" aria-label="Scenes">
        {SCENES.map(s => (
          <button key={s.id} type="button" aria-pressed={s.id === sceneId} onClick={() => { setSceneId(s.id); setIndex(0) }}>
            {s.title}
          </button>
        ))}
      </div>
      {beat ? (
        <article>
          <h3>{beat.title}</h3>
          <p>{beat.narration}</p>
          <p>{beat.frame.message}</p>
          <button type="button" disabled={index === 0} onClick={() => setIndex(i => i - 1)}>Previous</button>
          <span> {index + 1} / {beats.length} </span>
          <button type="button" disabled={index >= beats.length - 1} onClick={() => setIndex(i => i + 1)}>Next</button>
        </article>
      ) : <p>No beats for this scene.</p>}
    </section>
  )
}
