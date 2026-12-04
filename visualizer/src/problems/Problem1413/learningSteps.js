// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed requirement examples. Each is an original input written for this guide; the stated answer is checked by the tests.
export const EDGE_CASES = {
  'edge-single-value': { nums: [5], answer: 1, reason: 'A single positive step never dips below zero, so the start only needs to be the trivial 1.' },
  'edge-all-positive': { nums: [2, 3, 1], answer: 1, reason: 'Every step raises the total, so the lowest point is the empty prefix and the start is the trivial 1.' },
  'edge-zeros': { nums: [0, 0], answer: 1, reason: 'Zero steps leave the total where it started, so the empty prefix is still the only low point.' },
  'edge-one-negative': { nums: [-5], answer: 6, reason: 'A single negative step is the only dip, so the start must lift it up to 1.' },
  'edge-repeated-dips': { nums: [-2, -2, -2], answer: 7, reason: 'Each negative step pushes the total lower than before, so the final point is the deepest dip.' },
  'edge-recovery': { nums: [-3, 5, -1], answer: 4, reason: 'The total climbs back after the first dip, but the earlier low point still sets the reserve.' },
  'edge-lowest-at-end': { nums: [3, -1, -6], answer: 5, reason: 'The walk stays high until the last step, and that final drop becomes the deepest point.' },
  'edge-extremes': { nums: [-100, 100, -100], answer: 101, reason: 'The largest allowed values swing the walk down, back up, and down again, and the lower dip sets the reserve.' },
}

export const edgeExamples = Object.fromEntries(Object.entries(EDGE_CASES).map(([id, c]) => [id, c.nums]))

// Text for the scenes that are not driven by trace frames. Each has two to four sentences.
const TEXT = {
  'input-output': 'The input is a list of integers, one value per step. The output is the least positive starting value that keeps every running total at 1 or more. The answer is always a single whole number.',
  'expected-answer': 'The answer is the starting value, not the final total. Because the start must be positive, the smallest possible answer is 1. A single number is the whole output.',
  'prefix-rule': 'The path begins at the start value and moves by each step in turn. Every point it visits must be at least 1, because the problem asks for a positive sum at every point. Each point therefore places one condition on the start.',
  'dip-rule': 'A dip is a point where the start plus the total falls below 1. The start has to rise by exactly the depth of that dip to reach 1. The deepest dip is the only one that matters, because raising the start lifts every point by the same amount.',
  'running-total': 'Reason first: to know whether the walk ever drops, we must know where it is after each step. So we start a running total at zero and add each step to it in order. The total measures how far the walk has moved from its starting point.',
  'lowest-point': 'Reason first: only the lowest point of the walk decides how much head start is needed. So after each addition we keep the smallest total seen so far, beginning with zero for the empty prefix. That one number is all the rest of the method needs.',
  'lift-to-one': 'Reason first: a start of s puts every point at s plus its total, so the lowest point is s plus the lowest total. That lowest point must be at least 1. Setting it exactly to 1 gives the smallest valid start, 1 minus the lowest total.',
  'try-starts': 'Reason first: the answer is the smallest start that works, so the simplest search tests starts one at a time. Start 1, then 2, then 3, checking every point of the walk for each candidate. The first start that never dips below 1 is correct, but each candidate repeats the whole walk, so the time is O(n times the answer), which is slow for large answers.',
  'prefix-array': 'Reason first: the lowest point can be found once the whole walk is known. So store every running total in an array and take the minimum of that array, counting zero. This is O(n) time, but it keeps n extra numbers, which is more memory than the answer needs.',
  'binary-search': 'Reason first: if a start works, every larger start also works, so the valid starts form an upper range. Binary search can find the lowest valid start in that range by testing midpoints. Each test scans the steps once, so the cost is O(n log answer) time, which is more code than the single pass for no real gain.',
  'chosen-strategy': 'The single pass keeps one running total and one lowest value, so it uses O(n) time and O(1) extra space. It is chosen because the answer depends only on the lowest point, so nothing else needs storing. The other approaches give the same number at a higher cost.',
}

// Implementation scenes: each draws its beats from the trace frames of one phase.
const PHASE_FOR_SCENE = { 'start-total': 'start', 'add-step': 'inspect', 'update-lowest': 'update', 'return-answer': 'done' }
const PHASE_TEXT = {
  start: 'The running total needs a known starting point before any step is added.',
  inspect: 'Each step is added to the running total, because the total is how far the walk has moved.',
  update: 'The lowest total is what sets the reserve, so it is compared after each addition.',
  done: 'The reserve is 1 minus the lowest total, because the lowest point must be lifted to exactly 1.',
}

// Narration for a requirement scene: the stated reason, the real totals from the trace, and the stated answer.
export function edgeNarration(id) {
  const { nums, answer, reason } = EDGE_CASES[id]
  const trace = buildTrace(nums)
  const totals = trace.frames.filter(f => f.phase === 'inspect').map(f => f.snapshot.total)
  const lowest = trace.frames.at(-1).snapshot.lowest
  return `${reason} The running totals are ${totals.join(', ')}. The lowest point, counting zero, is ${lowest}, so the answer is ${answer}.`
}

export function getLearningSteps({ scene, run }) {
  if (EDGE_CASES[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  if (scene.id === 'walkthrough') {
    if (!run) return [{ title: scene.title, narration: 'The walkthrough replays every frame of the trace.' }]
    return run.frames.map(step => ({ title: scene.title, narration: step.message, step }))
  }
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: PHASE_TEXT[phase] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
