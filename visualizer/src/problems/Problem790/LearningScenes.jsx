import { useState } from 'react'
import { buildTrace } from './algorithm'

export const SCENES = [
  { id: 'seed', title: 'Seed the table' },
  { id: 'recurrence', title: 'Apply the recurrence' },
  { id: 'answer', title: 'Read the answer' },
]

const MAX_STEP_BEATS = 8

// Pick at most `cap` items from a list, always keeping the first and last so the trace starts and ends correctly.
function sampleEvenly(items, cap) {
  if (items.length <= cap) return items
  const picked = []
  for (let k = 0; k < cap; k++) {
    const index = Math.round((k * (items.length - 1)) / (cap - 1))
    if (picked[picked.length - 1] !== items[index]) picked.push(items[index])
  }
  return picked
}

export function getLearningSteps({ scene, run }) {
  const trace = run ?? buildTrace(6)
  const frames = trace.frames ?? []
  const n = trace.input

  if (scene === 'seed') {
    return frames
      .filter(frame => frame.phase === 'base')
      .map(frame => ({
        title: 'Known widths',
        narration: `Before any work, the table holds the widths 0, 1 and 2. Those are ${frame.dp.slice(0, 3).join(', ')}. Every later width is built from them.`,
        frame,
      }))
  }

  if (scene === 'recurrence') {
    const steps = frames.filter(frame => frame.phase === 'step')
    return sampleEvenly(steps, MAX_STEP_BEATS).map(frame => {
      const [prev, older] = frame.reads
      return {
        title: `Width ${frame.i}`,
        narration: `Width ${frame.i} takes twice the count for width ${prev} (${frame.dp[prev]}) and adds the count for width ${older} (${frame.dp[older]}). The new entry is ${frame.dp[frame.i]}.`,
        frame,
      }
    })
  }

  if (scene === 'answer') {
    return frames
      .filter(frame => frame.phase === 'done')
      .map(frame => ({
        title: 'Answer',
        narration: `The loop stops at width ${n}. The number of tilings of a 2 by ${n} board is ${frame.result}.`,
        frame,
      }))
  }

  return []
}

function FrameTable({ frame }) {
  const reads = frame.reads ?? []
  return (
    <table aria-label="Tilings by width">
      <thead>
        <tr>
          <th scope="col">width</th>
          <th scope="col">tilings</th>
          <th scope="col">note</th>
        </tr>
      </thead>
      <tbody>
        {frame.dp.map((value, width) => (
          <tr key={width} data-active={width === frame.i ? 'true' : undefined}>
            <td>{width}</td>
            <td>{value}</td>
            <td>{reads.includes(width) ? 'read now' : ''}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function LearningScenes({ run, initialScene = 'seed' }) {
  const trace = run ?? buildTrace(6)
  const [sceneId, setSceneId] = useState(initialScene)
  const [beatIndex, setBeatIndex] = useState(0)

  const beats = getLearningSteps({ scene: sceneId, run: trace })
  const beat = beats[Math.min(beatIndex, beats.length - 1)]

  const changeScene = id => {
    setSceneId(id)
    setBeatIndex(0)
  }

  return (
    <section aria-label="Learning scenes">
      <nav aria-label="Scenes">
        {SCENES.map(scene => (
          <button key={scene.id} type="button" aria-pressed={scene.id === sceneId} onClick={() => changeScene(scene.id)}>
            {scene.title}
          </button>
        ))}
      </nav>
      {beat ? (
        <>
          <h3>{beat.title}</h3>
          <p>{beat.narration}</p>
          <FrameTable frame={beat.frame} />
          <div>
            <button type="button" disabled={beatIndex === 0} onClick={() => setBeatIndex(i => Math.max(0, i - 1))}>
              Previous
            </button>
            <span aria-live="polite">
              {beatIndex + 1} of {beats.length}
            </span>
            <button
              type="button"
              disabled={beatIndex >= beats.length - 1}
              onClick={() => setBeatIndex(i => Math.min(beats.length - 1, i + 1))}
            >
              Next
            </button>
          </div>
        </>
      ) : null}
    </section>
  )
}
