import { useState } from 'react'
import { buildTrace } from './algorithm'

export const SCENES = [
  { id: 'start', title: 'Start at the target' },
  { id: 'reduce', title: 'Undo steps with remainders' },
  { id: 'decide', title: 'Compare with the start' },
]

const MAX_REDUCE_BEATS = 12
const DEFAULT_INPUT = { sx: 3, sy: 4, tx: 20, ty: 11 }

const PHASES_BY_SCENE = {
  start: ['start'],
  reduce: ['reverse'],
  decide: ['finish', 'done'],
}

// Builds teaching beats from the real frames of buildTrace. Narration and
// titles only use frame fields (why, compare, tx, ty) and the run result.
export function getLearningSteps({ scene, run }) {
  const frames = run?.frames ?? []
  const phases = PHASES_BY_SCENE[scene]
  const selected = phases ? frames.filter(frame => phases.includes(frame.phase)) : frames
  const capped = scene === 'reduce' ? selected.slice(0, MAX_REDUCE_BEATS) : selected
  return capped.map(frame => ({
    title: titleFor(frame, run),
    narration: frame.why,
    frame,
  }))
}

function titleFor(frame, run) {
  if (frame.phase === 'start') return `Start at (${frame.tx}, ${frame.ty})`
  if (frame.phase === 'reverse' && frame.compare) {
    return `Replace ${frame.compare.left.label} = ${frame.compare.left.value} with its remainder`
  }
  if (frame.phase === 'finish') return 'Compare the shrunken pair with the start'
  if (frame.phase === 'done') return `Answer: ${run.result}`
  return frame.phase
}

export default function LearningScenes({ run = buildTrace(DEFAULT_INPUT), sceneId = 'start' }) {
  const steps = getLearningSteps({ scene: sceneId, run })
  const [index, setIndex] = useState(0)
  if (steps.length === 0) return <p>No steps for this scene.</p>
  const current = steps[Math.min(index, steps.length - 1)]
  const { frame } = current
  return <section aria-label="Learning scene">
    <h3>{current.title}</h3>
    <p>{current.narration}</p>
    <output aria-label="Current pair">{`tx = ${frame.tx}, ty = ${frame.ty}`}</output>
    <div>
      <button type="button" onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0}>Previous</button>
      <button type="button" onClick={() => setIndex(i => Math.min(steps.length - 1, i + 1))} disabled={index >= steps.length - 1}>Next</button>
      <span>{`${Math.min(index, steps.length - 1) + 1} / ${steps.length}`}</span>
    </div>
  </section>
}
