import { useState } from 'react'

// Learning scenes for Problem 778 (Swim in Rising Water). Each scene groups the real frames
// produced by buildTrace; beats are derived from frame fields only, so nothing is invented.
export const SCENES = [
  { id: 'setup', title: 'Set the time range' },
  { id: 'probe', title: 'Test a water level' },
  { id: 'flood', title: 'Flood from the start' },
  { id: 'decide', title: 'Keep the right half' },
  { id: 'finish', title: 'Answer' },
]

const PHASE_SCENE = {
  init: 'setup',
  search: 'setup',
  mid: 'probe',
  start_check: 'probe',
  start_ok: 'probe',
  pop: 'flood',
  neighbour: 'flood',
  enqueue: 'flood',
  found: 'flood',
  blocked: 'decide',
  narrow_hi: 'decide',
  narrow_lo: 'decide',
  done: 'finish',
}

// Keeps large traces readable: at most this many beats per scene, sampled evenly with both ends kept.
export const MAX_BEATS_PER_SCENE = 24

const cellText = cell => (cell ? `(${cell[0]}, ${cell[1]})` : 'none')

function narrate(frame, run) {
  const { phase, lo, hi, mid, current, candidate, compare } = frame
  const grid = run.input
  switch (phase) {
    case 'init':
      return { title: 'Set the time range', narration: `Water levels can only be whole numbers from 0 to ${hi}. We look for the smallest level that lets us walk from the top-left corner to the bottom-right corner.` }
    case 'search':
      return { title: `Range [${lo}, ${hi}]`, narration: `Candidates still run from ${lo} to ${hi}. While there is more than one, we test the middle one.` }
    case 'mid':
      return { title: `Test level ${mid}`, narration: `Pick the middle level ${mid} and ask whether a walk exists when water stands at ${mid}.` }
    case 'start_check':
      return { title: 'Start is underwater', narration: `The top-left cell has height ${grid[0][0]}, above the level ${mid}. No walk can begin, so this level fails.` }
    case 'start_ok':
      return { title: 'Start is open', narration: `The top-left cell is at or below ${mid}, so a flood can start there.` }
    case 'pop':
      return { title: `Expand ${cellText(current)}`, narration: `Take the oldest cell from the frontier. Breadth-first order means cells closest to the start are expanded first.` }
    case 'neighbour':
      return {
        title: `Look at ${cellText(candidate)}`,
        narration: `The neighbour at height ${grid[candidate[0]][candidate[1]]} is compared with the level ${mid}. ${compare ? compare.verdict : ''}`.trim(),
      }
    case 'enqueue':
      return { title: `Add ${cellText(candidate)}`, narration: `The neighbour is passable and new, so it is marked visited and joins the back of the frontier.` }
    case 'found':
      return { title: 'Target reached', narration: `The bottom-right cell is reached at level ${mid}. A walk exists, so the answer is at most ${mid}.` }
    case 'blocked':
      return { title: 'Frontier empty', narration: `The frontier ran out before reaching the bottom-right cell. Level ${mid} is too low.` }
    case 'narrow_hi':
      return { title: `Keep ${lo}..${hi}`, narration: `A walk exists at ${mid}, so search the lower half. The new upper bound is ${hi}.` }
    case 'narrow_lo':
      return { title: `Keep ${lo}..${hi}`, narration: `No walk exists at ${mid}, so the answer is above it. The new lower bound is ${lo}.` }
    case 'done':
      return { title: `Answer ${lo}`, narration: `The range has closed with lo = hi = ${lo}. That is the least water level that connects the two corners.` }
    default:
      return { title: phase, narration: frame.message }
  }
}

function sampleBeats(beats) {
  if (beats.length <= MAX_BEATS_PER_SCENE) return beats
  const picked = []
  const last = beats.length - 1
  for (let i = 0; i < MAX_BEATS_PER_SCENE; i++) {
    picked.push(beats[Math.round((i * last) / (MAX_BEATS_PER_SCENE - 1))])
  }
  return picked
}

// Returns the beats for one scene: {title, narration, frame}. An unknown or missing scene id
// yields no beats. Frames keep their original order, and each beat references the real frame.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  const beats = run.frames
    .filter(frame => PHASE_SCENE[frame.phase] === scene)
    .map(frame => ({ ...narrate(frame, run), frame }))
  return sampleBeats(beats)
}

export default function SwimLearningScene({ run, scene = 'setup' }) {
  const beats = getLearningSteps({ scene, run })
  const [index, setIndex] = useState(0)
  if (beats.length === 0) return <p className="sw-learn-empty">No beats for this scene.</p>
  const safeIndex = Math.min(index, beats.length - 1)
  const beat = beats[safeIndex]
  return <section className="sw-learn" aria-label="Learning scene">
    <h4>{beat.title}</h4>
    <p>{beat.narration}</p>
    <div className="sw-learn-nav">
      <button type="button" onClick={() => setIndex(Math.max(0, safeIndex - 1))} disabled={safeIndex === 0}>Previous</button>
      <span>{safeIndex + 1} / {beats.length}</span>
      <button type="button" onClick={() => setIndex(Math.min(beats.length - 1, safeIndex + 1))} disabled={safeIndex === beats.length - 1}>Next</button>
    </div>
  </section>
}
