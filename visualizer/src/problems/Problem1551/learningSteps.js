// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching inputs for the edge-case scenes. They are authored here, not copied from any problem statement.
export const edgeExamples = {
  single: 1,
  two: 2,
  even: 4,
}

// Each implementation scene draws its beats from the trace frames with this phase.
const IMPLEMENTATION_PHASE = {
  'impl-start': 'start',
  'impl-pair': 'pair',
  'impl-add': 'add',
  'impl-done': 'done',
}

// One sentence per phase that frames the step before the trace message is spoken.
const LEAD = {
  start: 'The array is set up before any operation, so every value and the target are visible.',
  pair: 'This loop visits one value from the lower half and measures how far it sits below the target.',
  add: 'The deficit is added to the running total, which is the number of operations so far.',
  done: 'Every lower-half deficit has been added, so the loop is finished.',
}

const TEXT = {
  'input-output': 'The input is one integer n. The array is the first n odd numbers, and the output is the fewest operations that make every value equal. An operation adds one to one value and subtracts one from another.',
  'expected-answer': 'The answer is a single count. For this n it is the total shortfall of the lower half, and the walkthrough ends by reporting that count.',
  'req-input': 'The input must be a single whole number n from 1 to 100. Anything else is rejected before the visual builds an array.',
  'req-odd-values': 'The array holds 1, 3, 5, and so on up to 2n minus 1. Those are the first n odd numbers, and they are always distinct.',
  'req-target': 'Every value must end at the same number. That number is the mean of the array, which turns out to be n for these values.',
  'req-unit-move': 'Each operation moves one unit from one value to another, so the total of the array never changes. Only the spread between values shrinks.',
  'req-output': 'The output is the count of operations and nothing else. Two different arrangements with the same count are equally good.',
  'edge-single': 'When n is 1 the array holds only the value 1, which already equals its target. Nothing needs to move, so the answer is 0.',
  'edge-two': 'When n is 2 the array is 1 and 3, with target 2. One operation moves one unit from the 3 to the 1, so the answer is 1.',
  'edge-even': 'With an even count there is no middle value in the array, yet the target is still the mean n. The lower half holds n divided by 2, rounded down, values, so the loop runs that many times.',
  'mean-target': 'The odd values are symmetric around their middle, so their average is n. Every value has to reach that average, so n is the target.',
  'pair-symmetry': 'Each low value has a high partner the same distance above the target. A unit taken from a high value can cover one unit of a low value, so the two deficits pair off.',
  'lower-half-only': 'Because every high surplus matches a low deficit, the lower half alone holds the whole answer. Counting one side is enough.',
  'simulate-moves': 'One could repeat single unit moves until every value equals n. That is correct, but the number of moves can grow with the square of n, which is slow.',
  'sum-all-distances': 'Summing the distance of every value from n and then halving the total also gives the answer. This works, but it reads both halves when one half is enough.',
  'sum-lower-half': 'Summing only the lower-half deficits gives the same answer in one pass over half the values. It is the simplest version of the mirrored idea.',
  'chosen-strategy': 'Use the mean as the target and add up the lower-half deficits. This takes one loop over n divided by 2 values and needs no extra structure.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    return steps.map(step => ({ title: scene.title, narration: `${LEAD[phase]} ${step.message}`.trim(), step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
