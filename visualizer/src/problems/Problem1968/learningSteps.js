// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. None is copied from a problem statement.
export const edgeExamples = {
  single: [5],
  twoValues: [7, -3],
  threeValues: [9, 1, 5],
  oddLength: [4, 8, 1, 6, 2],
  negativeZero: [-2, 8, 4, -6, 0, 12],
  sortedInput: [1, 2, 3, 4, 6, 7],
}

// The arrangement each example must produce. The node test checks buildTrace against these.
export const edgeAnswers = {
  single: [5],
  twoValues: [-3, 7],
  threeValues: [1, 9, 5],
  oddLength: [1, 6, 2, 8, 4],
  negativeZero: [-6, 4, -2, 8, 0, 12],
  sortedInput: [1, 4, 2, 6, 3, 7],
}

const IMPLEMENTATION_PHASES = ['split', 'weave', 'done']

const fmt = values => `[${values.join(',')}]`
const sortedCopy = values => [...values].sort((a, b) => a - b)

// Narration for one implementation frame: the operation, the reason it is safe, and the state after it.
function narrateFrame(step) {
  if (step.phase === 'split') {
    const lower = step.sorted.slice(0, step.half)
    const upper = step.sorted.slice(step.half)
    return `Sorting gives ${step.sorted.join(', ')}. The lower half is ${lower.join(', ') || 'empty'} and the upper half is ${upper.join(', ') || 'empty'}. Every lower value is smaller than every upper value.`
  }
  if (step.phase === 'weave') {
    const lowerTake = step.high === -1
    const reason = lowerTake
      ? 'In the finished array its neighbours are upper values, so it sits below both of them.'
      : 'In the finished array its neighbours are lower values, so it sits above both of them.'
    return `${step.message} ${reason} Result so far: ${step.ans.join(', ')}.`
  }
  return `${step.message} Each lower value is below both neighbours and each upper value is above both, so no interior value equals its neighbours' average. The array has ${step.ans.length} values.`
}

// Narration for the requirement scenes. Each edge case has its own entry and its own example.
function edgeNarration(id, run) {
  switch (id) {
    case 'edge-single-value':
      return `One value has no neighbours, so no position can break the rule. For ${fmt(edgeExamples.single)} the result is ${fmt(edgeAnswers.single)}. Nothing needs to move.`
    case 'edge-two-values':
      return `Two values give two positions, and neither has two neighbours. For ${fmt(edgeExamples.twoValues)} the sorted order is ${fmt(sortedCopy(edgeExamples.twoValues))} and the result is ${fmt(edgeAnswers.twoValues)}. The same split rule still applies.`
    case 'edge-three-values':
      return `Three values leave one interior position, and its value must not be the average of the two ends. For ${fmt(edgeExamples.threeValues)} the result is ${fmt(edgeAnswers.threeValues)}, which puts the largest value in the middle. A middle value above both ends can never equal their average.`
    case 'edge-odd-length': {
      const sorted = sortedCopy(edgeExamples.oddLength)
      const half = Math.ceil(sorted.length / 2)
      return `An odd count gives the lower half one more value than the upper half. For ${fmt(edgeExamples.oddLength)} the lower half is ${fmt(sorted.slice(0, half))} and the upper half is ${fmt(sorted.slice(half))}. The result is ${fmt(edgeAnswers.oddLength)}, and the last slot takes a lower value.`
    }
    case 'edge-negative-zero':
      return `Negative values and zero are ordered by their numeric value, just like positive values. For ${fmt(edgeExamples.negativeZero)} the result is ${fmt(edgeAnswers.negativeZero)}. The comparisons use exactly the same rule.`
    case 'edge-sorted-input':
      return `Input that is already sorted still gets split and interleaved. For ${fmt(edgeExamples.sortedInput)} the result is ${fmt(edgeAnswers.sortedInput)}, not the original order. Sorting first is what makes the two halves line up.`
    case 'edge-duplicates':
      return 'The statement promises distinct values, and the strict-extreme argument depends on that. Repeated values could make a neighbour average equal a value. The parser rejects duplicates such as [2,2], so this case never reaches the trace.'
    case 'edge-empty':
      return 'An empty array has no values to rearrange and no position to check. The parser requires at least one value and rejects [] before any frame exists.'
    default:
      return null
  }
}

const TEXT = {
  'input-output': run => {
    const n = run?.input?.nums?.length
    const size = n ? `The current input has ${n} values.` : ''
    return `The input is a JSON array of 1 to 12 distinct integers, each between -100000 and 100000. The output is a rearranged array with the same values. ${size}`.trim()
  },
  'expected-answer': run => run?.result
    ? `For the current input the answer is ${fmt(run.result)}. Any valid rearrangement is accepted, so the trace shows one correct answer. Check it by looking at each interior value and its two neighbours.`
    : 'The answer is a rearranged array. Any valid rearrangement is accepted.',
  'neighbour-rule': () => 'A position is bad when its value equals the average of its two neighbours. Averages can be fractions, so the check compares exact sums rather than rounded values. The goal is an arrangement with no bad position.',
  'split-halves': () => 'Sorting puts every value in order, so the smallest values sit on the left. Cutting the sorted list in the middle gives a lower half and an upper half. Every lower value is smaller than every upper value.',
  'alternate-positions': () => 'Place lower values at even positions and upper values at odd positions. Each interior lower value then has upper values on both sides. Each interior upper value has lower values on both sides.',
  'strict-extremes': () => 'Every interior position is either a low point or a high point. A low point is smaller than both neighbours, so it cannot equal their average. Distinct values keep every comparison strict.',
  'try-permutations': () => 'One approach tries every rearrangement and checks the rule for each one. It is always correct, but there are n factorial orders to test. That is far too many checks even for twelve values.',
  'local-swaps': () => 'Another idea scans for a bad position and swaps values to fix it. A swap can break a position that was already fine, so the scan may repeat without a clear end. The method has no simple guarantee.',
  'sort-and-interleave': () => 'Sorting first and then interleaving the halves needs one sort and one linear pass. Each interior position is a strict extreme by construction, so no check is needed afterwards. This is the approach the visualizer traces.',
  'chosen-strategy': () => 'The chosen strategy sorts once, splits in the middle, and alternates the halves. The work is O(n log n) for the sort and O(n) for the interleave. Each trace step below is one of these operations.',
  walkthrough: () => 'The walkthrough replays the full trace for the current input. Each frame names its phase, the matching code line, and the result so far. Use the input panel to try another array.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASES.includes(scene.id)) {
    if (!run?.frames) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: narrateFrame(step), step }))
  }
  const edge = edgeNarration(scene.id, run)
  if (edge) return [{ title: scene.title, narration: edge }]
  const text = TEXT[scene.id]
  return [{ title: scene.title, narration: text ? text(run) : scene.title }]
}
