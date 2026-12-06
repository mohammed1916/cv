// Scenes for the guided story of problem 771. Every beat reads its frame from the same
// buildTrace run that the walkthrough uses, so the picture never shows state the trace lacks.
// Scene ids are local to this folder; the walkthrough order is wired separately.

import { useState } from 'react'
import { buildTrace } from './algorithm'

export const SCENES = [
  { id: 'jewel-set', title: 'Build the jewel set' },
  { id: 'check-stones', title: 'Check each stone' },
  { id: 'result', title: 'Return the count' },
]

// Long inputs get a bounded number of stone beats. Sampled beats are still real frames.
const MAX_STONE_BEATS = 12

const DEFAULT_INPUT = { jewels: 'aA', stones: 'aAAbbbb' }

function sampleIndices(total, limit) {
  if (total <= limit) return Array.from({ length: total }, (_, i) => i)
  const picked = new Set()
  for (let k = 0; k < limit; k++) picked.add(Math.round((k * (total - 1)) / (limit - 1)))
  return [...picked]
}

function jewelLabel(jewels) {
  return jewels ? [...new Set(jewels)].join(' ') : 'none'
}

export function getLearningSteps({ scene, run }) {
  const id = typeof scene === 'string' ? scene : scene?.id
  const trace = run ?? buildTrace(DEFAULT_INPUT)
  const frames = trace.frames
  const start = frames[0]
  const done = frames[frames.length - 1]
  const stoneFrames = frames.slice(1, -1)

  if (id === 'jewel-set') {
    return [{
      title: 'Put the jewel letters in a set',
      narration: `The jewel letters are ${jewelLabel(trace.input.jewels)}. A set answers "is this letter a jewel?" in one lookup, so we build it before reading any stone. The count starts at ${start.count}.`,
      frame: start,
    }]
  }

  if (id === 'check-stones') {
    return sampleIndices(stoneFrames.length, MAX_STONE_BEATS).map(k => {
      const frame = stoneFrames[k]
      const letter = trace.input.stones[frame.index]
      const verdict = frame.phase === 'jewel'
        ? `${letter} is in the set, so the count rises to ${frame.count}.`
        : `${letter} is not in the set, so the count stays at ${frame.count}.`
      return {
        title: `Stone ${frame.index + 1} of ${trace.input.stones.length}: ${letter}`,
        narration: `Look up "${letter}" in the jewel set. ${verdict} Letter case matters, so a and A are different.`,
        frame,
      }
    })
  }

  if (id === 'result') {
    return [{
      title: 'Every stone has been checked',
      narration: `No stones are left, so the loop stops. The answer is ${done.result}: the number of stones whose letter is a jewel.`,
      frame: done,
    }]
  }

  return []
}

export default function Problem771LearningScenes({ run = buildTrace(DEFAULT_INPUT), scene = SCENES[0] } = {}) {
  const steps = getLearningSteps({ scene, run })
  const [at, setAt] = useState(0)
  const step = steps[Math.min(at, steps.length - 1)]
  if (!step) return null
  const { frame } = step
  const stones = run.input.stones

  return (
    <section aria-label="Scene">
      <h3>{step.title}</h3>
      <div role="group" aria-label="Stones" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {[...stones].map((letter, i) => {
          const current = i === frame.index
          const counted = frame.phase === 'done' ? run.input.jewels.includes(letter) : i < frame.index && run.input.jewels.includes(letter)
          return (
            <span key={i} style={{
              padding: '4px 8px', borderRadius: 6, fontFamily: 'monospace',
              border: '1px solid var(--border)',
              background: current ? 'var(--primary)' : counted ? 'var(--surface)' : 'transparent',
              color: current ? 'var(--on-primary, #fff)' : 'var(--text)',
              fontWeight: current ? 700 : 400,
            }}>{letter}</span>
          )
        })}
      </div>
      <output aria-label="Count">{`Count: ${frame.count}`}</output>
      <p>{step.narration}</p>
      {steps.length > 1 && (
        <nav aria-label="Beats">
          <button type="button" onClick={() => setAt(Math.max(0, at - 1))} disabled={at === 0}>Previous</button>
          <button type="button" onClick={() => setAt(Math.min(steps.length - 1, at + 1))} disabled={at >= steps.length - 1}>Next</button>
        </nav>
      )}
    </section>
  )
}
