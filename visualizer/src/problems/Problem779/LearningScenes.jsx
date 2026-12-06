import { useState } from 'react'
import { buildTrace, parseInput } from './algorithm'

export const SCENES = [
  { id: 'climb', title: 'Climb to the parent chain' },
  { id: 'rebuild', title: 'Rebuild the symbol downward' },
]

const MAX_BEATS = 12
const DEFAULT_INPUT = { n: 5, k: 11 }

// Keep at most MAX_BEATS beats, always including the first and last, spaced evenly between.
function capBeats(items) {
  if (items.length <= MAX_BEATS) return items
  const picked = []
  for (let j = 0; j < MAX_BEATS; j++) {
    const index = Math.round((j * (items.length - 1)) / (MAX_BEATS - 1))
    if (picked[picked.length - 1] !== items[index]) picked.push(items[index])
  }
  return picked
}

function climbBeat(frame, run) {
  const { n, k } = run.input
  if (frame.phase === 'start') {
    return {
      title: `Start at row ${n}, position ${k}`,
      narration: `We want one symbol in row ${n}. Its parent sits one row up at position ceil(${k} / 2), so the question is passed upward until row 1.`,
      frame,
    }
  }
  if (frame.phase === 'descend') {
    const link = run.chain[frame.depth]
    const parentPos = Math.ceil(link.pos / 2)
    const kind = link.pos % 2 === 1 ? 'odd, so it is a first child and will copy its parent' : 'even, so it is a second child and will flip its parent'
    return {
      title: `Row ${link.row}, position ${link.pos}`,
      narration: `Its parent is row ${link.row - 1}, position ${parentPos}. This position is ${kind}. Moving up one row.`,
      frame,
    }
  }
  if (frame.phase === 'base') {
    return {
      title: 'Row 1 reached',
      narration: 'Row 1 holds a single symbol, 0. Nothing is above it, so the climb stops and the value 0 starts the way back down.',
      frame,
    }
  }
  return null
}

function rebuildBeat(frame, run) {
  if (frame.phase === 'resolve') {
    const link = run.chain[frame.depth]
    const parent = frame.values[frame.depth + 1]
    const odd = link.pos % 2 === 1
    return {
      title: `Row ${link.row}, position ${link.pos}: ${odd ? 'copy' : 'flip'}`,
      narration: `The parent symbol is ${parent}. ${odd ? 'Odd positions keep it unchanged' : 'Even positions take its complement'}, giving ${frame.values[frame.depth]} for this position.`,
      frame,
    }
  }
  if (frame.phase === 'done') {
    return {
      title: 'Answer',
      narration: `The ${run.input.k}-th symbol of row ${run.input.n} is ${run.result}.`,
      frame,
    }
  }
  return null
}

// Beats for one scene, built only from the frames that buildTrace returns.
export function getLearningSteps({ scene, run }) {
  const frames = run.frames
  if (scene === 'climb') {
    return capBeats(frames.filter(f => f.phase === 'start' || f.phase === 'descend' || f.phase === 'base'))
      .map(frame => climbBeat(frame, run)).filter(Boolean)
  }
  if (scene === 'rebuild') {
    return capBeats(frames.filter(f => f.phase === 'resolve' || f.phase === 'done'))
      .map(frame => rebuildBeat(frame, run)).filter(Boolean)
  }
  return []
}

export default function Problem779LearningScenes({ run = buildTrace(parseInput(JSON.stringify(DEFAULT_INPUT))) }) {
  const [sceneId, setSceneId] = useState(SCENES[0].id)
  const [index, setIndex] = useState(0)
  const beats = getLearningSteps({ scene: sceneId, run })
  const beat = beats[Math.min(index, beats.length - 1)]

  const pick = id => { setSceneId(id); setIndex(0) }

  return (
    <section aria-label="Learning scenes">
      <div role="tablist">
        {SCENES.map(scene => (
          <button key={scene.id} type="button" role="tab" aria-selected={scene.id === sceneId} onClick={() => pick(scene.id)}>
            {scene.title}
          </button>
        ))}
      </div>
      {beat && (
        <article>
          <h3>{beat.title}</h3>
          <p>{beat.narration}</p>
          <p aria-label="Symbols resolved so far">
            {run.chain.map((link, i) => {
              const value = beat.frame.values[i]
              return <span key={link.row} style={{ marginRight: 8 }}>{`r${link.row}: ${value === null ? '?' : value}`}</span>
            })}
          </p>
          <div>
            <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
            <span style={{ margin: '0 8px' }}>{index + 1} / {beats.length}</span>
            <button type="button" disabled={index >= beats.length - 1} onClick={() => setIndex(index + 1)}>Next</button>
          </div>
        </article>
      )}
    </section>
  )
}
