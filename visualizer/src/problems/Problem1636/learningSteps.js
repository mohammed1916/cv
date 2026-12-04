// Pure scene logic for the 1636 guided story. No JSX here: the view lives in LearningScenes.jsx.

// Edge inputs are authored for this story. Each edge scene id names the input it explains.
const EDGE_EXAMPLES = {
  'edge-all-distinct': [3, 1, 2],
  'edge-one-value': [8, 8, 8, 8],
  'edge-two-equal-groups': [3, 3, 1, 1, 2, 2],
  'edge-single-element': [7],
  'edge-negative-extremes': [-100, 100, -100, 100, 0],
}

export const edgeExampleInputs = Object.fromEntries(
  Object.entries(EDGE_EXAMPLES).map(([id, nums]) => [id, JSON.stringify(nums)]),
)

const STATIC = {
  'input-output': 'You receive a list of integers from -100 to 100. Return the same numbers reordered so that rarer values come first. The output always has the same length as the input.',
  'expected-output': 'Each value becomes one contiguous block, and the blocks are ordered by how often the value appears. When two blocks have the same count, the larger value goes first. For example, [3,1,2] has every count equal to one, so the answer is [3,2,1].',
  'req-length': 'Every input number must appear in the output exactly as many times as it appeared in the input. Nothing is dropped, and nothing is added. So the output length always equals the input length.',
  'req-contiguous': 'All copies of one value must sit next to each other. A value cannot be split into two separate blocks, even when its copies were far apart in the input. That is why the method sorts distinct values and then writes each one out as a block.',
  'req-frequency-first': 'A value with a lower count must come before every value with a higher count. The count is compared first, before the value itself. So one copy of 9 comes before two copies of 1.',
  'req-tie-larger-first': 'When two blocks have the same count, the block with the larger value comes first. Negative values follow the same rule, so 0 comes before -1. Check this on a tie: 3 and 0 both appearing once put 3 first.',
  'edge-all-distinct': 'Every value appears once, so no count differs and only the tie rule decides. Input [3,1,2] therefore becomes [3,2,1]. This checks the ordering with no repeated values to reorder.',
  'edge-one-value': 'A single repeated value forms one block, so there is nothing to reorder. Input [8,8,8,8] must come back unchanged. This checks that the expansion writes all four copies.',
  'edge-two-equal-groups': 'Two values appear the same number of times, so the tie rule separates them. Input [3,3,1,1,2,2] gives every value a count of two. The answer is [3,3,2,2,1,1].',
  'edge-single-element': 'A list with one number has one block of length one. Input [7] must return [7]. This checks that the count table and expansion handle the smallest allowed input.',
  'edge-negative-extremes': 'Negative values and the bounds -100 and 100 need the same comparison as everything else. Input [-100,100,-100,100,0] has counts of two for -100 and 100 and one for 0. The answer is [0,100,100,-100,-100].',
  'intu-count-first': "Sorting by frequency needs each value's count before any comparison happens. One pass over the input fills a count table. After that, comparing two values only means looking up two numbers.",
  'intu-sort-key': 'The sort key is a pair: count ascending, then value descending. Two values with different counts are decided by their counts alone. The value only matters when the counts tie.',
  'intu-expand': 'After the distinct values are in order, each one is written out as many times as it was counted. Writing the blocks in order gives the final list. The total written equals the input length.',
  'alt-recount': 'A simple approach recounts the matches inside the comparator every time two values are compared. The answer is correct. It repeats the same scan many times, which wastes work even on a short list.',
  'alt-frequency-buckets': "Place each distinct value into a bucket indexed by its count. Read the buckets from count one upward, and write each bucket's values larger first. This avoids a comparison sort but needs buckets up to the input length.",
  'alt-stable-sort': 'Sort the values by value descending first. Then run a stable sort by count ascending, which keeps the earlier order inside each count. This is also correct, but it relies on stability to carry the tie rule.',
  'select-count-then-sort': 'Count with a map, sort the distinct values with the pair key, and expand each block. It takes one pass plus one sort over at most 100 distinct values. The pair key states the rule in one place, so it is easy to check.',
}

const PHASE_TITLES = { count: 'Count', order: 'Order', expand: 'Expand', done: 'Result' }

function countNarration(step, input) {
  if (step.index < 0) return 'Start with an empty count table. No number has been read yet, so no value has a count. The first number is read on the next beat.'
  const x = input[step.index]
  const c = step.snapshot.counts[x]
  return `Read the number ${x} at position ${step.index + 1} of ${input.length}. Its count rises to ${c}, which is how many times ${x} has appeared so far. Counting is complete only after the last number is read.`
}

function phaseNarration(step, input) {
  if (step.phase === 'count') return countNarration(step, input)
  if (step.phase === 'order') {
    return `The distinct values are ordered by count, lowest first. Values with equal counts are ordered by larger value first, so the sort key is count then negated value. The order is ${step.snapshot.order.join(', ')}.`
  }
  if (step.phase === 'expand') {
    const out = step.snapshot.out
    const v = out[out.length - 1]
    const c = step.snapshot.counts[v]
    return `Take the next value from the order, ${v}. Write it ${c} time${c === 1 ? '' : 's'} in one block so its copies stay together. The output so far is [${out.join(',')}].`
  }
  return `Every distinct value has been written out. The output has ${step.result.length} numbers, the same as the input length. Result: [${step.result.join(',')}].`
}

// Each scene yields beats. Implementation scenes come from the trace frames whose phase equals the scene id.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (PHASE_TITLES[scene.id]) {
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: PHASE_TITLES[scene.id], narration: phaseNarration(step, run.input), step }))
  }
  return [{ title: scene.title, narration: STATIC[scene.id] ?? scene.title }]
}
