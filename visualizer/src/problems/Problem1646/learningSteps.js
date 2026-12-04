// Pure scene planner for the guided story. No JSX here: every beat is plain text plus the trace frame it refers to.

// Inputs chosen to exercise the edge scenes. Each one is valid for parseInput in algorithm.js.
export const edgeInputs = {
  onlyIndexZero: { n: 0 },
  bothBaseValues: { n: 1 },
  powerOfTwoEndpoint: { n: 16 },
}

const STATIC = {
  'input-output': 'The input is one integer n. The output is the largest value among the first n + 1 entries of the generated array, indices 0 through n.',
  'expected-result': 'For a small n you can write the array out by hand and read off the biggest entry. The visual does exactly that, one index at a time, so the final maximum can be checked by eye.',
  'input-range': 'The problem allows n from 0 to 100, so the array never has more than 101 entries. That small bound lets the visual show every write as it happens. Any value outside that range is rejected before the trace starts.',
  'output-maximum': 'The answer is a maximum, not the whole array. Only the largest value written so far has to be remembered while the array grows. Nothing else from the array has to be returned.',
  'only-index-zero': 'When n is 0 the array has a single entry, index 0, and it holds 0. The answer is 0 and there is no rule to apply. This is the only case where no write happens at all.',
  'both-base-values': 'When n is 1 the array holds index 0 with value 0 and index 1 with value 1. Both base values are needed because every later index is built from them. The largest value is therefore 1.',
  'even-copy-rule': 'An even index copies the value of its half index, which is index divided by two, rounded down. Copying means no new value appears, so an even index never raises the maximum by itself. For example, index 6 copies index 3.',
  'odd-sum-rule': 'An odd index adds the two values that sit on either side of its half index. Those two neighbours are the half index and the index just after it. Odd positions are the only place where the array can grow past its earlier values.',
  'power-of-two-endpoint': 'When n is a power of two, such as 16, the last index is an even number that copies its half. The maximum is then reached inside the array, not at the endpoint. Checking the endpoint alone would be wrong.',
  'dependencies-first': 'Each index only reads indices smaller than itself, so filling positions from left to right means every value a rule needs is already written. The order of the loop is therefore the order of the dependencies.',
  'build-in-order': 'Fill the array from index 2 up to index n, one position at a time. Each write uses values that are already in the array. Nothing has to be written twice.',
  'half-index-link': 'Halving the index links every position to an earlier one. Index 10 points to index 5, and index 11 points to indices 5 and 6. This is the whole structure of the sequence.',
  'running-maximum': 'Keep one number, the largest value written so far, and compare it with each new write. Once every index has been written, that number is the answer. No second pass over the array is needed.',
  'naive-recursion': 'The most direct approach evaluates the rule recursively for every index, with no memory. The same halves are recomputed again and again, so the work grows much faster than n. It is correct but too slow to be the chosen approach.',
  'memoised-recursion': 'A top-down version keeps the same rule but stores each computed value the first time it is needed. Every index is then computed once, so the total work is linear. The recursion depth is only about log n, but the solution still has the call overhead of recursion.',
  'bottom-up-fill': 'The bottom-up version writes the array from left to right in a single loop. It needs no recursion and no stored call stack. It also keeps the running maximum in the same pass.',
  'chosen-bottom-up': 'The chosen approach is the bottom-up fill with a running maximum: one loop, O(n) time, and O(n) space for the array. Every rule reads values already written, and the maximum is updated as each value is produced.',
}

// Implementation scenes: one scene for each trace phase, each showing only the frames of that phase.
const TRACE_SCENES = {
  'trace-start': { phase: 'start', lead: 'Begin by writing the two base values, because every later rule reads them.' },
  'trace-inspect': { phase: 'inspect', lead: 'Before writing position i, look at the half index that position is built from.' },
  'trace-update': { phase: 'update', lead: 'Write the value for this position and see whether it raises the running maximum.' },
  'trace-done': { phase: 'done', lead: 'Every position through n is written, so the running maximum is the answer.' },
}

const FOLLOW = {
  inspect: frame => (frame.snapshot.index % 2 === 0
    ? 'An even position needs only one value, so this step has a single read.'
    : 'An odd position reads two neighbouring values, and both were written on an earlier step.'),
  update: () => 'The running maximum changes only when the new value is larger than every value before it.',
  start: frame => `The array starts with ${frame.snapshot.values.length} values, so the loop begins at index 2.`,
  done: frame => `The answer is ${frame.snapshot.values.length ? Math.max(...frame.snapshot.values) : 0}, and the loop has nothing left to write.`,
}

export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  if (id in STATIC) return [{ title: scene.title, narration: STATIC[id] }]
  if (id in TRACE_SCENES) {
    if (!run) return []
    const { phase, lead } = TRACE_SCENES[id]
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) {
      return [{ title: scene.title, narration: `${lead} This phase is not needed for n = ${run.input.n}, so there is nothing to write here.` }]
    }
    return frames.map(frame => ({
      title: scene.title,
      narration: `${lead} ${frame.message} ${FOLLOW[phase](frame)}`,
      step: frame,
    }))
  }
  return [{ title: scene?.title ?? '', narration: scene?.description ?? '' }]
}
