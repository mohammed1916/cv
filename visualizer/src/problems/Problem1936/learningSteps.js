// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// At most six authored inputs. Every edge scene below points at one of these.
export const edgeExamples = {
  single: { rungs: [1], dist: 1 },
  far: { rungs: [10], dist: 3 },
  exact: { rungs: [4, 8], dist: 2 },
  uneven: { rungs: [5], dist: 2 },
  boundary: { rungs: [3, 7], dist: 3 },
  wide: { rungs: [1, 2, 3, 10], dist: 10 },
}

// Each edge case scene: which example it uses, the answer the narration states, and its text.
const EDGE = {
  'edge-single-rung': { example: 'single', answer: 0, text: 'A ladder with one rung at height 1 has one gap, from the ground to height 1. That gap is exactly one climb of 1, so it is reachable. The answer is {answer}.' },
  'edge-first-rung-far': { example: 'far', answer: 3, text: 'The first rung sits at height 10, far above the ground. Rungs at 3, 6 and 9 split the gap into steps of at most 3. The answer is {answer} rungs.' },
  'edge-exact-multiple': { example: 'exact', answer: 2, text: 'Both gaps are 4, an exact multiple of the limit 2. A gap of 4 needs one rung at its midpoint, so the two gaps need one rung each. The answer is {answer}.' },
  'edge-not-multiple': { example: 'uneven', answer: 2, text: 'The gap of 5 is not a multiple of 2, so the last step is shorter than the limit. Rungs at 2 and 4 leave steps of 2, 2 and 1, all within the limit. The answer is {answer}.' },
  'edge-gap-equals-dist': { example: 'boundary', answer: 1, text: 'The first gap, from 0 to 3, is exactly the limit 3, so it needs no rung. Only the gap from 3 to 7 is a problem, and it has a single fix. The answer is {answer}.' },
  'edge-gap-one-over': { example: 'boundary', answer: 1, text: 'The gap from 3 to 7 is 4, one more than the limit 3. One rung at height 6 leaves steps of 3 and 1, so one rung is enough. The answer is {answer}.' },
  'edge-consecutive-rungs': { example: 'wide', answer: 0, text: 'Rungs at 1, 2 and 3 are consecutive, so each gap is 1 and always reachable. The jump from 3 to 10 is 7, which is within the limit of 10. The answer is {answer}.' },
  'edge-wide-dist': { example: 'wide', answer: 0, text: 'When the limit is 10, no gap in this ladder is larger than 10, so every climb is reachable. Nothing needs to be added. The answer is {answer}.' },
}

const TEXT = {
  'input-output': 'The input is a strictly increasing list of rung heights and a distance limit. The output is the fewest rungs to add so that every climb between neighbouring rungs, starting from the ground at height 0, is at most the limit.',
  'expected-answer': 'The answer is a single count: how many rungs must be inserted. Rungs that already exist are never counted, and the answer is zero when every gap is already within the limit.',
  'gap-rule': 'Each gap between the ground and the first rung, and between consecutive rungs, is checked on its own. A gap no wider than the limit needs nothing. A wider gap needs inserted rungs that split it into steps no wider than the limit.',
  'climb-by-gap': 'Walk up the ladder rung by rung, remembering the height you reached last. The gap to the next rung is the only thing that matters at that moment.',
  'ceil-count': 'A gap of g with a limit d needs enough steps of size d to cover g. That takes ceil(g / d) steps, which is one more than the number of rungs needed, so subtract one.',
  'rung-placement': 'Inserted rungs can sit at any height, so placing them evenly at multiples of d inside the gap is always enough. Only the count matters, so no positions need to be stored.',
  'unit-walk': 'One approach walks up one unit at a time and adds a rung whenever the next unit would pass the limit. It is correct but takes time proportional to the tallest rung, which can be large.',
  'jump-by-dist': 'A faster walk jumps by the limit instead of by one unit, adding a rung at each jump. This takes time proportional to the rungs added, not to the height.',
  'gap-formula': 'Each gap is handled with one division: if the gap exceeds the limit, the count is ceil(gap / limit) minus one. The total work is one pass over the rungs.',
  'chosen-formula': 'The gap formula is chosen. It makes one pass over the rungs and uses a constant amount of work per gap.',
}

const IMPLEMENTATION = new Set(['climb', 'done'])

export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  const edge = EDGE[scene.id]
  if (edge) return [{ title: scene.title, narration: edge.text.replace('{answer}', String(edge.answer)) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

function narrateFrame(step) {
  if (step.phase === 'done') {
    return `Every gap has been checked. The total number of rungs to add is ${step.added}. That count is the answer.`
  }
  const { from, to, gap, need, dist, added } = step
  const limit = `The limit for one climb is ${dist}.`
  if (need) return `The climb goes from ${from} to ${to}, a gap of ${gap}. ${limit} The gap is too wide, so ${need} rung(s) go in, bringing the total to ${added}.`
  return `The climb goes from ${from} to ${to}, a gap of ${gap}. ${limit} The gap is within the limit, so nothing is added and the total stays at ${added}.`
}

