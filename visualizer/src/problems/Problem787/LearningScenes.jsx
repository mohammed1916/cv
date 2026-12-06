import { useState } from 'react'
import { buildTrace, parseInput } from './algorithm'

export const SCENES = [
  { id: 'start', title: 'Seed the queue' },
  { id: 'expand', title: 'Pop and skip' },
  { id: 'relax', title: 'Push flights' },
  { id: 'answer', title: 'Answer' },
]

const MAX_BEATS = 16

const SCENE_PHASES = {
  start: ['start'],
  expand: ['pop', 'skip'],
  relax: ['push'],
  answer: ['found', 'done'],
}

const PHASE_TITLES = {
  start: 'Seed the queue',
  pop: 'Pop the cheapest state',
  skip: 'Skip a dominated state',
  push: 'Push a flight',
  found: 'Destination reached',
  done: 'Final answer',
}

// Evenly sample at most MAX_BEATS items, always keeping the first and last.
function capBeats(items, max = MAX_BEATS) {
  if (items.length <= max) return items
  const out = []
  for (let i = 0; i < max; i++) {
    out.push(items[Math.round((i * (items.length - 1)) / (max - 1))])
  }
  return out
}

export function getLearningSteps({ scene = 'start', run } = {}) {
  if (!run || !Array.isArray(run.frames)) return []
  const phases = SCENE_PHASES[scene] || SCENE_PHASES.start
  const picked = run.frames.filter(f => phases.includes(f.phase))
  return capBeats(picked).map(frame => ({
    title: PHASE_TITLES[frame.phase] || frame.phase,
    narration: frame.message,
    frame,
  }))
}

const DEFAULT_INPUT = '{"n":5,"flights":[[0,1,7],[1,2,7],[0,3,20],[3,2,3],[2,4,4],[1,4,30]],"src":0,"dst":4,"k":2}'

export default function CheapestFlightsScenes({ input = DEFAULT_INPUT }) {
  const [sceneId, setSceneId] = useState('start')
  const [index, setIndex] = useState(0)
  const run = buildTrace(parseInput(input))
  const beats = getLearningSteps({ scene: sceneId, run })
  const at = Math.min(index, Math.max(beats.length - 1, 0))
  const beat = beats[at]

  const pick = id => {
    setSceneId(id)
    setIndex(0)
  }

  return (
    <section aria-label="Cheapest flights learning scenes">
      <nav aria-label="Scenes">
        {SCENES.map(s => (
          <button key={s.id} type="button" aria-pressed={s.id === sceneId} onClick={() => pick(s.id)}>
            {s.title}
          </button>
        ))}
      </nav>
      {beat ? (
        <article>
          <h3>{beat.title}</h3>
          <p>{beat.narration}</p>
          <p>Best known price per city: {beat.frame.best.map(x => (x === Infinity ? '-' : x)).join(', ')}</p>
          <p>Queued states: {beat.frame.heap.length ? beat.frame.heap.join(' | ') : 'none'}</p>
        </article>
      ) : (
        <p>No beats in this scene for this input.</p>
      )}
      <div>
        <button type="button" disabled={at <= 0} onClick={() => setIndex(at - 1)}>Previous</button>
        <span> {beats.length ? `${at + 1} / ${beats.length}` : '0 / 0'} </span>
        <button type="button" disabled={at >= beats.length - 1} onClick={() => setIndex(at + 1)}>Next</button>
      </div>
    </section>
  )
}
