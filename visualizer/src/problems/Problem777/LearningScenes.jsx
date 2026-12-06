// Guided scenes for problem 777. Every beat is taken from a real frame of buildTrace in algorithm.js.
import { useState } from 'react'
import { buildTrace, parseInput } from './algorithm.js'

export const SCENES = [
  { id: 'setup', title: 'Set up the pointers' },
  { id: 'skip', title: 'Skip the X cells' },
  { id: 'check', title: 'Check each letter pair' },
  { id: 'verdict', title: 'Read the verdict' },
]

// Caps the number of beats per scene so large inputs stay readable.
const MAX_BEATS = 8

// Authored sample input, used only when the caller does not pass a run.
const SAMPLE = { start: 'XLXRX', end: 'LXXRX' }

const SCENE_FILTERS = {
  setup: frame => frame.phase === 'start',
  skip: frame => frame.phase === 'skip',
  check: frame => frame.phase === 'compare' || frame.phase === 'match',
  verdict: frame => frame.phase === 'done',
}

const letterAt = (text, index) => (index < text.length ? `'${text[index]}'` : 'the end')

// Keep the first and last beat, and spread the rest evenly, so the cap never hides the outcome.
function capBeats(beats) {
  if (beats.length <= MAX_BEATS) return beats
  const picked = []
  for (let k = 0; k < MAX_BEATS; k++) {
    picked.push(beats[Math.round((k * (beats.length - 1)) / (MAX_BEATS - 1))])
  }
  return picked
}

function narrate(sceneId, frame, run) {
  const { start, end } = run.input
  const { i, j } = frame
  switch (sceneId) {
    case 'setup':
      return {
        title: 'Place both pointers at the beginning',
        narration: `Pointer i starts in start = "${start}" and pointer j starts in end = "${end}". Both strings have length ${start.length}. The walk moves forward, and each pointer only looks at the letters L and R.`,
      }
    case 'skip':
      return {
        title: 'Skip the blank cells',
        narration: `X cells carry no movement, so both pointers step over them. Now i is at ${i} (${letterAt(start, i)} in start) and j is at ${j} (${letterAt(end, j)} in end).`,
      }
    case 'check':
      if (frame.phase === 'match') {
        return {
          title: 'Letters pair up',
          narration: `Start has ${start[i]} at ${i} and end has ${end[j]} at ${j}. They are the same letter and the move is allowed, so both pointers advance.`,
        }
      }
      return {
        title: frame.compare ? frame.compare.op === '≠' ? 'Letters disagree' : 'Direction check fails' : 'Compare the pointers',
        narration: frame.compare
          ? `Compare ${frame.compare.left.label} (${frame.compare.left.value}) with ${frame.compare.right.label} (${frame.compare.right.value}). ${frame.compare.verdict}`
          : `Pointers are at i = ${i} and j = ${j}. A stop here means one string has run out of L and R letters.`,
      }
    case 'verdict':
      return {
        title: run.result ? 'Both strings finish together' : 'The walk stops with False',
        narration: run.result
          ? 'Both pointers reached the end at the same time, so every L and R sits in the same order and can move in its own direction. The answer is True.'
          : 'The walk stopped before both pointers finished, or a pair broke the order or direction rule. The answer is False.',
      }
    default:
      return { title: '', narration: '' }
  }
}

// Returns the beats for one scene of a run produced by buildTrace.
export function getLearningSteps({ scene, run }) {
  const filter = SCENE_FILTERS[scene]
  if (!filter || !run || !Array.isArray(run.frames)) return []
  const beats = run.frames
    .filter(filter)
    .map(frame => ({ ...narrate(scene, frame, run), frame }))
  return capBeats(beats)
}

export default function LearningScenes({ scene = 'setup', run }) {
  const activeRun = run ?? buildTrace(parseInput(JSON.stringify(SAMPLE)))
  const beats = getLearningSteps({ scene, run: activeRun })
  const [position, setPosition] = useState(0)
  const current = beats[Math.min(position, beats.length - 1)]
  if (!current) return <p>No beats for this scene.</p>
  return (
    <section aria-label="Guided scene">
      <h3>{current.title}</h3>
      <p>{current.narration}</p>
      <p>
        Beat {Math.min(position, beats.length - 1) + 1} of {beats.length}
      </p>
      <button type="button" onClick={() => setPosition(p => Math.max(0, p - 1))} disabled={position === 0}>Previous</button>
      <button type="button" onClick={() => setPosition(p => Math.min(beats.length - 1, p + 1))} disabled={position >= beats.length - 1}>Next</button>
    </section>
  )
}
