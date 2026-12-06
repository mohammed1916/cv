import { useState } from 'react'
import { buildTrace } from './algorithm'

export const SCENES = [
  { id: 'read', title: 'Read the tokens' },
  { id: 'operators', title: 'Multiply and divide first' },
  { id: 'sums', title: 'Add and subtract last' },
  { id: 'nesting', title: 'Inside parentheses' },
  { id: 'finish', title: 'Finished value' },
]

const MAX_BEATS = 8
const DEMO = '3+4*2-(9/3)'

const isTerm = op => op === '*' || op === '/'

// Keep the first and last beat and sample evenly between them, so long inputs stay short.
function capBeats(items) {
  if (items.length <= MAX_BEATS) return items
  const picked = []
  for (let i = 0; i < MAX_BEATS; i++) {
    const index = Math.round((i * (items.length - 1)) / (MAX_BEATS - 1))
    if (picked[picked.length - 1] !== items[index]) picked.push(items[index])
  }
  return picked
}

function narrateApply(frame) {
  const { a, op, b, value, depth } = frame
  const where = depth > 0 ? ` inside parentheses at depth ${depth}` : ''
  if (isTerm(op)) {
    const inexact = op === '/' && a % b !== 0
    const tail = inexact ? ` Integer division drops the fraction, so the result is ${value}.` : ''
    return `The term level handles ${op === '*' ? 'multiplication' : 'division'} first, so ${a} and ${b} combine now${where}.${tail}`
  }
  return `Only the sums and differences are left at this point, so ${a} ${op} ${b} is computed${where}, giving ${value}.`
}

// Beats are built only from real frames of buildTrace. Narration is written from the frame fields.
export function getLearningSteps({ scene, run }) {
  const frames = run?.frames ?? []
  let selected
  if (scene === 'read') selected = frames.filter(f => f.phase === 'start')
  else if (scene === 'operators') selected = frames.filter(f => f.phase === 'apply' && isTerm(f.op))
  else if (scene === 'sums') selected = frames.filter(f => f.phase === 'apply' && !isTerm(f.op))
  else if (scene === 'nesting') selected = frames.filter(f => f.phase === 'apply' && f.depth > 0)
  else if (scene === 'finish') selected = frames.filter(f => f.phase === 'done')
  else selected = []

  return capBeats(selected).map(frame => {
    if (frame.phase === 'start') {
      return { title: 'Start', narration: 'Scan the tokens from left to right. Nothing is combined yet.', frame }
    }
    if (frame.phase === 'done') {
      return { title: 'Result', narration: `No tokens remain, so the whole expression has the value ${frame.value}.`, frame }
    }
    return { title: `${frame.a} ${frame.op} ${frame.b}`, narration: narrateApply(frame), frame }
  })
}

export default function LearningScenes({ expression = DEMO }) {
  const [sceneId, setSceneId] = useState(SCENES[0].id)
  const [index, setIndex] = useState(0)

  let run
  try {
    run = buildTrace(expression)
  } catch (error) {
    return <p role="alert" style={{ color: 'var(--text)' }}>{error.message}</p>
  }

  const beats = getLearningSteps({ scene: sceneId, run })
  const beat = beats[Math.min(index, beats.length - 1)]

  return <section aria-label="Learning scenes" style={{ display: 'grid', gap: 10, color: 'var(--text)' }}>
    <nav aria-label="Scenes" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {SCENES.map(scene => <button key={scene.id} type="button" aria-pressed={scene.id === sceneId}
        onClick={() => { setSceneId(scene.id); setIndex(0) }}>{scene.title}</button>)}
    </nav>
    {beat ? <>
      <h3 style={{ margin: 0 }}>{beat.title}</h3>
      <p style={{ margin: 0 }}>{beat.narration}</p>
      <p style={{ margin: 0, color: 'var(--text-muted)' }}>Depth {beat.frame.depth ?? 0}. Read position {beat.frame.pos ?? 0} of {run.frames[0].tokens.length}.</p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
        <span>{index + 1} / {beats.length}</span>
        <button type="button" disabled={index >= beats.length - 1} onClick={() => setIndex(index + 1)}>Next</button>
      </div>
    </> : <p style={{ margin: 0 }}>This scene has no steps for this expression.</p>}
  </section>
}
